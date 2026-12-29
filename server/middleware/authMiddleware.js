import jwt from "jsonwebtoken";

/**
 * Authentication middleware.
 *
 * How auth works in this project:
 * 1. User/admin logs in -> authController creates a JWT and stores it in an
 *    HTTP-only cookie named "token".
 * 2. Browser automatically sends that cookie on future API requests
 *    (because frontend fetch uses `credentials: "include"`).
 * 3. Middleware below reads the cookie, verifies the JWT, and attaches the
 *    decoded user/admin to the request so controllers know who is calling.
 */

// Read token from cookie first, then fall back to "Authorization: Bearer ..."
// (Bearer support is useful for tools like Postman/mobile apps).
function extractToken(req) {
  if (req.cookies?.token) return req.cookies.token;
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  return null;
}

// Verify the JWT and return its payload, or null if missing/invalid.
function decodeToken(req) {
  const token = extractToken(req);
  if (!token) return null;

  try {
    return jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    return null;
  }
}

// Middleware factory: requires a specific role ("user" or "admin").
function verifyRole(expectedRole) {
  return (req, res, next) => {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    const decoded = decodeToken(req);
    if (!decoded) {
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }

    if (decoded.role !== expectedRole) {
      return res.status(403).json({ success: false, message: `${expectedRole} access only` });
    }

    // Attach the decoded payload to req so controllers can use req.user / req.admin.
    if (expectedRole === "admin") {
      req.admin = decoded;
    } else {
      req.user = decoded;
    }

    next();
  };
}

// Use these in routes:
//   router.post("/", requireAdmin, createCar);
//   router.get("/mine", requireUser, getMyEnquiries);
export const requireUser = verifyRole("user");
export const requireAdmin = verifyRole("admin");

// Allows either a logged-in user OR admin (used by /api/auth/me).
export const requireAuth = (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ success: false, message: "Authentication required" });
  }

  const decoded = decodeToken(req);
  if (!decoded) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }

  if (decoded.role === "admin") {
    req.admin = decoded;
  } else {
    req.user = decoded;
  }

  next();
};

// Like requireAuth, but never fails. If a valid token exists it attaches
// req.user / req.admin; otherwise it simply continues.
// Used by GET /api/auth/me so "not logged in" is a normal 200 response instead
// of a noisy 401 error in the browser console.
export const optionalAuth = (req, res, next) => {
  const decoded = decodeToken(req);

  if (decoded) {
    if (decoded.role === "admin") {
      req.admin = decoded;
    } else {
      req.user = decoded;
    }
  }

  next();
};

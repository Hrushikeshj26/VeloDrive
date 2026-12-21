import jwt from "jsonwebtoken";

function extractToken(req) {
  if (req.cookies?.token) return req.cookies.token;
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  return null;
}

function verifyRole(expectedRole) {
  return (req, res, next) => {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET, {
        algorithms: ["HS256"],
      });

      if (decoded.role !== expectedRole) {
        return res.status(403).json({ success: false, message: `${expectedRole} access only` });
      }

      if (expectedRole === "admin") {
        req.admin = decoded;
      } else {
        req.user = decoded;
      }
      next();
    } catch {
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
  };
}

export const requireUser = verifyRole("user");
export const requireAdmin = verifyRole("admin");

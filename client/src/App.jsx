import { Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import RequireUser from "./components/common/RequireUser.jsx";
import ScrollToTop from "./components/common/ScrollToTop.jsx";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import Booking from "./pages/Booking";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MyBookings from "./pages/MyBookings";
import Settings from "./pages/Settings";

import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import ManageCars from "./pages/admin/ManageCars";
import AddCar from "./pages/admin/AddCar";
import Enquiries from "./pages/admin/Enquiries";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public storefront — Navbar + Footer */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/cars/:id" element={<CarDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Customer-only pages (redirect to /login when logged out) */}
          <Route
            path="/booking"
            element={
              <RequireUser>
                <Booking />
              </RequireUser>
            }
          />
          <Route
            path="/booking/:id"
            element={
              <RequireUser>
                <Booking />
              </RequireUser>
            }
          />
          <Route
            path="/my-bookings"
            element={
              <RequireUser>
                <MyBookings />
              </RequireUser>
            }
          />
          <Route
            path="/settings"
            element={
              <RequireUser>
                <Settings />
              </RequireUser>
            }
          />
        </Route>

        {/* Standalone admin login — no public Navbar/Footer */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected admin console — AdminLayout verifies the admin session */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="cars" element={<ManageCars />} />
          <Route path="add-car" element={<AddCar />} />
          <Route path="edit-car/:id" element={<AddCar />} />
          <Route path="enquiries" element={<Enquiries />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

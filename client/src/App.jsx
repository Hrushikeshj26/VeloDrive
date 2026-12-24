import { Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import Booking from "./pages/Booking";
import About from "./pages/About";

import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import ManageCars from "./pages/admin/ManageCars";
import AddCar from "./pages/admin/AddCar";
import Enquiries from "./pages/admin/Enquiries";

function App() {
  return (
    <Routes>
      {/* Public storefront — Navbar + Footer */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:id" element={<CarDetails />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/about" element={<About />} />
      </Route>

      {/* Standalone admin login — no public Navbar/Footer, no guard loop */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected admin console — AdminLayout sidebar, no public Navbar/Footer */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="cars" element={<ManageCars />} />
        <Route path="add-car" element={<AddCar />} />
        <Route path="enquiries" element={<Enquiries />} />
      </Route>
    </Routes>
  );
}

export default App;

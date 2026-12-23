import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/common/Navbar";
import CarDetails from "./pages/CarDetails";
import Booking from "./pages/Booking";
import Dashboard from "./pages/admin/Dashboard";
import ManageCars from "./pages/admin/ManageCars";
import AddCar from "./pages/admin/AddCar";
import Enquiries from "./pages/admin/Enquiries";
import Footer from "./components/common/Footer";
import Cars from "./pages/Cars";
import About from "./pages/About";
function App() {
  return (
    <div className="bg-bg">
      <Navbar />
      <div className="px-30">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cars/:id" element={<CarDetails />} />
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/cars" element={<ManageCars />} />
          <Route path="/admin/add-car" element={<AddCar />} />
          <Route path="/admin/enquiries" element={<Enquiries />} />
        </Routes>
      </div>
      <Footer/>
    </div>
  );
}

export default App;

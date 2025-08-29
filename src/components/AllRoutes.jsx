
import { Routes, Route } from "react-router-dom";

import Home from "../Pages/Home";
import Contact from "../Pages/Contact";
import About from "../pages/About";
import Login from "../Pages/Login";
import Users from "../pages/Users";

export default function AllRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="login/" element={<Login />} />
      <Route path="/users" element={<Users />} />
    </Routes>
  );
}

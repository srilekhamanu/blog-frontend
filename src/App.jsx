import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import BlogList from "./pages/BlogList";
import AddBlog from "./pages/AddBlog";
import BlogDetails from "./pages/BlogDetails";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login"; // <-- Import Login page
import "./App.css";

export default function App() {
  return (
    <Router>
      {/* Navbar */}
      <nav>
        <div className="nav-left">
          <h2>To-Let Globe</h2>
        </div>
        <div className="nav-right">
          <Link to="/">Home</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/add">Create</Link>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link> {/* Added login link */}
        </div>
      </nav>

      {/* Page Content */}
      <div className="page-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs" element={<BlogList />} />
          <Route path="/add" element={<AddBlog />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} /> {/* Added login route */}
        </Routes>
      </div>

      {/* Footer */}
      <Footer />
    </Router>
  );
}

import React, { useState } from "react";
import { Link } from "react-router-dom";

// ✅ Import images
import blog1 from "../assets/images/blog1.jpg";
import blog2 from "../assets/images/blog2.jpg";
import blog3 from "../assets/images/blog3.jpg";
import blog4 from "../assets/images/blog4.jpg";
import blog5 from "../assets/images/blog5.jpg";
import blog6 from "../assets/images/blog6.jpg";

export default function BlogList() {
  const blogs = [
    {
      id: 1,
      title: "Why To-Let Globe Believes in Internship Empowerment",
      date: "Wed June 18 2025",
      image: blog1,
      preview: "Discover how interns contribute to digital innovation at To-Let Globe.",
    },
    {
      id: 2,
      title: "Navigating Challenges at To-Let Globe: Lessons Learned",
      date: "Thu June 19 2025",
      image: blog2,
      preview: "Every growing organization faces challenges. Here’s what we learned at To-Let Globe.",
    },
    {
      id: 3,
      title: "Understanding Client Needs at To-Let Globe",
      date: "Fri June 20 2025",
      image: blog3,
      preview: "At To-Let Globe, understanding client needs is at the core of everything we do.",
    },
    {
      id: 4,
      title: "Collaborating Across Teams at To-Let Globe",
      date: "Sat June 21 2025",
      image: blog4,
      preview: "Working effectively with multiple teams taught me invaluable collaboration skills.",
    },
    {
      id: 5,
      title: "Leveraging Technology for Smarter Solutions",
      date: "Sun June 22 2025",
      image: blog5,
      preview: "Using the latest tech at To-Let Globe enabled us to deliver smarter solutions.",
    },
    {
      id: 6,
      title: "Time Management Tips from My Internship",
      date: "Mon June 23 2025",
      image: blog6,
      preview: "Balancing tasks and deadlines during my internship helped me improve my time management.",
    },
  ];

  const [filter, setFilter] = useState("trending");

  // Slice first 3 for trending, next 3 for latest
  const displayedBlogs = filter === "trending" ? blogs.slice(0, 3) : blogs.slice(3, 6);

  return (
    <div className="blog-list-section">
      <h2 className="section-title">Insights and Stories</h2>
      <p className="section-subtitle">From our internship journey</p>

      <div className="blog-filter-buttons" style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          className={`filter-btn ${filter === "trending" ? "active" : ""}`}
          onClick={() => setFilter("trending")}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            background: filter === "trending" ? "blue" : "#ddd",
            color: filter === "trending" ? "#fff" : "#333",
            fontWeight: "500",
          }}
        >
          Trending
        </button>
        <button
          className={`filter-btn ${filter === "latest" ? "active" : ""}`}
          onClick={() => setFilter("latest")}
          style={{
            padding: "10px 20px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            background: filter === "latest" ? "blue" : "#ddd",
            color: filter === "latest" ? "#fff" : "#333",
            fontWeight: "500",
          }}
        >
          Latest
        </button>
      </div>

      <div className="blog-grid">
        {displayedBlogs.map((blog) => (
          <div className="blog-card" key={blog.id}>
            <div className="card-image">
              <img src={blog.image} alt={blog.title} />
            </div>
            <div className="card-content">
              <h3 className="card-title">{blog.title}</h3>
              <p className="card-meta">{blog.date}</p>
              <p className="card-preview">{blog.preview}</p>
              <Link to={`/blog/${blog.id}`} className="read-more">
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

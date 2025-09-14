import React, { useState } from "react";
import API from "../api/client";
import { useNavigate } from "react-router-dom";

export default function AddBlog() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await API.post("/api/blogs", { title, category, imageUrl, content });
      alert("Blog added successfully!");
      navigate("/blogs");
    } catch (err) {
      console.error("Error adding blog:", err);
      setError("Failed to add blog. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setTitle("");
    setCategory("");
    setImageUrl("");
    setContent("");
  };

  return (
    <div className="add-blog-container">
      <h2 className="add-blog-title">Create Blog</h2>

      {error && <p className="add-blog-error">{error}</p>}

      <form onSubmit={handleSubmit} className="add-blog-form">
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category (e.g. Rental, Lifestyle, Tips)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="url"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <textarea
          placeholder="Write your blog content here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          required
        />

        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? "Posting..." : "Submit"}
          </button>
          <button type="button" onClick={handleReset} className="reset-btn">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

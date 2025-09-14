import React from "react";
import { useParams, Link } from "react-router-dom";

import blog1 from "../assets/images/blog1.jpg";
import blog2 from "../assets/images/blog2.jpg";
import blog3 from "../assets/images/blog3.jpg";
import blog4 from "../assets/images/blog4.jpg";
import blog5 from "../assets/images/blog5.jpg";
import blog6 from "../assets/images/blog6.jpg";

const blogData = {
  1: {
    title: "Why To-Let Globe Believes in Internship Empowerment",
    date: "Wed June 18 2025",
    image: blog1,
    content: `
      At To-Let Globe, we believe internships are a powerful way to empower young talent. 
      Interns bring fresh perspectives and ideas, contributing meaningfully to our growth.
      
      Our internship program focuses on hands-on learning, mentorship, and real-world problem-solving.
    `,
  },
  2: {
    title: "Navigating Challenges at To-Let Globe: Lessons Learned",
    date: "Thu June 19 2025",
    image: blog2,
    content: `
      Every growing organization faces challenges, and To-Let Globe is no exception. 
      From building trust with clients to managing digital platforms, we’ve learned resilience.
      
      These challenges shaped our strategies, making us more adaptable and stronger.
    `,
  },
  3: {
    title: "Understanding Client Needs at To-Let Globe",
    date: "Fri June 20 2025",
    image: blog3,
    content: `
      At To-Let Globe, understanding client needs is at the core of everything we do. 
      We focus on listening carefully, adapting solutions, and building long-term relationships.
      
      This client-first approach has been key to our success in the rental and blog platforms.
    `,
  },
  4: {
    title: "Collaborating Across Teams at To-Let Globe",
    date: "Sat June 21 2025",
    image: blog4,
    content: `
      Collaboration across different teams has helped us achieve more efficient solutions. 
      Learning to work in a diverse environment has been a key takeaway from my internship.
    `,
  },
  5: {
    title: "Leveraging Technology for Smarter Solutions",
    date: "Sun June 22 2025",
    image: blog5,
    content: `
      Technology plays a vital role in streamlining operations. 
      At To-Let Globe, we learned to leverage the right tools for smarter and faster outcomes.
    `,
  },
  6: {
    title: "Time Management Tips from My Internship",
    date: "Mon June 23 2025",
    image: blog6,
    content: `
      Managing tasks effectively is crucial for success. 
      This internship taught me practical time management strategies that will help me in the future.
    `,
  },
};

function BlogDetails() {
  const { id } = useParams();
  const blog = blogData[id];

  if (!blog) {
    return (
      <div className="page-wrapper">
        <h2>Blog not found</h2>
        <Link className="back-btn" to="/blogs">
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <div className="blog-details-container">
      <h1 className="blog-details-title">{blog.title}</h1>
      <p className="blog-details-date">{blog.date}</p>
      <img src={blog.image} alt={blog.title} className="blog-details-image" />
      <p className="blog-details-content">{blog.content}</p>
      <Link to="/blogs" className="back-btn">
        ← Back to Blogs
      </Link>
    </div>
  );
}

export default BlogDetails;

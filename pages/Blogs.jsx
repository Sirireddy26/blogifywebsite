import { useNavigate, Link } from "react-router-dom";
import "./PageCard.css";
import "./Blogs.css";

export default function Blogs() {
  const navigate = useNavigate();
  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

  return (
    <div className="page-card">
      <div className="blogs-header">
        <div>
          <h1>Your Journals</h1>
          <p className="subtext">{blogs.length} entries</p>
        </div>

        <button
          className="btn-primary"
          onClick={() => navigate("/journal/new")}
        >
          + New Journal
        </button>
      </div>

      <div className="blogs-grid">
        {blogs.length === 0 ? (
          <p>No journals yet ✨</p>
        ) : (
          blogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <h3>{blog.title}</h3>
              <p>{blog.content.slice(0, 90)}...</p>
              <Link to={`/blogs/${blog.id}`} className="btn-link">
                Read →
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

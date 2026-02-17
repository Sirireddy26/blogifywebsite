import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./PageCard.css";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

  function handleDelete(id) {
    const confirm = window.confirm(
      "Are you sure you want to delete this journal?"
    );
    if (!confirm) return;

    const updated = blogs.filter((b) => b.id !== id);
    localStorage.setItem("blogs", JSON.stringify(updated));
    toast.success("Journal deleted peacefully 🌸");
    window.location.reload();
  }

  return (
    <div className="page-card">
      <h1>Your Writing Space</h1>

      <p className="dashboard-subtext">
        You’ve written {blogs.length} journal entries so far.
      </p>

      <button
        className="btn-primary"
        onClick={() => navigate("/journal/new")}
      >
        Write New Journal
      </button>

      <div className="journal-list">
        {blogs.length === 0 ? (
          <p style={{ marginTop: "2rem" }}>
            No journals yet. Your story begins when you’re ready ✨
          </p>
        ) : (
          blogs.map((blog) => (
            <div key={blog.id} className="journal-item">
              <div className="journal-info">
                <h3>{blog.title}</h3>
                <span>{blog.date}</span>
              </div>

              <div className="journal-actions">
                <Link
                  to={`/blogs/${blog.id}`}
                  className="btn-link"
                >
                  Open
                </Link>
                <button
                  className="btn-link"
                  onClick={() =>
                    navigate(`/journal/edit/${blog.id}`)
                  }
                >
                  Edit
                </button>
                <button
                  className="btn-danger"
                  onClick={() => handleDelete(blog.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

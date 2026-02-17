import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import "./PageCard.css";
import "./EditBlog.css";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
  const blog = blogs.find((b) => b.id === Number(id));

  const [title, setTitle] = useState(blog?.title || "");
  const [content, setContent] = useState(blog?.content || "");
  const [saving, setSaving] = useState(false);

  if (!blog) {
    return (
      <div className="page-card">
        <p>Journal not found.</p>
      </div>
    );
  }

  function handleSave(e) {
    e.preventDefault();
    if (!title || !content) {
      toast.error("Title and content cannot be empty");
      return;
    }

    setSaving(true);

    const updatedBlogs = blogs.map((b) =>
      b.id === blog.id ? { ...b, title, content } : b
    );

    setTimeout(() => {
      localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
      setSaving(false);
      toast.success("Changes saved gently 🌸");
      navigate("/dashboard");
    }, 600);
  }

  return (
    <div className="edit-wrapper">
      <div className="page-card edit-card">
        <h1>Edit Journal</h1>

        <p className="edit-subtext">
          Take your time. You can always come back and refine your thoughts.
        </p>

        <form onSubmit={handleSave} className="edit-form">
          <label>
            Title
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label>
            Journal Content
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </label>

          <div className="edit-actions">
            <button
              type="button"
              className="btn-link"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn-primary"
              disabled={saving}
            >
              {saving ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./PageCard.css";
import "./EditBlog.css"; // reuse same styles as Edit

export default function CreateBlog() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  function handleSave(e) {
    e.preventDefault();

    if (!title || !content) {
      toast.error("Title and content cannot be empty");
      return;
    }

    setSaving(true);

    const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

    const newBlog = {
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleDateString(),
    };

    setTimeout(() => {
      localStorage.setItem(
        "blogs",
        JSON.stringify([newBlog, ...blogs])
      );
      setSaving(false);
      toast.success("Journal saved gently 🌸");
      navigate("/dashboard");
    }, 600);
  }

  return (
    <div className="edit-wrapper">
      <div className="page-card edit-card">
        <h1>New Journal</h1>

        <p className="edit-subtext">
          This is your space. Write freely — you can always edit later.
        </p>

        <form onSubmit={handleSave} className="edit-form">
          <label>
            Title
            <input
              type="text"
              placeholder="Give your journal a gentle title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label>
            Journal Content
            <textarea
              placeholder="Start writing here…"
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
              {saving ? "Saving…" : "Save Journal"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

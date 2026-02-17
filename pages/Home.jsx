import { useNavigate } from "react-router-dom";
import "./PageCard.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-card" style={{ textAlign: "center" }}>
      <h1>Blogify</h1>

      <p style={{ maxWidth: "600px", margin: "1.2rem auto" }}>
        A calm, comforting space to write your thoughts,
        reflect quietly, and keep memories safe.
      </p>

      <div style={{ marginTop: "2.5rem" }}>
        <button
          className="btn-primary"
          onClick={() => navigate("/blogs")}
        >
          Enter Your Journal →
        </button>
      </div>
    </div>
  );
}

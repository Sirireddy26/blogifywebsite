import { useNavigate } from "react-router-dom";
import "./TopBar.css";

export default function TopBar() {
  const navigate = useNavigate();
  const isAuth = localStorage.getItem("token");

  function logout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <div className="topbar">
      <div></div>

      <div className="topbar-actions">
        {!isAuth ? (
          <>
            <button className="btn-link" onClick={() => navigate("/login")}>
              Login
            </button>
            <button
              className="btn-primary"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </>
        ) : (
          <button className="btn-primary" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

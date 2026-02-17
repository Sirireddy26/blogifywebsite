import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import "./Layout.css";

export default function Layout() {
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        <TopBar />
        <Outlet />
      </main>
    </div>
  );
}

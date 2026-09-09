import { NavLink, Outlet } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  display: "block",
  padding: "12px 16px",
  color: isActive ? "white" : "#222",
  backgroundColor: isActive ? "#2563eb" : "transparent",
  textDecoration: "none",
});

function Layout() {
  return (
    <div style={{ display: "flex", minHeight: "30px" }}>
      <nav style={{ width: "120px", backgroundColor: "#f1f5f9" }}>
        <NavLink to="use-state" style={linkStyle}>
          useState
        </NavLink>
        <NavLink to="use-effect" style={linkStyle}>
          useEffect
        </NavLink>
      </nav>

      <main style={{ padding: "24px" }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

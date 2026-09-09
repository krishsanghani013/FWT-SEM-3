import { NavLink, Outlet } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  display: "block",
  padding: "12px 16px",
  color: isActive ? "white" : "#222",
  backgroundColor: isActive ? "#2563eb" : "transparent",
  textDecoration: "none",
});

const Layout = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          width: "160px",
          padding: "8px 0",
          backgroundColor: "#f1f5f9",
        }}
      >
        <NavLink to="lab_18a" style={linkStyle}>
          lab 18_A
        </NavLink>
        <NavLink to="lab_18b" style={linkStyle}>
          lab 18_B
        </NavLink>
      </nav>

      <main style={{ padding: "24px" }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

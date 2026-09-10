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
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <nav style={{ width: "160px", backgroundColor: "#f1f5f9", borderRight: "1px solid #e2e8f0" }}>
        <NavLink to="a1" style={linkStyle}>
          A1 (Product)
        </NavLink>
        <NavLink to="b2" style={linkStyle}>
          B2 (Student)
        </NavLink>
        <NavLink to="c3" style={linkStyle}>
          C3 (Faculty)
        </NavLink>
      </nav>

      <main style={{ padding: "24px", flex: 1 }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

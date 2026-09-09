import { Link } from "react-router-dom";

function NavBar() {
  const navStyle = {
    backgroundColor: "",
    padding: "15px 20px",
    marginBottom: "20px",
  };

  const linkStyle = {
    color: "black",
    textDecoration: "none",
    marginRight: "20px",
    fontSize: "16px",
  };

  return (
    <nav style={navStyle}>
      <div>
        <Link to="/lab_20" style={linkStyle}>
          Home
        </Link>
        <Link to="/lab_20/about" style={linkStyle}>
          About
        </Link>
        <Link to="/lab_20/services" style={linkStyle}>
          Services
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;

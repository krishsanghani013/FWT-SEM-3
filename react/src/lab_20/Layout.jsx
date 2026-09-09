import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

function Layout() {
  // const footerStyle = {
  //   color: "white",
  //   textAlign: "center",
  //   padding: "15px",
  //   marginTop: "40px",
  // };

  // const mainStyle = {
  //   maxWidth: "800px",
  //   margin: "0 auto",
  //   padding: "20px",
  // };

  return (
    <div>
      <NavBar />

      {/* <div style={mainStyle}> */}
      <Outlet />
      {/* </div> */}

      {/* <footer style={footerStyle}>
        <p>Lab_20</p>
      </footer> */}
    </div>
  );
}

export default Layout;

import { useState } from "react";
import Login from "./Login";
import Home from "./Home";

function App() {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    if (username === "admin" && password === "admin123") {
      setUser(username);
    } else {
      alert("Invalid Login");
    }
  };

  return (
    <div>
      {user ? <Home user={user} /> : <Login login={login} />}
    </div>
  );
}

export default App;
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
 
import { Link } from "react-router";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <Link to="/admin">Open Admin Dashboard</Link>
      <Link to="/staff">Open Staff Dashboard</Link>
    </div>
  );
}

export default Dashboard;



/*
function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <h1>Dashboard</h1>

      <p>Welcome, {user.name}</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
*/
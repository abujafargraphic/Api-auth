

import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

function RoleRoute({ children, allowedRole }) {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return <h1>403 - Access Denied</h1>;
  }

  return children;
}

export default RoleRoute;

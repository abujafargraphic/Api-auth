import { useContext } from "react";
import { Navigate } from "react-router";
import { ApiAuthContext } from "../context/ApiAuthContext";

function ApiProtectedRoute({ children }) {
  const { user } = useContext(ApiAuthContext);

  if (!user) {
  return <Navigate to="/api-login" replace />;
}
return children;
}

export default ApiProtectedRoute;
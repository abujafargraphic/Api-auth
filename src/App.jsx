
 
import { Routes, Route, Navigate } from "react-router";
import ApiProfile from "./apiAuth/Pages/ApiProfile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import RoleRoute from "./components/RoleRoute";
import StaffDashboard from "./pages/StaffDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import ApiLogin from "./apiAuth/Pages/ApiLogin";
import ApiDashboard from "./apiAuth/Pages/ApiDAshboard";
import ApiProtectedRoute from "./apiAuth/components/ApiProtectedRoute";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <RoleRoute allowedRole="admin">
            <AdminDashboard />
          </RoleRoute>
        }
      />

      <Route
        path="/staff"
        element={
          <RoleRoute allowedRole="staff">
            <StaffDashboard />
          </RoleRoute>
        }
      />

      <Route path="/api-login" element={<ApiLogin />} />

      <Route
        path="/api-dashboard"
        element={
          <ApiProtectedRoute>
            <ApiDashboard />
          </ApiProtectedRoute>
        }
      />

      

       <Route
  path="/api-profile"
  element={
    <ApiProtectedRoute>
      <ApiProfile />
    </ApiProtectedRoute>
  }
/>
    </Routes>
  );
}

export default App;


 /* 
 import { Routes, Route, Navigate } from "react-router";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import RoleRoute from "./components/RoleRoute";
import StaffDashboard from "./pages/StaffDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import ApiLogin from "./apiAuth/Pages/ApiLogin";
import ApiDashboard from "./apiAuth/Pages/ApiDAshboard";
import ApiProtectedRoute from "./apiAuth/Components/ApiProtectedRoute";
function App() {
  return (
    <> 
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
       <Route
  path="/admin"
  element={
    <RoleRoute allowedRole="admin">
      <AdminDashboard />
    </RoleRoute>
  }
/>

<Route
  path="/staff"
  element={
    <RoleRoute allowedRole="staff">
      <StaffDashboard />
    </RoleRoute>
  }
/>
      <Route path="/api-login" element={<ApiLogin />} />

      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
 
   <Route
  path="/api-dashboard"
  element={
    <ApiProtectedRoute>
      <ApiDashboard />
    </ApiProtectedRoute>
  }
/>
    </Routes>
       

    </>

  );


}

export default App;
*/
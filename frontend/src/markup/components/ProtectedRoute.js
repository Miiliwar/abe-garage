import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../Contexts/AuthContext";

function ProtectedRoute({ children }) {
  const { isLogged, isAdmin, loading } = useAuth();

  // Show a loading screen while checking the token
  if (loading) {
    return (
      <div style={{ padding: "100px", textAlign: "center", fontSize: "20px" }}>
        Loading...
      </div>
    );
  }

  // If the user is not logged in or not an admin, redirect to login
  if (!isLogged || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  // If they are logged in as admin, render the child component
  return children;
}

export default ProtectedRoute;

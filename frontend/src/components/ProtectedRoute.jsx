import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

function ProtectedRoute({ children }) {

  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {

    const checkAuthentication = async () => {

      try {

        console.log("Checking authentication...");

        const response = await axios.get(
          "http://localhost:3000/api/auth/me",
          {
            withCredentials: true,
          }
        );

        console.log("Authentication successful:", response.data);

        setAuthenticated(true);

      } catch (error) {

        console.log("Authentication failed:", error.response?.data || error);

        setAuthenticated(false);

      } finally {

        setLoading(false);

      }
    };

    checkAuthentication();

  }, []);

  if (loading) {
    return <div>Checking authentication...</div>;
  }

  if (!authenticated) {
    console.log("Redirecting to login...");
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
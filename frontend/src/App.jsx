import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import RegisterAccount from "./pages/RegsiterAccount";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Authentication */}
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<RegisterAccount />} />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute> } />


        {/* Any unspecified Route */}
        <Route path="*" element={<h1>Not Found</h1>} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
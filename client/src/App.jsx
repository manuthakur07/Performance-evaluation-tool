import ProtectedRoute from "./components/ProtectedRoute";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import HRDashboard from "./pages/HRDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
  path="/hr"
  element={
    <ProtectedRoute role="HR">
      <HRDashboard />
    </ProtectedRoute>
  }
/>
        <Route
  path="/manager"
  element={
    <ProtectedRoute role="MANAGER">
      <ManagerDashboard />
    </ProtectedRoute>
  }
/>
        <Route
  path="/employee"
  element={
    <ProtectedRoute role="EMPLOYEE">
      <EmployeeDashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/Login";
import ProtectedLayout from "../components/ProtectedLayout";
import HomePage from "../pages/Home";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedLayout />}>
        <Route index element={<HomePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

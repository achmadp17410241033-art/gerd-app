import { Outlet } from "react-router";
import { AuthProvider } from "../context/AuthContext";

export default function Root() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-white">
        <Outlet />
      </div>
    </AuthProvider>
  );
}
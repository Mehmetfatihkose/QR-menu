import { Navigate, useLocation } from "react-router-dom";

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

export function clearAdminAuth() {
  localStorage.removeItem("admin_token");
  localStorage.removeItem("admin_user");
}

function getIsLoggedIn(): boolean {
  return !!getAdminToken();
}

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isLoggedIn = getIsLoggedIn();

  if (!isLoggedIn) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
}

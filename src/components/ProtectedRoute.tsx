import { Navigate } from "react-router-dom";
import { useAuth } from "../store/AuthProvider";

export default function ProtectedRoute({ children }: any) {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/" />;

  return children;
}

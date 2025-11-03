import { Navigate, useLocation } from "react-router-dom";
import { useProfile } from "@/hooks/useAuth";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const { data: user, isLoading, isError } = useProfile();
  console.log(user, "USER");
  if (isLoading) {
    return <div>Loading...</div>; // optional spinner
  }

  if (isError || !user) {
    // Not authenticated → root
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  // Authenticated → render children
  return <>{children}</>;
}

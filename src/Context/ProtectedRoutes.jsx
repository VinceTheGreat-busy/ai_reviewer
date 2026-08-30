import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthProvider";
import LoadingScreen from "../Components/ui/LoadingScreen";

export default function ProtectedRoutes() {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    // Wait until AuthProvider finishes checking the token
    if (loading) {
        return (
            <LoadingScreen />
        );
    }

    // Not authenticated → login
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    // Authenticated → allow access
    return <Outlet />;
}

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, role }) {
    const { user } = useAuth();

    if (!user || !localStorage.getItem("token")) {
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {
        if (user.role === "donor") {
            return <Navigate to="/donor-dashboard" replace />;
        }

        if (user.role === "ngo") {
            return <Navigate to="/ngo-dashboard" replace />;
        }

        return <Navigate to="/login" replace />;
    }

    return children;
}
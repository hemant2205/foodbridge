import { Link, useNavigate } from "react-router-dom";
import { Utensils, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="brand">
                <Utensils size={28} />
                <span>FoodBridge</span>
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>

                {user ? (
                    <>
                        <Link
                            to={
                                user.role === "donor"
                                    ? "/donor-dashboard"
                                    : "/ngo-dashboard"
                            }
                        >
                            Dashboard
                        </Link>

                        <span className="user-name">
                            {user.name}
                        </span>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>

                        <Link
                            to="/register"
                            className="nav-register"
                        >
                            Get Started
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}
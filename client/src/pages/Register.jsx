
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Utensils, HeartHandshake, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "donor",
        phone: "",
        location: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(formData);
            navigate("/login");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card register-card">

                <div className="auth-icon">
                    <UserPlus size={32} />
                </div>

                <h1>Join FoodBridge</h1>
                <p>Create an account and make a difference.</p>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>I want to join as</label>

                        <div className="role-selector">

                            <button
                                type="button"
                                className={`role-option ${
                                    formData.role === "donor"
                                        ? "selected" : ""
                                }`}
                                aria-pressed={formData.role === "donor"}
                                onClick={() =>
                                    setFormData({
                                        ...formData,
                                        role: "donor"
                                    })
                                }
                            >
                                <Utensils size={28} />
                                <strong>Food Donor</strong>
                                <span>Donate surplus food</span>
                            </button>

                            <button
                                type="button"
                                className={`role-option ${
                                    formData.role === "ngo"
                                        ? "selected" : ""
                                }`}
                                aria-pressed={formData.role === "ngo"}
                                onClick={() =>
                                    setFormData({
                                        ...formData,
                                        role: "ngo"
                                    })
                                }
                            >
                                <HeartHandshake size={28} />
                                <strong>NGO</strong>
                                <span>Collect and distribute food</span>
                            </button>

                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="name">Organization Name</label>
                        <input
                            id="name"
                            name="name"
                            placeholder="Enter organization name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                            id="phone"
                            type="tel"
                            name="phone"
                            placeholder="Enter phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="location">Location</label>
                        <input
                            id="location"
                            name="location"
                            placeholder="Enter your city"
                            value={formData.location}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Minimum 8 characters"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={8}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="primary-btn full-width"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating Account..."
                            : "Create Account"}
                    </button>

                </form>

                <p className="auth-switch">
                    Already have an account?{" "}
                    <Link to="/login">Login here</Link>
                </p>

            </div>
        </div>
    );
}

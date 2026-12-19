import { Link } from "react-router-dom";
import {
    HeartHandshake,
    Utensils,
    Truck,
    Leaf,
    ArrowRight
} from "lucide-react";

export default function Home() {
    return (
        <div className="home-page">
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-badge">
                        <Leaf size={18} />
                        Together Against Food Waste
                    </span>

                    <h1>
                        Share Food.
                        <br />
                        <span>Spread Hope.</span>
                    </h1>

                    <p>
                        FoodBridge connects restaurants, food
                        donors and NGOs to redistribute surplus
                        food and help communities in need.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/register" className="primary-btn">
                            Get Started <ArrowRight size={20} />
                        </Link>

                        <Link to="/login" className="secondary-btn">
                            Login
                        </Link>
                    </div>
                </div>

                <div className="hero-visual">
                    <HeartHandshake size={180} strokeWidth={1.2} />
                </div>
            </section>

            <section className="how-it-works">
                <h2>How FoodBridge Works</h2>

                <p>Three simple steps to make a difference.</p>

                <div className="feature-grid">
                    <div className="feature-card">
                        <Utensils size={42} />
                        <h3>1. Donate Food</h3>
                        <p>
                            Restaurants and food donors list
                            their available surplus food.
                        </p>
                    </div>

                    <div className="feature-card">
                        <HeartHandshake size={42} />
                        <h3>2. Request Food</h3>
                        <p>
                            NGOs discover available donations
                            and submit collection requests.
                        </p>
                    </div>

                    <div className="feature-card">
                        <Truck size={42} />
                        <h3>3. Collect & Distribute</h3>
                        <p>
                            Donors approve requests and NGOs
                            collect food for communities in need.
                        </p>
                    </div>
                </div>
            </section>

            <section className="impact-section">
                <Leaf size={40} />

                <h2>Every Meal Makes a Difference</h2>

                <p>
                    Reduce food waste, support communities
                    and build a more sustainable future.
                </p>

                <Link to="/register" className="primary-btn">
                    Join FoodBridge
                </Link>
            </section>

            <footer className="footer">
                <p>
                    © {new Date().getFullYear()} FoodBridge.
                    Connecting Food. Connecting People.
                </p>
            </footer>
        </div>
    );
}
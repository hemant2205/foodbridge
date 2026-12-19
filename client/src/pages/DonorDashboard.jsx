
import { useState, useEffect } from "react";
import {
    PlusCircle,
    Package,
    Clock,
    CheckCircle,
    Truck,
    MapPin
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const initialForm = {
    foodName: "",
    description: "",
    quantity: "",
    foodType: "veg",
    pickupAddress: "",
    expiryTime: ""
};

export default function DonorDashboard() {
    const { user } = useAuth();

    const [donations, setDonations] = useState([]);
    const [formData, setFormData] = useState(initialForm);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchDonations = async () => {
        try {
            const response = await api.get("/donations/my-donations");

            setDonations(
                response.data.donations || response.data
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load donations."
            );
        } finally {
            setLoading(false);
        }
    };

   
useEffect(() => {
    let active = true;

    api.get("/donations/my-donations")
        .then((response) => {
            if (active) {
                setDonations(
                    response.data.donations || response.data
                );
            }
        })
        .catch((err) => {
            if (active) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load donations."
                );
            }
        })
        .finally(() => {
            if (active) {
                setLoading(false);
            }
        });

    return () => {
        active = false;
    };
}, []);


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setSubmitting(true);

        try {
            await api.post("/donations", {
                ...formData,
                quantity: Number(formData.quantity),
                expiryTime: new Date(
                    formData.expiryTime
                ).toISOString()
            });

            setSuccess("Food donation created successfully!");
            setFormData(initialForm);
            setShowForm(false);
            await fetchDonations();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to create donation."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const acceptRequest = async (id) => {
        setError("");
        setSuccess("");

        try {
            await api.patch(`/donations/${id}/accept`);

            setSuccess("NGO request accepted successfully!");
            await fetchDonations();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to accept request."
            );
        }
    };

    const stats = [
        {
            label: "Total Donations",
            value: donations.length,
            icon: Package
        },
        {
            label: "Pending Requests",
            value: donations.filter(
                d => d.status === "requested"
            ).length,
            icon: Clock
        },
        {
            label: "Accepted",
            value: donations.filter(
                d => d.status === "accepted"
            ).length,
            icon: CheckCircle
        },
        {
            label: "Collected",
            value: donations.filter(
                d => d.status === "collected"
            ).length,
            icon: Truck
        }
    ];

    return (
        <div className="dashboard">

            <div className="dashboard-header">
                <div>
                    <h1>Donor Dashboard</h1>
                    <p>Welcome, {user?.name}!</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => setShowForm(!showForm)}
                >
                    <PlusCircle size={20} />
                    {showForm ? "Close Form" : "New Donation"}
                </button>
            </div>

            {error && (
                <div className="error-message">{error}</div>
            )}

            {success && (
                <div className="success-message">{success}</div>
            )}

            <div className="stats-grid">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div className="stat-card" key={stat.label}>
                            <Icon size={30} />
                            <h2>{stat.value}</h2>
                            <p>{stat.label}</p>
                        </div>
                    );
                })}
            </div>

            {showForm && (
                <div className="dashboard-card">

                    <h2>Create Food Donation</h2>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="foodName">Food Name</label>
                            <input
                                id="foodName"
                                name="foodName"
                                value={formData.foodName}
                                onChange={handleChange}
                                placeholder="e.g. Rice and Dal"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the available food"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="quantity">Quantity (Servings)</label>
                            <input
                                id="quantity"
                                type="number"
                                name="quantity"
                                min="1"
                                step="1"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="foodType">Food Type</label>
                            <select
                                id="foodType"
                                name="foodType"
                                value={formData.foodType}
                                onChange={handleChange}
                            >
                                <option value="veg">Vegetarian</option>
                                <option value="non-veg">Non-Vegetarian</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="pickupAddress">Pickup Address</label>
                            <textarea
                                id="pickupAddress"
                                name="pickupAddress"
                                value={formData.pickupAddress}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="expiryTime">Expiry Date and Time</label>
                            <input
                                id="expiryTime"
                                type="datetime-local"
                                name="expiryTime"
                                value={formData.expiryTime}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="primary-btn"
                            disabled={submitting}
                        >
                            {submitting
                                ? "Creating Donation..."
                                : "Submit Donation"}
                        </button>

                    </form>
                </div>
            )}

            <div className="dashboard-card">

                <h2>My Donations</h2>

                {loading ? (
                    <p>Loading donations...</p>
                ) : donations.length === 0 ? (
                    <div className="empty-state">
                        <Package size={48} />
                        <h3>No donations yet</h3>
                        <p>Create your first food donation.</p>
                    </div>
                ) : (
                    <div className="donation-grid">

                        {donations.map((donation) => (
                            <div
                                className="donation-card"
                                key={donation._id}
                            >
                                <div className="donation-header">
                                    <h3>{donation.foodName}</h3>

                                    <span className={`status-badge ${donation.status}`}>
                                        {donation.status}
                                    </span>
                                </div>

                                <p>{donation.description}</p>

                                <p>
                                    <strong>Quantity:</strong>{" "}
                                    {donation.quantity} servings
                                </p>

                                <p>
                                    <strong>Food Type:</strong>{" "}
                                    {donation.foodType}
                                </p>

                                <p>
                                    <MapPin size={16} />{" "}
                                    {donation.pickupAddress}
                                </p>

                                <p>
                                    <strong>Expiry:</strong>{" "}
                                    {new Date(
                                        donation.expiryTime
                                    ).toLocaleString()}
                                </p>

                                {donation.requestedBy?.name && (
                                    <p>
                                        <strong>Requested By:</strong>{" "}
                                        {donation.requestedBy.name}
                                    </p>
                                )}

                                {donation.status === "requested" && (
                                    <button
                                        className="primary-btn"
                                        onClick={() =>
                                            acceptRequest(donation._id)
                                        }
                                    >
                                        Accept NGO Request
                                    </button>
                                )}

                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}

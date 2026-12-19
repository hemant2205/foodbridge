
import { useState, useEffect } from "react";
import {
    Package,
    Clock,
    CheckCircle,
    Truck,
    MapPin,
    Search,
    RefreshCw
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function NGODashboard() {
    const { user } = useAuth();

    const [available, setAvailable] = useState([]);
    const [requests, setRequests] = useState([]);
    const [activeTab, setActiveTab] = useState("available");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchData = async () => {
        setLoading(true);

        try {
            const [availableResponse, requestsResponse] =
                await Promise.all([
                    api.get("/donations/available"),
                    api.get("/donations/my-requests")
                ]);

            setAvailable(
                availableResponse.data.donations ||
                availableResponse.data
            );

            setRequests(
                requestsResponse.data.donations ||
                requestsResponse.data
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

    Promise.all([
        api.get("/donations/available"),
        api.get("/donations/my-requests")
    ])
        .then(([availableResponse, requestsResponse]) => {
            if (active) {
                setAvailable(
                    availableResponse.data.donations ||
                    availableResponse.data
                );

                setRequests(
                    requestsResponse.data.donations ||
                    requestsResponse.data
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

    const requestFood = async (id) => {
        setError("");
        setSuccess("");
        setProcessing(id);

        try {
            await api.patch(`/donations/${id}/request`);

            setSuccess("Food request submitted successfully!");
            await fetchData();
            setActiveTab("requests");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to request food."
            );
        } finally {
            setProcessing(null);
        }
    };

    const collectFood = async (id) => {
        setError("");
        setSuccess("");
        setProcessing(id);

        try {
            await api.patch(`/donations/${id}/collect`);

            setSuccess("Food collection confirmed successfully!");
            await fetchData();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to confirm collection."
            );
        } finally {
            setProcessing(null);
        }
    };

    const stats = [
        {
            label: "Available Donations",
            value: available.length,
            icon: Package
        },
        {
            label: "Pending Requests",
            value: requests.filter(
                d => d.status === "requested"
            ).length,
            icon: Clock
        },
        {
            label: "Approved Requests",
            value: requests.filter(
                d => d.status === "accepted"
            ).length,
            icon: CheckCircle
        },
        {
            label: "Collected Donations",
            value: requests.filter(
                d => d.status === "collected"
            ).length,
            icon: Truck
        }
    ];

    const displayedDonations = (
        activeTab === "available" ? available : requests
    ).filter(donation =>
        `${donation.foodName} ${donation.pickupAddress}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="dashboard">

            <div className="dashboard-header">
                <div>
                    <h1>NGO Dashboard</h1>
                    <p>Welcome, {user?.name}!</p>
                </div>

                <button
                    className="secondary-btn"
                    onClick={fetchData}
                    disabled={loading}
                >
                    <RefreshCw size={18} />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="error-message">{error}</div>
            )}

            {success && (
                <div className="success-message">{success}</div>
            )}

            <div className="stats-grid">
                {stats.map(stat => {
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

            <div className="dashboard-card">

                <div className="dashboard-tabs">

                    <button
                        className={`tab-btn ${
                            activeTab === "available" ? "active" : ""
                        }`}
                        onClick={() => setActiveTab("available")}
                    >
                        Available Food
                    </button>

                    <button
                        className={`tab-btn ${
                            activeTab === "requests" ? "active" : ""
                        }`}
                        onClick={() => setActiveTab("requests")}
                    >
                        My Requests
                    </button>

                </div>

                <div className="search-box">
                    <Search size={20} />

                    <input
                        type="search"
                        aria-label="Search donations"
                        placeholder="Search food or pickup location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {loading ? (
                    <p>Loading donations...</p>
                ) : displayedDonations.length === 0 ? (
                    <div className="empty-state">
                        <Package size={48} />

                        <h3>No donations found</h3>

                        <p>
                            {activeTab === "available"
                                ? "Check again for available food donations."
                                : "Your food requests will appear here."}
                        </p>
                    </div>
                ) : (
                    <div className="donation-grid">

                        {displayedDonations.map(donation => (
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
                                    <strong>Donor:</strong>{" "}
                                    {donation.donor?.name || "Food Donor"}
                                </p>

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

                                {donation.status === "available" && (
                                    <button
                                        className="primary-btn"
                                        disabled={
                                            processing === donation._id ||
                                            new Date(donation.expiryTime) <= new Date()
                                        }
                                        onClick={() =>
                                            requestFood(donation._id)
                                        }
                                    >
                                        {processing === donation._id
                                            ? "Requesting..."
                                            : "Request Food"}
                                    </button>
                                )}

                                {donation.status === "requested" && (
                                    <p className="pending-message">
                                        Waiting for donor approval
                                    </p>
                                )}

                                {donation.status === "accepted" && (
                                    <button
                                        className="primary-btn"
                                        disabled={processing === donation._id}
                                        onClick={() =>
                                            collectFood(donation._id)
                                        }
                                    >
                                        <Truck size={18} />
                                        {processing === donation._id
                                            ? "Confirming..."
                                            : "Confirm Collection"}
                                    </button>
                                )}

                                {donation.status === "collected" && (
                                    <p className="collected-message">
                                        Collection completed
                                    </p>
                                )}

                            </div>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

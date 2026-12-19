
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DonorDashboard from "./pages/DonorDashboard";
import NGODashboard from "./pages/NGODashboard";

import "./App.css";

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>

                <Navbar />

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/register" element={<Register />} />

                    <Route
                        path="/donor-dashboard"
                        element={
                            <ProtectedRoute role="donor">
                                <DonorDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/ngo-dashboard"
                        element={
                            <ProtectedRoute role="ngo">
                                <NGODashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Routes>

            </AuthProvider>
        </BrowserRouter>
    );
}

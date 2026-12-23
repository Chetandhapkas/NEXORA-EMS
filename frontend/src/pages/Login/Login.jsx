
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginAdmin } from "../../services/authService";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const data = await loginAdmin(email, password);

            sessionStorage.setItem("admin", JSON.stringify(data));

            navigate("/dashboard");

        } catch (err) {
            console.error("Login Error:", err);
            setError(err.message || "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <div className="login-header">

                    <div className="brand-logo">
                        N
                    </div>

                    <h1>NEXORA <span>EMS</span></h1>

                    <p className="brand-description">
                        Employee Management System
                    </p>

                </div>

                <div className="login-content">

                    <h2>Welcome Back</h2>

                    <p className="login-subtitle">
                        Sign in to access your admin dashboard.
                    </p>

                    <form onSubmit={handleLogin}>

                        <div className="form-group">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="username"
                            />

                        </div>

                        <div className="form-group">

                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                            />

                        </div>

                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                    </form>

                    <div className="login-note">
                        <span className="security-dot"></span>
                        Secure Administrator Access
                    </div>

                </div>

                <div className="login-footer">
                    © 2026 NEXORA EMS. All rights reserved.
                </div>

            </div>

        </div>
    );
}

export default Login;

import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {

    // Store email and password
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Store error messages
    const [error, setError] = useState("");

    // Show or hide password
    const [showPassword, setShowPassword] = useState(false);

    // Login button functionality
    const handleLogin = (event) => {

        event.preventDefault();

        // Check empty fields
        if (email.trim() === "" || password.trim() === "") {
            setError("Please enter email and password.");
            return;
        }

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        // Validation successful
        setError("");

onLogin();
    };

    return (

        <div className="login-container">

            <div className="login-card">

                <div className="login-header">

                    <h1>NEXORA</h1>

                    <p>Employee Management System</p>

                </div>

                <div className="login-heading">

                    <h2>Welcome Back!</h2>

                    <p>Login to your administrator account</p>

                </div>

                <form onSubmit={handleLogin}>

                    <div className="input-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                setError("");
                            }}
                        />

                    </div>

                    <div className="input-group">

                        <label>Password</label>

                        <div className="password-box">

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) => {
                                    setPassword(event.target.value);
                                    setError("");
                                }}
                            />

                            <button
                                type="button"
                                className="show-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button type="submit" className="login-button">
                        Login
                    </button>

                </form>

                <div className="login-footer">

                    <p>© 2026 NEXORA AI and DATA LLP</p>

                </div>

            </div>

        </div>

    );

}

export default Login;
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function AppContent() {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate("/dashboard");
    };

    const handleLogout = () => {
        navigate("/login");
    };

    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route
                path="/login"
                element={<Login onLogin={handleLogin} />}
            />

            <Route
                path="/dashboard"
                element={<Dashboard onLogout={handleLogout} />}
            />
        </Routes>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;
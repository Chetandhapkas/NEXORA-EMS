
import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import EmployeeList from "./pages/Employees/EmployeeList";
import DepartmentList from "./pages/Departments/DepartmentList";
import Settings from "./pages/Settings/Settings";

import Sidebar from "./components/Sidebar/Sidebar";

import "./App.css";

// Common admin page structure
function AdminPages() {
    return (
        <div className="app-layout">

            <Sidebar />

            <main className="app-main">
                <Outlet />
            </main>

        </div>
    );
}

function App() {
    return (
        <Routes>

            {/* Login */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />

            {/* Admin Pages */}
            <Route element={<AdminPages />}>

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/employees"
                    element={<EmployeeList />}
                />

                <Route
                    path="/employees/add"
                    element={<EmployeeList />}
                />

                <Route
                    path="/departments"
                    element={<DepartmentList />}
                />

                <Route
                    path="/settings"
                    element={<Settings />}
                />

            </Route>

            {/* Unknown Routes */}
            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>
    );
}

export default App;

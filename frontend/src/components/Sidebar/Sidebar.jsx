
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    Building2,
    Settings,
    LogOut,
    UserCircle
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("managerLogin");

        navigate("/");
    };

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <div className="logo-icon">
                    <Users size={25} />
                </div>

                <div>
                    <h2>EmpManage</h2>
                    <p>Management System</p>
                </div>
            </div>

            <div className="sidebar-profile">
                <div className="profile-icon">
                    <UserCircle size={35} />
                </div>

                <div>
                    <h4>Administrator</h4>
                    <p>Admin Account</p>
                </div>
            </div>

            <div className="sidebar-menu">

                <p className="menu-heading">MAIN MENU</p>

                <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                        `sidebar-link ${isActive ? "active" : ""}`
                    }
                >
                    <LayoutDashboard size={19} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to="/employees"
                    className={({ isActive }) =>
                        `sidebar-link ${isActive ? "active" : ""}`
                    }
                >
                    <Users size={19} />
                    <span>Employees</span>
                </NavLink>

                <NavLink
                    to="/departments"
                    className={({ isActive }) =>
                        `sidebar-link ${isActive ? "active" : ""}`
                    }
                >
                    <Building2 size={19} />
                    <span>Departments</span>
                </NavLink>

                <p className="menu-heading settings-heading">
                    PREFERENCES
                </p>

                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `sidebar-link ${isActive ? "active" : ""}`
                    }
                >
                    <Settings size={19} />
                    <span>Settings</span>
                </NavLink>

            </div>

            <div className="sidebar-bottom">

                <button
                    type="button"
                    className="sidebar-logout"
                    onClick={handleLogout}
                >
                    <LogOut size={19} />
                    <span>Logout</span>
                </button>

                <p className="sidebar-footer">
                    Employee Management System
                </p>

            </div>

        </aside>
    );
}

export default Sidebar;

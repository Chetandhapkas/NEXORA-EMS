import React from 'react';
import './Dashboard.css';

function Dashboard({ onLogout }) {

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="sidebar">

                <h2 className="logo">NEXORA EMS</h2>

                <nav>
                    <a href="#dashboard" className="active">Dashboard</a>
                    <a href="#employees">Employee Management</a>
                    <a href="#add-employee">Add Employee</a>
                    <a href="#search">Search Employee</a>
                </nav>

                <button className="logout-btn" onClick={onLogout}>
                    Logout
                </button>

            </aside>

            {/* Main Dashboard */}
            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>Admin Dashboard</h1>
                        <p>Welcome back, Administrator!</p>
                    </div>

                    <div className="admin-profile">
                        <span>👤</span>
                        <span>Admin</span>
                    </div>
                </header>

                {/* Statistics Cards */}
                <section className="stats-container">

                    <div className="stat-card">
                        <h3>Total Employees</h3>
                        <h1>120</h1>
                        <p>Registered employees</p>
                    </div>

                    <div className="stat-card">
                        <h3>Departments</h3>
                        <h1>8</h1>
                        <p>Active departments</p>
                    </div>

                    <div className="stat-card">
                        <h3>Active Employees</h3>
                        <h1>110</h1>
                        <p>Currently working</p>
                    </div>

                    <div className="stat-card">
                        <h3>New Employees</h3>
                        <h1>10</h1>
                        <p>Recently joined</p>
                    </div>

                </section>

                {/* Department Information */}
                <section className="department-section">

                    <h2>Department Overview</h2>

                    <div className="department-list">
                        <p>IT Department <span>35 Employees</span></p>
                        <p>HR Department <span>15 Employees</span></p>
                        <p>Finance Department <span>20 Employees</span></p>
                        <p>Marketing Department <span>25 Employees</span></p>
                        <p>Sales Department <span>25 Employees</span></p>
                    </div>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;
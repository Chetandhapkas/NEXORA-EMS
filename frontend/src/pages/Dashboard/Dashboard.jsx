
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserCheck,
  Building2,
  UserPlus,
  Search,
  Bell,
  LayoutDashboard,
  BriefcaseBusiness,
  Settings,
  LogOut
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const employees = [
    {
      id: "EMP001",
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      department: "IT",
      designation: "Java Developer",
      status: "Active"
    },
    {
      id: "EMP002",
      name: "Priya Patil",
      email: "priya@gmail.com",
      department: "HR",
      designation: "HR Executive",
      status: "Active"
    },
    {
      id: "EMP003",
      name: "Amit Verma",
      email: "amit@gmail.com",
      department: "Finance",
      designation: "Accountant",
      status: "Active"
    },
    {
      id: "EMP004",
      name: "Sneha Joshi",
      email: "sneha@gmail.com",
      department: "Marketing",
      designation: "Marketing Executive",
      status: "Active"
    }
  ];

  const totalEmployees = 4;
  const activeEmployees = 4;
  const departments = 4;

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="sidebar-logo">
          <Users size={28} />
          <h2>EmployeeMS</h2>
        </div>

        <div className="sidebar-menu">

          <p className="menu-heading">MAIN MENU</p>

          <button
            className="menu-item active"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            className="menu-item"
            onClick={() => navigate("/employees")}
          >
            <Users size={19} />
            Employees
          </button>

          <button
            className="menu-item"
            onClick={() => navigate("/employees/add")}
          >
            <UserPlus size={19} />
            Add Employee
          </button>

          <p className="menu-heading">GENERAL</p>

          <button className="menu-item">
            <BriefcaseBusiness size={19} />
            Departments
          </button>

          <button className="menu-item">
            <Settings size={19} />
            Settings
          </button>

        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="dashboard-main">

        {/* Navbar */}
        <header className="dashboard-navbar">

          <div>
            <h2>Dashboard</h2>
            <p>Welcome back, Admin!</p>
          </div>

          <div className="navbar-right">

            <button className="notification-button" aria-label="Notifications">
              <Bell size={20} />
            </button>

            <div className="admin-profile">
              <div className="admin-avatar">A</div>
              <div>
                <h4>Administrator</h4>
                <span>Admin</span>
              </div>
            </div>

          </div>

        </header>

        {/* Dashboard Content */}
        <section className="dashboard-content">

          <div className="welcome-section">
            <div>
              <h1>Employee Overview</h1>
              <p>Manage your employees and monitor company information.</p>
            </div>

            <button
              className="add-employee-btn"
              onClick={() => navigate("/employees/add")}
            >
              <UserPlus size={18} />
              Add Employee
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="stats-container">

            <div className="stat-card">
              <div className="stat-icon blue">
                <Users size={25} />
              </div>
              <div>
                <p>Total Employees</p>
                <h2>{totalEmployees}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <UserCheck size={25} />
              </div>
              <div>
                <p>Active Employees</p>
                <h2>{activeEmployees}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <Building2 size={25} />
              </div>
              <div>
                <p>Departments</p>
                <h2>{departments}</h2>
              </div>
            </div>

          </div>

          {/* Recent Employees */}
          <div className="employee-section">

            <div className="section-header">
              <div>
                <h2>Recent Employees</h2>
                <p>Recently added employee records</p>
              </div>

              <button
                className="view-all-btn"
                onClick={() => navigate("/employees")}
              >
                View All
              </button>
            </div>

            <div className="table-wrapper">

              <table className="employee-table">

                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.id}</td>
                      <td>
                        <div className="employee-name">
                          <div className="employee-avatar">
                            {employee.name.charAt(0)}
                          </div>
                          <div>
                            <strong>{employee.name}</strong>
                            <small>{employee.email}</small>
                          </div>
                        </div>
                      </td>
                      <td>{employee.department}</td>
                      <td>{employee.designation}</td>
                      <td>
                        <span className="status-active">
                          {employee.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Users,
    UserCheck,
    Building2,
    UserPlus,
    ArrowRight,
    RefreshCw
} from "lucide-react";

import { getEmployees } from "../../services/employeeService";
import DashboardCharts from "../../components/DashboardCharts/DashboardCharts";

import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Get employee name
    const getEmployeeName = (employee) => {
        return (
            employee.fullName ||
            employee.name ||
            employee.employeeName ||
            `${employee.firstName || ""} ${employee.lastName || ""}`.trim() ||
            "Unknown Employee"
        );
    };

    // Get department name
    const getDepartment = (employee) => {
        if (
            typeof employee.department === "object" &&
            employee.department !== null
        ) {
            return (
                employee.department.departmentName ||
                employee.department.name ||
                "Not Assigned"
            );
        }

        return (
            employee.department ||
            employee.departmentName ||
            "Not Assigned"
        );
    };

    // Get employee ID
    const getEmployeeId = (employee) => {
        return employee.id ?? employee.employeeId ?? "N/A";
    };

    // Get employee status
    const getEmployeeStatus = (employee) => {
        return employee.status || "Not Specified";
    };

    // Fetch employees from backend
    const fetchEmployees = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getEmployees();
            const data = response?.data ?? response;

            const records = Array.isArray(data)
                ? data
                : data?.content ??
                  data?.employees ??
                  data?.data ??
                  [];

            if (!Array.isArray(records)) {
                throw new Error("Invalid employee data received.");
            }

            setEmployees(records);
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.response?.data?.error ||
                err.message ||
                "Unable to load employee records."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // Dashboard statistics
    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
        (employee) =>
            String(employee.status || "").toLowerCase() === "active"
    ).length;

    const departments = new Set(
        employees
            .map((employee) => getDepartment(employee))
            .filter((department) => department !== "Not Assigned")
            .map((department) => String(department).toLowerCase())
    ).size;

    // Latest five employees
    const recentEmployees = [...employees].slice(-5).reverse();

    return (
        <div className="dashboard-page">

            {/* Dashboard Header */}
            <div className="dashboard-heading">
                <div>
                    <span className="dashboard-subtitle">
                        OVERVIEW
                    </span>

                    <h1>Dashboard</h1>

                    <p>
                        Welcome back, Administrator! Here's what's happening
                        in your organization.
                    </p>
                </div>

                <button
                    type="button"
                    className="dashboard-add-btn"
                    onClick={() => navigate("/employees/add")}
                >
                    <UserPlus size={18} />
                    Add Employee
                </button>
            </div>

            {/* Error Message */}
            {error && (
                <div className="dashboard-error">
                    <span>{error}</span>

                    <button
                        type="button"
                        onClick={fetchEmployees}
                        disabled={loading}
                    >
                        <RefreshCw size={15} />
                        Retry
                    </button>
                </div>
            )}

            {/* Statistics Cards */}
            <div className="dashboard-stats">

                {/* Total Employees */}
                <div className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <div className="dashboard-stat-icon blue">
                            <Users size={23} />
                        </div>

                        <span className="stat-label">
                            EMPLOYEES
                        </span>
                    </div>

                    <h2>
                        {loading ? "..." : totalEmployees}
                    </h2>

                    <p>Total registered employees</p>
                </div>

                {/* Active Employees */}
                <div className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <div className="dashboard-stat-icon green">
                            <UserCheck size={23} />
                        </div>

                        <span className="stat-label">
                            ACTIVE
                        </span>
                    </div>

                    <h2>
                        {loading ? "..." : activeEmployees}
                    </h2>

                    <p>Currently active employees</p>
                </div>

                {/* Departments */}
                <div className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <div className="dashboard-stat-icon purple">
                            <Building2 size={23} />
                        </div>

                        <span className="stat-label">
                            DEPARTMENTS
                        </span>
                    </div>

                    <h2>
                        {loading ? "..." : departments}
                    </h2>

                    <p>Departments with employees</p>
                </div>
            </div>

            {/* Dashboard Charts */}
            {!loading && (
                <DashboardCharts
                    employees={employees}
                />
            )}

            {/* Recent Employees Section */}
            <section className="dashboard-employee-section">

                <div className="dashboard-section-header">
                    <div>
                        <span className="dashboard-section-tag">
                            EMPLOYEE RECORDS
                        </span>

                        <h2>Recent Employees</h2>

                        <p>
                            Overview of recently added employees.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="dashboard-view-all"
                        onClick={() => navigate("/employees")}
                    >
                        View All
                        <ArrowRight size={16} />
                    </button>
                </div>

                {/* Employee Table */}
                <div className="dashboard-table-wrapper">
                    <table className="dashboard-table">

                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Employee Details</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="dashboard-empty">
                                        Loading employee records...
                                    </td>
                                </tr>
                            ) : recentEmployees.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="dashboard-empty">
                                        No employee records found.
                                        <br />
                                        Add your first employee to get started.
                                    </td>
                                </tr>
                            ) : (
                                recentEmployees.map((employee, index) => {
                                    const name = getEmployeeName(employee);
                                    const status = getEmployeeStatus(employee);
                                    const employeeId = getEmployeeId(employee);

                                    return (
                                        <tr
                                            key={
                                                employeeId !== "N/A"
                                                    ? employeeId
                                                    : index
                                            }
                                        >
                                            <td>
                                                <span className="dashboard-employee-id">
                                                    {employeeId}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="dashboard-employee-name">
                                                    <div className="dashboard-avatar">
                                                        {name.charAt(0).toUpperCase()}
                                                    </div>

                                                    <div>
                                                        <strong>{name}</strong>

                                                        <small>
                                                            {employee.email || "No email"}
                                                        </small>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>
                                                {getDepartment(employee)}
                                            </td>

                                            <td>
                                                {employee.designation || "Not Assigned"}
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        String(status).toLowerCase() === "active"
                                                            ? "dashboard-status-active"
                                                            : "dashboard-status-other"
                                                    }
                                                >
                                                    {status}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="dashboard-table-footer">
                    Showing {loading ? 0 : recentEmployees.length} of{" "}
                    {totalEmployees} employees
                </div>
            </section>
        </div>
    );
}

export default Dashboard;

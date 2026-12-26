
import React, {
    useEffect,
    useMemo,
    useState,
    useCallback
} from "react";

import { useNavigate, useLocation } from "react-router-dom";

import EmployeeForm from "../../components/EmployeeForm/EmployeeForm";
import EmployeeTable from "../../components/EmployeeTable/EmployeeTable";
import EmployeeProfile from "../../components/EmployeeProfile/EmployeeProfile";
import SearchBar from "../../components/SearchBar/SearchBar";

import {
    getEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    updateEmployeeStatus,
    updateEmployeeWorkMode
} from "../../services/employeeService";

import "./Employees.css";

function EmployeeList() {

    const navigate = useNavigate();
    const location = useLocation();

    const [employees, setEmployees] = useState([]);

    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    // Employee profile state
    const [selectedProfile, setSelectedProfile] = useState(null);
    const [statusSaving, setStatusSaving] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Get employee ID from backend response
    const getEmployeeId = (employee) => {
        return employee?.employeeId ?? employee?.id;
    };

    // Get employee name
    const getEmployeeName = (employee) => {
        return (
            employee?.name ||
            employee?.fullName ||
            employee?.employeeName ||
            `${employee?.firstName || ""} ${employee?.lastName || ""}`.trim() ||
            "Unknown Employee"
        );
    };

    // Get department name
    const getDepartmentName = (employee) => {

        if (
            typeof employee?.department === "object" &&
            employee.department !== null
        ) {
            return (
                employee.department.departmentName ||
                employee.department.name ||
                ""
            );
        }

        return (
            employee?.departmentName ||
            employee?.department ||
            ""
        );
    };

    // Get readable backend error
    const getErrorMessage = (err) => {
        return (
            err?.response?.data?.message ||
            err?.response?.data?.error ||
            err?.message ||
            "Something went wrong. Please try again."
        );
    };

    // Fetch employees
    const fetchEmployees = useCallback(async () => {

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
                throw new Error("Invalid employee data received from backend.");
            }

            setEmployees(records);

            return true;

        } catch (err) {

            setEmployees([]);
            setError(getErrorMessage(err));

            return false;

        } finally {
            setLoading(false);
        }

    }, []);

    // Load employees when page opens
    useEffect(() => {
        fetchEmployees();
    }, [fetchEmployees]);

    // Open add form when Dashboard navigates to /employees/add
    useEffect(() => {

        if (location.pathname === "/employees/add") {

            setSelectedEmployee(null);
            setShowForm(true);
            setSelectedProfile(null);
            setError("");
            setMessage("");

        } else if (location.pathname === "/employees") {

            setShowForm(false);
            setSelectedEmployee(null);

        }

    }, [location.pathname]);

    // Search and department filtering
    const filteredEmployees = useMemo(() => {

        return employees.filter((employee) => {

            const employeeName =
                getEmployeeName(employee).toLowerCase();

            const employeeDepartment =
                getDepartmentName(employee).toLowerCase();

            const matchesSearch = employeeName.includes(
                search.trim().toLowerCase()
            );

            const matchesDepartment =
                !department ||
                employeeDepartment === department.toLowerCase();

            return matchesSearch && matchesDepartment;

        });

    }, [employees, search, department]);

    // Add or update employee
    const handleSave = async (employeeData) => {

        try {

            setSaving(true);
            setError("");
            setMessage("");

            if (selectedEmployee) {

                const id = getEmployeeId(selectedEmployee);

                if (id == null) {
                    throw new Error("Employee ID is missing.");
                }

                await updateEmployee(id, employeeData);

                setMessage("Employee updated successfully!");

            } else {

                await createEmployee(employeeData);

                setMessage("Employee registered successfully!");

            }

            setShowForm(false);
            setSelectedEmployee(null);

            navigate("/employees");

            await fetchEmployees();

        } catch (err) {

            setError(getErrorMessage(err));

        } finally {

            setSaving(false);

        }
    };

    // Open edit form
    const handleEdit = (employee) => {

        setSelectedProfile(null);
        setSelectedEmployee(employee);
        setShowForm(true);

        setError("");
        setMessage("");

    };

    // Delete employee
    const handleDelete = async (id) => {

        if (id == null) {
            setError("Employee ID is missing.");
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setError("");
            setMessage("");

            await deleteEmployee(id);

            setMessage("Employee deleted successfully!");

            await fetchEmployees();

        } catch (err) {

            setError(getErrorMessage(err));

        }
    };

    // Open employee profile
    const handleViewProfile = (employee) => {

        setSelectedProfile(employee);
        setError("");
        setMessage("");

    };

    // Close employee profile
    const handleCloseProfile = () => {

        setSelectedProfile(null);

    };

    // Update employee status
    const handleStatusChange = async (employee, newStatus) => {

        const employeeId = getEmployeeId(employee);

        if (employeeId == null) {
            setError("Employee ID is missing.");
            return;
        }

        if (statusSaving) {
            return;
        }

        try {

            setStatusSaving(true);
            setError("");
            setMessage("");

            const response = await updateEmployeeStatus(
                employeeId,
                newStatus
            );

            const updatedEmployee = response?.data ?? response;

            const finalEmployee = {
                ...employee,
                ...updatedEmployee,
                status: updatedEmployee?.status || newStatus
            };

            // Update employee in the table
            setEmployees((previousEmployees) =>
                previousEmployees.map((item) =>
                    getEmployeeId(item) === employeeId
                        ? { ...item, ...finalEmployee }
                        : item
                )
            );

            // Update selected profile
            setSelectedProfile(finalEmployee);

            setMessage("Employee status updated successfully!");

        } catch (err) {

            setError(getErrorMessage(err));

        } finally {

            setStatusSaving(false);

        }
    };

    // Update employee work mode
    const handleWorkModeChange = async (employee, newWorkMode) => {

        const employeeId = getEmployeeId(employee);

        if (employeeId == null) {
            setError("Employee ID is missing.");
            return;
        }

        if (statusSaving) {
            return;
        }

        try {

            setStatusSaving(true);
            setError("");
            setMessage("");

            const response = await updateEmployeeWorkMode(
                employeeId,
                newWorkMode
            );

            const updatedEmployee = response?.data ?? response;

            const finalEmployee = {
                ...employee,
                ...updatedEmployee,
                workMode: updatedEmployee?.workMode || newWorkMode
            };

            // Update employee in the table
            setEmployees((previousEmployees) =>
                previousEmployees.map((item) =>
                    getEmployeeId(item) === employeeId
                        ? { ...item, ...finalEmployee }
                        : item
                )
            );

            // Update selected profile
            setSelectedProfile(finalEmployee);

            setMessage("Employee work mode updated successfully!");

        } catch (err) {

            setError(getErrorMessage(err));

        } finally {

            setStatusSaving(false);

        }
    };

    // Open add employee form
    const handleAddNew = () => {

        setSelectedProfile(null);
        setSelectedEmployee(null);
        setShowForm(true);

        setError("");
        setMessage("");

        navigate("/employees/add");

    };

    // Close form
    const handleCancel = () => {

        setShowForm(false);
        setSelectedEmployee(null);

        setError("");
        setMessage("");

        navigate("/employees");

    };

    // Calculate department count
    const departmentCount = useMemo(() => {

        const departments = employees
            .map((employee) => getDepartmentName(employee).trim())
            .filter(Boolean);

        return new Set(
            departments.map((name) => name.toLowerCase())
        ).size;

    }, [employees]);

    return (

        <div className="employees-page">

            {/* Page heading */}
            <div className="page-heading">

                <div>
                    <p className="page-eyebrow">
                        WORKFORCE MANAGEMENT
                    </p>

                    <h1>Employee Management</h1>

                    <p className="page-subtitle">
                        Manage employee information and records in one place.
                    </p>
                </div>

                {!showForm && (
                    <button
                        type="button"
                        className="btn-primary add-employee-btn"
                        onClick={handleAddNew}
                    >
                        + Add Employee
                    </button>
                )}

            </div>

            {/* Error message */}
            {error && (
                <div className="alert alert-error" role="alert">

                    <span>{error}</span>

                    <button
                        type="button"
                        aria-label="Close error message"
                        onClick={() => setError("")}
                    >
                        ×
                    </button>

                </div>
            )}

            {/* Success message */}
            {message && (
                <div className="alert alert-success" role="status">

                    <span>{message}</span>

                    <button
                        type="button"
                        aria-label="Close success message"
                        onClick={() => setMessage("")}
                    >
                        ×
                    </button>

                </div>
            )}

            {/* Employee statistics */}
            <div className="employee-stats">

                <div className="stat-card">
                    <div className="stat-icon stat-blue">
                        👥
                    </div>

                    <div>
                        <p>Total Employees</p>
                        <h2>{loading ? "..." : employees.length}</h2>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon stat-purple">
                        ▦
                    </div>

                    <div>
                        <p>Departments</p>
                        <h2>{loading ? "..." : departmentCount}</h2>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon stat-green">
                        ✓
                    </div>

                    <div>
                        <p>Filtered Records</p>
                        <h2>{loading ? "..." : filteredEmployees.length}</h2>
                    </div>
                </div>

            </div>

            {/* Add and edit employee form */}
            {showForm && (

                <section className="content-card form-card">

                    <div className="section-heading">

                        <div>
                            <h2>
                                {selectedEmployee
                                    ? "Update Employee"
                                    : "Register New Employee"}
                            </h2>

                            <p>
                                Enter the employee details below.
                            </p>
                        </div>

                    </div>

                    <EmployeeForm
                        employee={selectedEmployee}
                        onSubmit={handleSave}
                        onCancel={handleCancel}
                        saving={saving}
                    />

                </section>

            )}

            {/* Employee records */}
            <section className="content-card">

                <div className="section-heading records-heading">

                    <div>
                        <h2>Employee Records</h2>

                        <p>
                            View, search and manage employee details.
                        </p>
                    </div>

                    <span className="record-count">
                        {loading ? "Loading..." : `${filteredEmployees.length} Records`}
                    </span>

                </div>

                {/* Search and department filter */}
                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    department={department}
                    setDepartment={setDepartment}
                />

                {/* Employee table */}
                {loading ? (

                    <div className="loading-state">
                        Loading employee records...
                    </div>

                ) : error && employees.length === 0 ? (

                    <div className="loading-state">
                        Unable to load employees. Check your backend connection.
                    </div>

                ) : (

                    <div className="employee-table-scroll">
                        <EmployeeTable
                            employees={filteredEmployees}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onView={handleViewProfile}
                        />
                    </div>

                )}

            </section>

            {/* Employee Profile Popup */}
            {selectedProfile && (
                <EmployeeProfile
                    employee={selectedProfile}
                    onClose={handleCloseProfile}
                    onStatusChange={handleStatusChange}
                    onWorkModeChange={handleWorkModeChange}
                    saving={statusSaving}
                />
            )}

        </div>
    );
}

export default EmployeeList;

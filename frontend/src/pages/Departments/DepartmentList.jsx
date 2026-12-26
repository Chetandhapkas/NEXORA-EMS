
import React, { useEffect, useMemo, useState } from "react";

import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Building2,
    X,
    Layers3
} from "lucide-react";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip
} from "recharts";

import {
    getDepartments,
    addDepartment,
    updateDepartment,
    deleteDepartment
} from "../../services/departmentService";

import { getEmployees } from "../../services/employeeService";

import "./DepartmentList.css";

// Dynamic color palette
const COLORS = [
    "#3978d5",
    "#16a085",
    "#8b6bd6",
    "#e5a13c",
    "#e16b75",
    "#39a6b8",
    "#718096",
    "#d977b8",
    "#65a30d",
    "#0891b2"
];

function DepartmentList() {

    const [departments, setDepartments] = useState([]);
    const [employees, setEmployees] = useState([]);

    const [departmentName, setDepartmentName] = useState("");
    const [description, setDescription] = useState("");

    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch departments
    const fetchDepartments = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await getDepartments();

            const data = Array.isArray(response)
                ? response
                : Array.isArray(response?.content)
                    ? response.content
                    : Array.isArray(response?.data)
                        ? response.data
                        : [];

            setDepartments(data);

        } catch (err) {

            console.error("Department loading error:", err);
            setError(err.message || "Unable to load departments.");

        } finally {

            setLoading(false);

        }
    };

    // Fetch employees
    const fetchEmployees = async () => {

        try {

            const response = await getEmployees();

            const data = Array.isArray(response)
                ? response
                : Array.isArray(response?.content)
                    ? response.content
                    : Array.isArray(response?.data)
                        ? response.data
                        : [];

            setEmployees(data);

        } catch (err) {

            console.error("Employee loading error:", err);

        }
    };

    // Initial loading
    useEffect(() => {

        fetchDepartments();
        fetchEmployees();

    }, []);

    // Get department ID
    const getDepartmentId = (department) => {

        return department.departmentId ?? department.id;

    };

    // Dynamic department distribution
    const departmentChartData = useMemo(() => {

        return departments.map((department) => {

            const departmentId = String(
                getDepartmentId(department)
            );

            const departmentName = department.departmentName;

            const count = employees.filter((employee) => {

                const employeeDepartmentId =
                    employee.departmentId ??
                    employee.department?.departmentId ??
                    employee.department?.id;

                const employeeDepartmentName =
                    employee.departmentName ||
                    employee.department?.departmentName ||
                    employee.department?.name ||
                    (typeof employee.department === "string"
                        ? employee.department
                        : "");

                return (
                    String(employeeDepartmentId || "") === departmentId ||
                    employeeDepartmentName === departmentName
                );

            }).length;

            return {
                name: departmentName,
                value: count
            };

        });

    }, [departments, employees]);

    const hasDepartmentChartData = departmentChartData.some(
        (item) => item.value > 0
    );

    // Open add form
    const openAddForm = () => {

        setEditingId(null);
        setDepartmentName("");
        setDescription("");

        setError("");
        setSuccess("");

        setShowForm(true);

    };

    // Open edit form
    const openEditForm = (department) => {

        setEditingId(getDepartmentId(department));

        setDepartmentName(department.departmentName || "");
        setDescription(department.description || "");

        setError("");
        setSuccess("");

        setShowForm(true);

    };

    // Close form
    const closeForm = () => {

        if (saving) return;

        setShowForm(false);
        setEditingId(null);

        setDepartmentName("");
        setDescription("");

        setError("");

    };

    // Save department
    const handleSubmit = async (e) => {

        e.preventDefault();

        const name = departmentName.trim();
        const desc = description.trim();

        if (!name) {

            setError("Please enter department name.");
            return;

        }

        try {

            setSaving(true);
            setError("");
            setSuccess("");

            const departmentData = {
                departmentName: name,
                description: desc
            };

            if (editingId !== null) {

                await updateDepartment(editingId, departmentData);

                setSuccess("Department updated successfully.");

            } else {

                await addDepartment(departmentData);

                setSuccess("Department added successfully.");

            }

            setShowForm(false);
            setEditingId(null);

            setDepartmentName("");
            setDescription("");

            await fetchDepartments();
            await fetchEmployees();

        } catch (err) {

            console.error("Department save error:", err);
            setError(err.message || "Unable to save department.");

        } finally {

            setSaving(false);

        }
    };

    // Delete department
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this department?"
        );

        if (!confirmDelete) return;

        try {

            setDeletingId(id);
            setError("");
            setSuccess("");

            await deleteDepartment(id);

            setSuccess("Department deleted successfully.");

            await fetchDepartments();
            await fetchEmployees();

        } catch (err) {

            console.error("Department delete error:", err);
            setError(err.message || "Unable to delete department.");

        } finally {

            setDeletingId(null);

        }
    };

    // Search departments
    const filteredDepartments = departments.filter((department) =>
        (department.departmentName || "")
            .toLowerCase()
            .includes(search.trim().toLowerCase())
    );

    return (

        <div className="department-page">

            {/* Page Header */}
            <div className="department-header">

                <div>

                    <div className="department-heading-label">
                        <Layers3 size={15} />
                        ORGANIZATION
                    </div>

                    <h1>Department Management</h1>

                    <p>
                        Manage and organize your company departments.
                    </p>

                </div>

                <button
                    type="button"
                    className="add-department-btn"
                    onClick={openAddForm}
                >
                    <Plus size={18} />
                    Add Department
                </button>

            </div>

            {/* Summary */}
            <div className="department-summary">

                <div className="department-summary-icon">
                    <Building2 size={25} />
                </div>

                <div>
                    <p>Total Departments</p>
                    <h2>{departments.length}</h2>
                </div>

            </div>

            {/* Department Distribution Chart */}
            <div className="department-chart-card">

                <div className="department-chart-heading">

                    <div>
                        <h3>Department Distribution</h3>
                        <p>
                            Number of employees in each department
                        </p>
                    </div>

                </div>

                {hasDepartmentChartData ? (

                    <div className="department-chart-layout">

                        {/* Donut Chart */}
                        <div className="department-chart-area">

                           
<ResponsiveContainer width="100%" height={220}>
    <PieChart>
        <Pie
            data={departmentChartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={48}
            outerRadius={82}
            paddingAngle={3}
        >
            {departmentChartData.map((entry, index) => (
                <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                />
            ))}
        </Pie>

        <Tooltip
            contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                borderRadius: "10px",
                color: "#ffffff"
            }}
            itemStyle={{ color: "#ffffff" }}
            labelStyle={{ color: "#ffffff" }}
        />
    </PieChart>
</ResponsiveContainer>


                        </div>

                        {/* Dynamic Department Legend */}
                        <div className="department-chart-legend">

                            {departmentChartData.map((item, index) => (

                                <div
                                    className="department-legend-item"
                                    key={item.name}
                                >

                                    <div className="department-legend-left">

                                        <span
                                            className="department-legend-dot"
                                            style={{
                                                backgroundColor:
                                                    COLORS[index % COLORS.length]
                                            }}
                                        />

                                        <span className="department-legend-name">
                                            {item.name}
                                        </span>

                                    </div>

                                    <span className="department-legend-count">
                                        {item.value}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                ) : (

                    <div className="department-chart-empty">

                        <Building2 size={35} />

                        <strong>No employee data available</strong>

                        <p>
                            Department distribution will appear when
                            employees are assigned to departments.
                        </p>

                    </div>

                )}

            </div>

            {/* Main Content */}
            <div className="department-content">

                <div className="department-table-header">

                    <div>

                        <h2>All Departments</h2>

                        <p>
                            View and manage department information.
                        </p>

                    </div>

                    <div className="department-search">

                        <Search size={17} />

                        <input
                            type="text"
                            placeholder="Search department..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        {search && (

                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                            >
                                <X size={15} />
                            </button>

                        )}

                    </div>

                </div>

                {/* Notifications */}
                {error && (

                    <div className="department-error">
                        {error}
                    </div>

                )}

                {success && (

                    <div className="department-success">
                        {success}
                    </div>

                )}

                {/* Department Table */}
                {loading ? (

                    <div className="department-message">
                        Loading departments...
                    </div>

                ) : (

                    <div className="department-table-wrapper">

                        <table className="department-table">

                            <thead>

                                <tr>
                                    <th>Department ID</th>
                                    <th>Department Name</th>
                                    <th>Description</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {filteredDepartments.length > 0 ? (

                                    filteredDepartments.map((department, index) => {

                                        const id = getDepartmentId(department);

                                        return (

                                            <tr key={id ?? index}>

                                                <td>

                                                    <span className="department-id">
                                                        #{id}
                                                    </span>

                                                </td>

                                                <td>

                                                    <div className="department-name-cell">

                                                        <div className="department-row-icon">
                                                            <Building2 size={18} />
                                                        </div>

                                                        <span>
                                                            {department.departmentName}
                                                        </span>

                                                    </div>

                                                </td>

                                                <td>

                                                    <span className="department-description">
                                                        {department.description || "No description"}
                                                    </span>

                                                </td>

                                                <td>

                                                    <div className="department-actions">

                                                        <button
                                                            type="button"
                                                            className="department-edit-btn"
                                                            title="Edit Department"
                                                            onClick={() =>
                                                                openEditForm(department)
                                                            }
                                                        >
                                                            <Pencil size={15} />
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="department-delete-btn"
                                                            title="Delete Department"
                                                            disabled={deletingId === id}
                                                            onClick={() =>
                                                                handleDelete(id)
                                                            }
                                                        >
                                                            <Trash2 size={15} />
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        );

                                    })

                                ) : (

                                    <tr>

                                        <td colSpan="4">

                                            <div className="department-empty">

                                                <Building2 size={32} />

                                                <h3>No Departments Found</h3>

                                                <p>
                                                    Try another search or add a new department.
                                                </p>

                                            </div>

                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

            {/* Add / Edit Modal */}
            {showForm && (

                <div className="department-modal-overlay">

                    <div className="department-modal">

                        <div className="department-modal-header">

                            <div className="department-modal-title-icon">
                                <Building2 size={22} />
                            </div>

                            <div className="department-modal-heading">

                                <h2>
                                    {editingId !== null
                                        ? "Edit Department"
                                        : "Add Department"}
                                </h2>

                                <p>
                                    Enter the department information below.
                                </p>

                            </div>

                            <button
                                type="button"
                                className="department-close-btn"
                                onClick={closeForm}
                                disabled={saving}
                            >
                                <X size={20} />
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <label htmlFor="departmentName">
                                Department Name
                            </label>

                            <input
                                id="departmentName"
                                type="text"
                                placeholder="Enter department name"
                                value={departmentName}
                                onChange={(e) =>
                                    setDepartmentName(e.target.value)
                                }
                                maxLength={100}
                                required
                            />

                            <label htmlFor="departmentDescription">
                                Description
                            </label>

                            <textarea
                                id="departmentDescription"
                                placeholder="Enter department description (optional)"
                                value={description}
                                onChange={(e) =>
                                    setDescription(e.target.value)
                                }
                                maxLength={255}
                                rows={3}
                            />

                            {error && (

                                <p className="department-form-error">
                                    {error}
                                </p>

                            )}

                            <div className="department-form-actions">

                                <button
                                    type="button"
                                    className="department-cancel-btn"
                                    onClick={closeForm}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="department-save-btn"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingId !== null
                                            ? "Update Department"
                                            : "Save Department"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>

    );
}

export default DepartmentList;

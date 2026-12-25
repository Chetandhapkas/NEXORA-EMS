import React from "react";
import {
    Users,
    Pencil,
    Trash2,
    Phone,
    CalendarDays,
    Mail,
    MapPin
} from "lucide-react";

import "./EmployeeTable.css";

function EmployeeTable({ employees = [], onEdit, onDelete }) {
    const getEmployeeId = (employee) => {
        return employee.employeeId ?? employee.id;
    };

    const getEmployeeName = (employee) => {
        return (
            employee.name ||
            employee.fullName ||
            employee.employeeName ||
            `${employee.firstName || ""} ${employee.lastName || ""}`.trim() ||
            "Unknown Employee"
        );
    };

    const getDepartment = (employee) => {
        if (
            typeof employee.department === "object" &&
            employee.department !== null
        ) {
            return employee.department.departmentName || "Not Assigned";
        }

        return (
            employee.departmentName ||
            employee.department ||
            "Not Assigned"
        );
    };

    const getPhone = (employee) => {
        return employee.phone || employee.contactNumber || "Not Available";
    };

    const getStatus = (employee) => {
        return String(employee.status || "Not Specified").toUpperCase();
    };

    const getWorkMode = (employee) => {
        const mode = String(employee.workMode || "").toUpperCase();

        if (mode === "REMOTE") return "Remote";
        if (mode === "ONSITE" || mode === "ON-SITE") return "On-site";
        if (mode === "HYBRID") return "Hybrid";

        return "Not Specified";
    };

    const formatDate = (date) => {
        if (!date) return "Not Available";

        const formattedDate = new Date(
            `${String(date).substring(0, 10)}T00:00:00`
        );

        if (Number.isNaN(formattedDate.getTime())) {
            return "Not Available";
        }

        return formattedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    if (!employees || employees.length === 0) {
        return (
            <div className="employee-empty-state">
                <div className="employee-empty-icon">
                    <Users size={32} />
                </div>

                <h3>No Employees Found</h3>

                <p>
                    No employee records are available.
                    Add an employee or change your search filters.
                </p>
            </div>
        );
    }

    return (
        <div className="employee-table-wrapper">
            <table className="employee-table">
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Contact</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Joining Date</th>
                        <th>Status</th>
                        <th>Work Mode</th>
                        <th className="employee-actions-heading">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((employee, index) => {
                        const id = getEmployeeId(employee);
                        const name = getEmployeeName(employee);
                        const status = getStatus(employee);
                        const workMode = getWorkMode(employee);

                        return (
                            <tr key={id ?? index}>
                                <td>
                                    <div className="employee-name-cell">
                                        <div className="employee-avatar">
                                            {name.charAt(0).toUpperCase()}
                                        </div>

                                        <div className="employee-details">
                                            <strong>{name}</strong>

                                            <small>
                                                <Mail size={12} />
                                                {employee.email || "No email available"}
                                            </small>
                                        </div>
                                    </div>
                                </td>

                                <td>
                                    <div className="employee-contact">
                                        <Phone size={15} />
                                        <span>{getPhone(employee)}</span>
                                    </div>
                                </td>

                                <td>
                                    <span className="department-badge">
                                        {getDepartment(employee)}
                                    </span>
                                </td>

                                <td>
                                    <span className="employee-designation">
                                        {employee.designation || "Not Assigned"}
                                    </span>
                                </td>

                                <td>
                                    <div className="employee-date">
                                        <CalendarDays size={15} />
                                        <span>{formatDate(employee.joiningDate)}</span>
                                    </div>
                                </td>

                                <td>
                                    <span
                                        className={`employee-status-badge ${
                                            status === "ACTIVE"
                                                ? "status-active"
                                                : status === "INACTIVE"
                                                    ? "status-inactive"
                                                    : "status-unknown"
                                        }`}
                                    >
                                        <span className="status-indicator" />
                                        {status === "ACTIVE"
                                            ? "Active"
                                            : status === "INACTIVE"
                                                ? "Inactive"
                                                : status}
                                    </span>
                                </td>

                                <td>
                                    <span className="employee-workmode-badge">
                                        <MapPin size={13} />
                                        {workMode}
                                    </span>
                                </td>

                                <td>
                                    <div className="employee-table-actions">
                                        <button
                                            type="button"
                                            className="employee-edit-btn"
                                            onClick={() => onEdit && onEdit(employee)}
                                            title="Edit Employee"
                                            aria-label={`Edit ${name}`}
                                        >
                                            <Pencil size={15} />
                                            <span>Edit</span>
                                        </button>

                                        <button
                                            type="button"
                                            className="employee-delete-btn"
                                            onClick={() => onDelete && onDelete(id)}
                                            disabled={id == null}
                                            title="Delete Employee"
                                            aria-label={`Delete ${name}`}
                                        >
                                            <Trash2 size={15} />
                                            <span>Delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeTable;
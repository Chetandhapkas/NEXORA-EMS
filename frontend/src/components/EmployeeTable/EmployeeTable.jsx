
import React from "react";
import {
    Users,
    Pencil,
    Trash2,
    Phone,
    CalendarDays,
    Mail
} from "lucide-react";

import "./EmployeeTable.css";

function EmployeeTable({ employees = [], onEdit, onDelete }) {

    // Get employee ID
    const getEmployeeId = (employee) => {
        return employee.employeeId ?? employee.id;
    };

    // Get employee name
    const getEmployeeName = (employee) => {
        return (
            employee.name ||
            employee.fullName ||
            employee.employeeName ||
            `${employee.firstName || ""} ${employee.lastName || ""}`.trim() ||
            "Unknown Employee"
        );
    };

    // Get department name
    const getDepartment = (employee) => {

        if (typeof employee.department === "object" && employee.department !== null) {
            return employee.department.departmentName || "Not Assigned";
        }

        return (
            employee.departmentName ||
            employee.department ||
            "Not Assigned"
        );
    };

    // Get phone number
    const getPhone = (employee) => {
        return employee.phone || employee.contactNumber || "Not Available";
    };

    // Format joining date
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

    // Empty state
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
                        <th className="employee-actions-heading">Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {employees.map((employee, index) => {

                        const id = getEmployeeId(employee);
                        const name = getEmployeeName(employee);
                        const department = getDepartment(employee);

                        return (
                            <tr key={id ?? index}>

                                {/* Employee Information */}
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

                                {/* Contact */}
                                <td>
                                    <div className="employee-contact">
                                        <Phone size={15} />
                                        <span>{getPhone(employee)}</span>
                                    </div>
                                </td>

                                {/* Department */}
                                <td>
                                    <span className="department-badge">
                                        {department}
                                    </span>
                                </td>

                                {/* Designation */}
                                <td>
                                    <span className="employee-designation">
                                        {employee.designation || "Not Assigned"}
                                    </span>
                                </td>

                                {/* Joining Date */}
                                <td>
                                    <div className="employee-date">
                                        <CalendarDays size={15} />
                                        <span>
                                            {formatDate(employee.joiningDate)}
                                        </span>
                                    </div>
                                </td>

                                {/* Actions */}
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

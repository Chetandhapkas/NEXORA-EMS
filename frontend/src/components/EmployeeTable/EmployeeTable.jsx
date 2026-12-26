
import React from "react";

import {
    Users,
    Pencil,
    Trash2,
    Mail
} from "lucide-react";

import "./EmployeeTable.css";

function EmployeeTable({
    employees = [],
    onEdit,
    onDelete,
    onView
}) {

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
            return (
                employee.department.departmentName ||
                employee.department.name ||
                "Not Assigned"
            );
        }

        return (
            employee.departmentName ||
            employee.department ||
            "Not Assigned"
        );
    };

    const getStatus = (employee) => {

        const status = String(employee.status || "ACTIVE")
            .trim()
            .toUpperCase()
            .replace(/[\s-]+/g, "_");

        if (status === "ACTIVE") {
            return {
                label: "Active",
                className: "status-active"
            };
        }

        if (status === "INACTIVE") {
            return {
                label: "Inactive",
                className: "status-inactive"
            };
        }

        if (status === "ON_LEAVE") {
            return {
                label: "On Leave",
                className: "status-on-leave"
            };
        }

        return {
            label: status.replace(/_/g, " "),
            className: "status-unknown"
        };
    };

    const handleRowClick = (employee) => {
        if (onView) {
            onView(employee);
        }
    };

    const handleRowKeyDown = (event, employee) => {

        if (event.key === "Enter" || event.key === " ") {

            if (event.target !== event.currentTarget) {
                return;
            }

            event.preventDefault();
            handleRowClick(employee);
        }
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
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Status</th>
                        <th className="employee-actions-heading">
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody>

                    {employees.map((employee, index) => {

                        const id = getEmployeeId(employee);
                        const name = getEmployeeName(employee);
                        const status = getStatus(employee);

                        return (

                            <tr
                                key={id ?? index}
                                className={onView ? "employee-clickable-row" : ""}
                                onClick={() => handleRowClick(employee)}
                                onKeyDown={(event) =>
                                    handleRowKeyDown(event, employee)
                                }
                                tabIndex={onView ? 0 : undefined}
                                role={onView ? "button" : undefined}
                                aria-label={
                                    onView
                                        ? `View profile of ${name}`
                                        : undefined
                                }
                            >

                                {/* Employee */}
                                <td>

                                    <div className="employee-name-cell">

                                        <div className="employee-avatar">
                                            {name.charAt(0).toUpperCase()}
                                        </div>

                                        <div className="employee-details">

                                            <strong>{name}</strong>

                                            <small>
                                                <Mail size={13} />
                                                <span>
                                                    {employee.email || "No email available"}
                                                </span>
                                            </small>

                                        </div>

                                    </div>

                                </td>

                                {/* Department */}
                                <td>

                                    <span className="department-badge">
                                        {getDepartment(employee)}
                                    </span>

                                </td>

                                {/* Designation */}
                                <td>

                                    <span className="employee-designation">
                                        {employee.designation || "Not Assigned"}
                                    </span>

                                </td>

                                {/* Status */}
                                <td>

                                    <span
                                        className={`employee-status-badge ${status.className}`}
                                    >

                                        <span className="status-indicator" />

                                        {status.label}

                                    </span>

                                </td>

                                {/* Actions */}
                                <td>

                                    <div className="employee-table-actions">

                                        <button
                                            type="button"
                                            className="employee-edit-btn"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                onEdit && onEdit(employee);
                                            }}
                                            title="Edit Employee"
                                            aria-label={`Edit ${name}`}
                                        >
                                            <Pencil size={15} />
                                            <span>Edit</span>
                                        </button>

                                        <button
                                            type="button"
                                            className="employee-delete-btn"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                onDelete && onDelete(id);
                                            }}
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

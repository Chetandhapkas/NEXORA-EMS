
import React from "react";
import {
    X,
    Mail,
    Phone,
    Briefcase,
    Building2,
    CalendarDays,
    User
} from "lucide-react";

import "./EmployeeProfile.css";

function EmployeeProfile({
    employee,
    onClose,
    onStatusChange,
    onWorkModeChange,
    saving
}) {
    if (!employee) return null;

    const status = String(employee.status || "ACTIVE").toUpperCase();

    const workMode = String(employee.workMode || "").toUpperCase();

    const employeeName =
        employee.name ||
        employee.fullName ||
        employee.employeeName ||
        "Employee";

    const department =
        employee.departmentName ||
        employee.department?.departmentName ||
        employee.department ||
        "Not specified";

    const joiningDate = employee.joiningDate
        ? new Date(employee.joiningDate + "T00:00:00").toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
        : "Not specified";

    return (
        <div className="profile-overlay" onClick={onClose}>
            <div
                className="employee-profile-card"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="profile-header">
                    <div>
                        <span className="profile-heading">
                            EMPLOYEE PROFILE
                        </span>

                        <h2>{employeeName}</h2>

                        <p>{employee.employeeId || employee.id}</p>
                    </div>

                    <button
                        type="button"
                        className="profile-close-btn"
                        onClick={onClose}
                        aria-label="Close profile"
                    >
                        <X size={21} />
                    </button>
                </div>

                <div className="profile-avatar">
                    {employeeName.charAt(0).toUpperCase()}
                </div>

                <div className="profile-details">
                    <div className="profile-detail">
                        <Mail size={18} />
                        <div>
                            <span>Email</span>
                            <p>{employee.email || "Not specified"}</p>
                        </div>
                    </div>

                    <div className="profile-detail">
                        <Phone size={18} />
                        <div>
                            <span>Phone</span>
                            <p>
                                {employee.phone ||
                                    employee.contactNumber ||
                                    "Not specified"}
                            </p>
                        </div>
                    </div>

                    <div className="profile-detail">
                        <Building2 size={18} />
                        <div>
                            <span>Department</span>
                            <p>{department}</p>
                        </div>
                    </div>

                    <div className="profile-detail">
                        <Briefcase size={18} />
                        <div>
                            <span>Designation</span>
                            <p>{employee.designation || "Not specified"}</p>
                        </div>
                    </div>

                    <div className="profile-detail">
                        <CalendarDays size={18} />
                        <div>
                            <span>Joining Date</span>
                            <p>{joiningDate}</p>
                        </div>
                    </div>

                    <div className="profile-detail">
                        <User size={18} />
                        <div>
                            <span>Employee ID</span>
                            <p>
                                {employee.employeeId ||
                                    employee.id ||
                                    "Not specified"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Employee Status */}
                <div className="profile-status-section">
                    <label htmlFor="employee-status">
                        Employee Status
                    </label>

                    <select
                        id="employee-status"
                        value={status}
                        disabled={saving}
                        onChange={(event) =>
                            onStatusChange(employee, event.target.value)
                        }
                    >
                        <option value="ACTIVE">Active</option>
                        <option value="ON_LEAVE">On Leave</option>
                    </select>
                </div>

                {/* Employee Work Mode */}
                <div className="profile-status-section">
                    <label htmlFor="employee-work-mode">
                        Work Mode
                    </label>

                    <select
                        id="employee-work-mode"
                        value={workMode}
                        disabled={saving}
                        onChange={(event) =>
                            onWorkModeChange(employee, event.target.value)
                        }
                    >
                        <option value="">Select Work Mode</option>
                        <option value="REMOTE">Remote</option>
                        <option value="ON_SITE">On-site</option>
                        <option value="HYBRID">Hybrid</option>
                    </select>
                </div>

                {saving && (
                    <span className="profile-saving">
                        Saving changes...
                    </span>
                )}
            </div>
        </div>
    );
}

export default EmployeeProfile;

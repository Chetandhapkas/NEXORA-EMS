
import React, { useEffect, useState } from "react";

import {
    UserPlus,
    Save,
    X,
    User,
    Mail,
    Phone,
    Briefcase,
    Calendar
} from "lucide-react";

import { apiRequest } from "../../services/api";

import "./EmployeeForm.css";

function EmployeeForm({ employee, onSubmit, onCancel, saving }) {

    const [departments, setDepartments] = useState([]);
    const [loadingDepartments, setLoadingDepartments] = useState(false);
    const [departmentError, setDepartmentError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        departmentId: "",
        designation: "",
        joiningDate: ""
    });

    const [errors, setErrors] = useState({});

    // Fetch departments from backend
    const fetchDepartments = async () => {
        try {
            setLoadingDepartments(true);
            setDepartmentError("");

            const response = await apiRequest("/departments");

            const data = response?.data ?? response;

            if (!Array.isArray(data)) {
                throw new Error("Invalid department data received.");
            }

            setDepartments(data);

        } catch (error) {
            setDepartmentError(
                error.message || "Unable to load departments."
            );
        } finally {
            setLoadingDepartments(false);
        }
    };

    // Load departments when form opens
    useEffect(() => {
        fetchDepartments();
    }, []);

    // Fill form when editing an employee
    useEffect(() => {
        if (employee) {
            setFormData({
                name: employee.name || employee.fullName || "",
                email: employee.email || "",
                phone: employee.phone || employee.contactNumber || "",
                departmentId: String(
                    employee.departmentId ??
                    employee.department?.departmentId ??
                    ""
                ),
                designation: employee.designation || "",
                joiningDate: employee.joiningDate
                    ? String(employee.joiningDate).substring(0, 10)
                    : ""
            });
        } else {
            setFormData({
                name: "",
                email: "",
                phone: "",
                departmentId: "",
                designation: "",
                joiningDate: ""
            });
        }

        setErrors({});
    }, [employee]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));

        setErrors(previous => ({
            ...previous,
            [name]: ""
        }));
    };

    // Validate form
    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Employee name is required.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {
            newErrors.email = "Enter a valid email address.";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Contact number is required.";
        } else if (!/^[0-9]{10}$/.test(formData.phone)) {
            newErrors.phone = "Enter a valid 10-digit mobile number.";
        }

        if (!formData.departmentId) {
            newErrors.departmentId = "Please select a department.";
        }

        if (!formData.designation.trim()) {
            newErrors.designation = "Designation is required.";
        }

        if (!formData.joiningDate) {
            newErrors.joiningDate = "Joining date is required.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Submit employee information
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const employeeData = {
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),

            // Department ID is a String (DEPT1, DEPT2, etc.)
            departmentId: String(formData.departmentId),

            designation: formData.designation.trim(),
            joiningDate: formData.joiningDate
        };

        await onSubmit(employeeData);
    };

    return (
        <div className="employee-form-container">

            <form onSubmit={handleSubmit}>

                {/* Form heading */}
                <div className="employee-form-heading">

                    <div className="form-heading-icon">
                        <UserPlus size={23} />
                    </div>

                    <div>
                        <h3>
                            {employee
                                ? "Update Employee Details"
                                : "Employee Information"}
                        </h3>

                        <p>
                            Fill in the details to manage employee records.
                        </p>
                    </div>

                </div>

                {/* Personal Information */}
                <div className="form-section-title">
                    <User size={17} />
                    Personal Information
                </div>

                <div className="employee-form-grid">

                    {/* Employee Name */}
                    <div className="form-group">
                        <label>Full Name *</label>

                        <div className="input-wrapper">
                            <User size={17} />

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter employee full name"
                                value={formData.name}
                                onChange={handleChange}
                                maxLength={100}
                            />
                        </div>

                        {errors.name && (
                            <small className="form-error">
                                {errors.name}
                            </small>
                        )}
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label>Email Address *</label>

                        <div className="input-wrapper">
                            <Mail size={17} />

                            <input
                                type="email"
                                name="email"
                                placeholder="employee@gmail.com"
                                value={formData.email}
                                onChange={handleChange}
                                maxLength={150}
                            />
                        </div>

                        {errors.email && (
                            <small className="form-error">
                                {errors.email}
                            </small>
                        )}
                    </div>

                    {/* Phone */}
                    <div className="form-group">
                        <label>Contact Number *</label>

                        <div className="input-wrapper">
                            <Phone size={17} />

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter 10-digit mobile number"
                                maxLength={10}
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        {errors.phone && (
                            <small className="form-error">
                                {errors.phone}
                            </small>
                        )}
                    </div>

                    {/* Department */}
                    <div className="form-group">
                        <label>Department *</label>

                        <div className="input-wrapper">
                            <Briefcase size={17} />

                            <select
                                name="departmentId"
                                value={formData.departmentId}
                                onChange={handleChange}
                                disabled={loadingDepartments}
                            >
                                <option value="">
                                    {loadingDepartments
                                        ? "Loading departments..."
                                        : "Select Department"}
                                </option>

                                {departments.map(department => (
                                    <option
                                        key={department.departmentId}
                                        value={department.departmentId}
                                    >
                                        {department.departmentName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {errors.departmentId && (
                            <small className="form-error">
                                {errors.departmentId}
                            </small>
                        )}

                        {departmentError && (
                            <small className="form-error">
                                {departmentError}
                            </small>
                        )}

                        {!loadingDepartments &&
                            !departmentError &&
                            departments.length === 0 && (
                                <small className="form-error">
                                    No departments found. Please add a department first.
                                </small>
                            )}
                    </div>

                    {/* Designation */}
                    <div className="form-group">
                        <label>Designation *</label>

                        <div className="input-wrapper">
                            <Briefcase size={17} />

                            <input
                                type="text"
                                name="designation"
                                placeholder="e.g. Java Developer"
                                value={formData.designation}
                                onChange={handleChange}
                                maxLength={100}
                            />
                        </div>

                        {errors.designation && (
                            <small className="form-error">
                                {errors.designation}
                            </small>
                        )}
                    </div>

                    {/* Joining Date */}
                    <div className="form-group">
                        <label>Joining Date *</label>

                        <div className="input-wrapper">
                            <Calendar size={17} />

                            <input
                                type="date"
                                name="joiningDate"
                                value={formData.joiningDate}
                                onChange={handleChange}
                            />
                        </div>

                        {errors.joiningDate && (
                            <small className="form-error">
                                {errors.joiningDate}
                            </small>
                        )}
                    </div>

                </div>

                {/* Form buttons */}
                <div className="employee-form-actions">

                    <button
                        type="button"
                        className="cancel-form-btn"
                        onClick={onCancel}
                        disabled={saving}
                    >
                        <X size={17} />
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="save-employee-btn"
                        disabled={
                            saving ||
                            loadingDepartments ||
                            departments.length === 0
                        }
                    >
                        <Save size={17} />

                        {saving
                            ? "Saving..."
                            : employee
                                ? "Update Employee"
                                : "Save Employee"}
                    </button>

                </div>

            </form>

        </div>
    );
}

export default EmployeeForm;

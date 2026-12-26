
import React, { useEffect, useState } from "react";

import {
    UserPlus,
    Save,
    X,
    User,
    Mail,
    Phone,
    Briefcase,
    Calendar,
    Activity,
    MapPin
} from "lucide-react";

import { apiRequest } from "../../services/api";

import "./EmployeeForm.css";

const initialFormData = {
    name: "",
    email: "",
    phone: "",
    departmentId: "",
    designation: "",
    joiningDate: "",
    status: "ACTIVE",
    workMode: "ON_SITE"
};

function EmployeeForm({ employee, onSubmit, onCancel, saving }) {

    const [departments, setDepartments] = useState([]);
    const [loadingDepartments, setLoadingDepartments] = useState(false);
    const [departmentError, setDepartmentError] = useState("");
    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});

    // Load departments from the existing backend endpoint.
    useEffect(() => {

        let isMounted = true;

        const fetchDepartments = async () => {

            try {

                setLoadingDepartments(true);
                setDepartmentError("");

                const response = await apiRequest("/departments");
                const data = response?.data ?? response;

                if (!Array.isArray(data)) {
                    throw new Error("Invalid department data received.");
                }

                if (isMounted) {
                    setDepartments(data);
                }

            } catch (error) {

                if (isMounted) {
                    setDepartmentError(
                        error.message || "Unable to load departments."
                    );
                }

            } finally {

                if (isMounted) {
                    setLoadingDepartments(false);
                }
            }
        };

        fetchDepartments();

        return () => {
            isMounted = false;
        };

    }, []);

    // Fill the form when editing, or reset it when adding.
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
                    : "",

                status: String(
                    employee.status || "ACTIVE"
                ).toUpperCase(),

                workMode: String(
                    employee.workMode || "ON_SITE"
                ).toUpperCase()
            });

        } else {

            setFormData({ ...initialFormData });

        }

        setErrors({});

    }, [employee]);

    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: ""
        }));
    };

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

        if (!formData.status) {
            newErrors.status = "Please select employment status.";
        }

        if (!["ACTIVE", "ON_LEAVE"].includes(formData.status)) {
            newErrors.status = "Please select a valid employment status.";
        }

        if (!["REMOTE", "ON_SITE", "HYBRID"].includes(formData.workMode)) {
            newErrors.workMode = "Please select a valid work mode.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        const employeeData = {
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),

            // Department IDs are strings such as DEPT1.
            departmentId: formData.departmentId,

            designation: formData.designation.trim(),
            joiningDate: formData.joiningDate,
            status: formData.status,
            workMode: formData.workMode
        };

        await onSubmit(employeeData);
    };

    return (

        <div className="employee-form-container">

            <form onSubmit={handleSubmit}>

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

                <div className="form-section-title">
                    <User size={17} />
                    Personal Information
                </div>

                <div className="employee-form-grid">

                    {/* Full name */}
                    <div className="form-group">

                        <label htmlFor="employee-name">
                            Full Name *
                        </label>

                        <div className="input-wrapper">

                            <User size={17} />

                            <input
                                id="employee-name"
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

                        <label htmlFor="employee-email">
                            Email Address *
                        </label>

                        <div className="input-wrapper">

                            <Mail size={17} />

                            <input
                                id="employee-email"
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

                        <label htmlFor="employee-phone">
                            Contact Number *
                        </label>

                        <div className="input-wrapper">

                            <Phone size={17} />

                            <input
                                id="employee-phone"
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

                        <label htmlFor="employee-department">
                            Department *
                        </label>

                        <div className="input-wrapper">

                            <Briefcase size={17} />

                            <select
                                id="employee-department"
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

                                {departments.map((department) => (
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

                        <label htmlFor="employee-designation">
                            Designation *
                        </label>

                        <div className="input-wrapper">

                            <Briefcase size={17} />

                            <input
                                id="employee-designation"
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

                    {/* Joining date */}
                    <div className="form-group">

                        <label htmlFor="employee-joining-date">
                            Joining Date *
                        </label>

                        <div className="input-wrapper">

                            <Calendar size={17} />

                            <input
                                id="employee-joining-date"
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

                    {/* Employment status */}
                    <div className="form-group">

                        <label htmlFor="employee-status">
                            Employment Status *
                        </label>

                        <div className="input-wrapper">

                            <Activity size={17} />

                            <select
                                id="employee-status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="ACTIVE">Active</option>
                                <option value="ON_LEAVE">On Leave</option>
                            </select>

                        </div>

                        {errors.status && (
                            <small className="form-error">
                                {errors.status}
                            </small>
                        )}

                    </div>

                    {/* Work mode */}
                    <div className="form-group">

                        <label htmlFor="employee-work-mode">
                            Work Mode *
                        </label>

                        <div className="input-wrapper">

                            <MapPin size={17} />

                            <select
                                id="employee-work-mode"
                                name="workMode"
                                value={formData.workMode}
                                onChange={handleChange}
                            >
                                <option value="ON_SITE">On-site</option>
                                <option value="REMOTE">Remote</option>
                                <option value="HYBRID">Hybrid</option>
                            </select>

                        </div>

                        {errors.workMode && (
                            <small className="form-error">
                                {errors.workMode}
                            </small>
                        )}

                    </div>

                </div>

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

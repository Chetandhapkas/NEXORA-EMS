
import React, { useEffect, useState } from "react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  joiningDate: "",
};

function EmployeeForm({
  employee,
  onSubmit,
  onCancel,
  saving,
}) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name || "",
        email: employee.email || "",
        phone: employee.phone || "",
        department: employee.department || "",
        designation: employee.designation || "",
        joiningDate: employee.joiningDate
          ? employee.joiningDate.substring(0, 10)
          : "",
      });
    } else {
      setForm(initialForm);
    }

    setErrors({});
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Employee name is required";
    } else if (!/^[a-zA-Z\s.'-]{2,60}$/.test(form.name.trim())) {
      newErrors.name = "Enter a valid name";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }

    if (!form.department) {
      newErrors.department = "Select a department";
    }

    if (!form.designation.trim()) {
      newErrors.designation = "Designation is required";
    }

    if (!form.joiningDate) {
      newErrors.joiningDate = "Joining date is required";
    } else if (form.joiningDate > new Date().toISOString().slice(0, 10)) {
      newErrors.joiningDate = "Joining date cannot be in the future";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      ...form,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      designation: form.designation.trim(),
    });
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">

        <div className="form-group">
          <label>Employee Name *</label>
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={form.name}
            onChange={handleChange}
            maxLength={60}
          />
          {errors.name && (
            <small className="error-text">{errors.name}</small>
          )}
        </div>

        <div className="form-group">
          <label>Email Address *</label>
          <input
            type="email"
            name="email"
            placeholder="example@gmail.com"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && (
            <small className="error-text">{errors.email}</small>
          )}
        </div>

        <div className="form-group">
          <label>Phone Number *</label>
          <input
            type="tel"
            name="phone"
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={handleChange}
            maxLength={10}
          />
          {errors.phone && (
            <small className="error-text">{errors.phone}</small>
          )}
        </div>

        <div className="form-group">
          <label>Department *</label>
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="HR">Human Resources</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="Operations">Operations</option>
          </select>
          {errors.department && (
            <small className="error-text">
              {errors.department}
            </small>
          )}
        </div>

        <div className="form-group">
          <label>Designation *</label>
          <input
            type="text"
            name="designation"
            placeholder="e.g. Software Developer"
            value={form.designation}
            onChange={handleChange}
            maxLength={80}
          />
          {errors.designation && (
            <small className="error-text">
              {errors.designation}
            </small>
          )}
        </div>

        <div className="form-group">
          <label>Joining Date *</label>
          <input
            type="date"
            name="joiningDate"
            value={form.joiningDate}
            max={new Date().toISOString().slice(0, 10)}
            onChange={handleChange}
          />
          {errors.joiningDate && (
            <small className="error-text">
              {errors.joiningDate}
            </small>
          )}
        </div>

      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="btn-primary"
          disabled={saving}
        >
          {saving
            ? "Saving..."
            : employee
              ? "Update Employee"
              : "Register Employee"}
        </button>
      </div>
    </form>
  );
}

export default EmployeeForm;


import React, { useEffect, useMemo, useState } from "react";

import EmployeeForm from "../../components/Employee/EmployeeForm";
import EmployeeTable from "../../components/Employee/EmployeeTable";
import SearchBar from "../../components/Employee/SearchBar";

import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../../services/employeeService";

import "./Employees.css";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch employees from backend
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getEmployees();

      const records = Array.isArray(response)
        ? response
        : response?.content ??
          response?.employees ??
          response?.data ??
          [];

      if (!Array.isArray(records)) {
        throw new Error("Invalid employee response from server.");
      }

      setEmployees(records);
    } catch (err) {
      setError(err.message || "Unable to load employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Search and department filtering
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch = (employee.name || "")
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesDepartment =
        !department ||
        employee.department?.toLowerCase() === department.toLowerCase();

      return matchesSearch && matchesDepartment;
    });
  }, [employees, search, department]);

  // Register or update employee
  const handleSave = async (employeeData) => {
    try {
      setSaving(true);
      setError("");
      setMessage("");

      if (selectedEmployee) {
        const id =
          selectedEmployee.id ?? selectedEmployee.employeeId;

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

      await fetchEmployees();
    } catch (err) {
      setError(err.message || "Unable to save employee.");
    } finally {
      setSaving(false);
    }
  };

  // Open edit form
  const handleEdit = (employee) => {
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

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await deleteEmployee(id);

      setMessage("Employee deleted successfully!");

      await fetchEmployees();
    } catch (err) {
      setError(err.message || "Unable to delete employee.");
    }
  };

  const handleAddNew = () => {
    setSelectedEmployee(null);
    setShowForm(true);
    setError("");
    setMessage("");
  };

  const handleCancel = () => {
    setShowForm(false);
    setSelectedEmployee(null);
    setError("");
  };

  return (
    <div className="employees-page">

      {/* Page heading */}
      <div className="page-heading">
        <div>
          <p className="page-eyebrow">WORKFORCE MANAGEMENT</p>
          <h1>Employee Management</h1>
          <p className="page-subtitle">
            Manage employee information and records in one place.
          </p>
        </div>

        {!showForm && (
          <button
            className="btn-primary add-employee-btn"
            onClick={handleAddNew}
          >
            + Add Employee
          </button>
        )}
      </div>

      {/* Notifications */}
      {error && (
        <div className="alert alert-error">
          {error}
          <button onClick={() => setError("")}>×</button>
        </div>
      )}

      {message && (
        <div className="alert alert-success">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      {/* Dashboard statistics */}
      <div className="employee-stats">

        <div className="stat-card">
<div className="stat-icon stat-blue">
  👥
</div>          <div>
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-purple">▦</div>
          <div>
            <p>Departments</p>
            <h2>
              {new Set(
                employees.map((e) => e.department).filter(Boolean)
              ).size}
            </h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-green">✓</div>
          <div>
            <p>Filtered Records</p>
            <h2>{filteredEmployees.length}</h2>
          </div>
        </div>

      </div>

      {/* Registration and edit form */}
      {showForm && (
        <section className="content-card form-card">
          <div className="section-heading">
            <div>
              <h2>
                {selectedEmployee
                  ? "Update Employee"
                  : "Register New Employee"}
              </h2>
              <p>Enter the employee details below.</p>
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
            <p>View, search and manage employee details.</p>
          </div>

          <span className="record-count">
            {filteredEmployees.length} Records
          </span>
        </div>

        <SearchBar
          search={search}
          setSearch={setSearch}
          department={department}
          setDepartment={setDepartment}
        />

        {loading ? (
          <div className="loading-state">
            Loading employee records...
          </div>
        ) : (
          <EmployeeTable
            employees={filteredEmployees}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

      </section>

    </div>
  );
}

export default EmployeeList;

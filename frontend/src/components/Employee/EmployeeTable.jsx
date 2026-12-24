
import React from "react";

function EmployeeTable({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">♙</div>
        <h3>No employees found</h3>
        <p>Add an employee or change your search filters.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="employee-table">

        <thead>
          <tr>
            <th>Employee</th>
            <th>Contact</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Joining Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => {
            const id = employee.id ?? employee.employeeId;

            return (
              <tr key={id}>
                <td>
                  <div className="employee-name-cell">
                    <div className="employee-avatar">
                      {employee.name?.charAt(0)?.toUpperCase() || "E"}
                    </div>

                    <div>
                      <strong>{employee.name}</strong>
                      <small>{employee.email}</small>
                    </div>
                  </div>
                </td>

                <td>{employee.phone}</td>

                <td>
                  <span className="department-badge">
                    {employee.department}
                  </span>
                </td>

                <td>{employee.designation}</td>

                <td>
                  {employee.joiningDate
                    ? new Date(
                        `${employee.joiningDate.slice(0, 10)}T00:00:00`
                      ).toLocaleDateString("en-IN")
                    : "-"}
                </td>

                <td>
                  <div className="table-actions">
                    <button
                      type="button"
                      className="edit-btn"
                      onClick={() => onEdit(employee)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => onDelete(id)}
                    >
                      Delete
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

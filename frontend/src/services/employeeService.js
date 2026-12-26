
import { apiRequest } from "./api";

const BASE_PATH = "/employees";

// Get all employees
export const getEmployees = () => {
    return apiRequest(BASE_PATH);
};

// Register new employee
export const createEmployee = (employee) => {
    return apiRequest(BASE_PATH, {
        method: "POST",
        body: JSON.stringify(employee),
    });
};

// Update employee
export const updateEmployee = (id, employee) => {
    return apiRequest(`${BASE_PATH}/${id}`, {
        method: "PUT",
        body: JSON.stringify(employee),
    });
};

// Update employee status (Active / On Leave)
export const updateEmployeeStatus = (id, status) => {
    return apiRequest(`${BASE_PATH}/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
    });
};

// Update employee work mode (Remote / On-site / Hybrid)
export const updateEmployeeWorkMode = (id, workMode) => {
    return apiRequest(`${BASE_PATH}/${id}/work-mode`, {
        method: "PATCH",
        body: JSON.stringify({ workMode }),
    });
};

// Delete employee
export const deleteEmployee = (id) => {
    return apiRequest(`${BASE_PATH}/${id}`, {
        method: "DELETE",
    });
};

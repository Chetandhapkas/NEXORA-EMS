
import { apiRequest } from "./api";

const BASE_PATH = "/departments";

// Get all departments
export const getDepartments = () => {
    return apiRequest(BASE_PATH);
};

// Add department
export const addDepartment = (departmentData) => {
    return apiRequest(BASE_PATH, {
        method: "POST",
        body: JSON.stringify(departmentData),
    });
};

// Update department
export const updateDepartment = (id, departmentData) => {
    return apiRequest(`${BASE_PATH}/${id}`, {
        method: "PUT",
        body: JSON.stringify(departmentData),
    });
};

// Delete department
export const deleteDepartment = (id) => {
    return apiRequest(`${BASE_PATH}/${id}`, {
        method: "DELETE",
    });
};

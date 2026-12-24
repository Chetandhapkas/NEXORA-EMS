
package com.backend.employee_management.department;

public class DepartmentResponseDTO {

    private String departmentId;
    private String departmentName;
    private String description;

    public DepartmentResponseDTO() {
    }

    public DepartmentResponseDTO(
            String departmentId,
            String departmentName,
            String description) {

        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.description = description;
    }

    public String getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(String departmentId) {
        this.departmentId = departmentId;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}

package com.backend.employee_management.department;

public class DepartmentResponseDTO {

    private Long departmentId;
    private String departmentName;
    private String description;

    // Default Constructor
    public DepartmentResponseDTO() {
    }

    // Parameterized Constructor
    public DepartmentResponseDTO(
            Long departmentId,
            String departmentName,
            String description) {

        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.description = description;
        
    }

    // Getters and Setters
    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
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
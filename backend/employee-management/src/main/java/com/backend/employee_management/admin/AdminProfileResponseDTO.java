package com.backend.employee_management.admin;

public class AdminProfileResponseDTO {

    private Long adminId;
    private String username;
    private String email;
    private String message;

    public AdminProfileResponseDTO(Long adminId, String username,
                                   String email, String message) {
        this.adminId = adminId;
        this.username = username;
        this.email = email;
        this.message = message;
    }

    public Long getAdminId() {
        return adminId;
    }

    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public String getMessage() {
        return message;
    }
}
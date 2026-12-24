package com.backend.employee_management.admin;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:3000"
})
public class AdminSettingsController {

    private final AdminSettingsService adminSettingsService;

    public AdminSettingsController(
            AdminSettingsService adminSettingsService) {

        this.adminSettingsService = adminSettingsService;
    }

    // Get Admin Profile
    @GetMapping("/profile/{adminId}")
    public AdminProfileResponseDTO getProfile(
            @PathVariable Long adminId) {

        return adminSettingsService.getProfile(adminId);
    }

    // Update Admin Profile
    @PutMapping("/profile/{adminId}")
    public AdminProfileResponseDTO updateProfile(
            @PathVariable Long adminId,
            @Valid @RequestBody UpdateAdminProfileDTO dto) {

        return adminSettingsService.updateProfile(adminId, dto);
    }

    // Change Admin Password
    @PutMapping("/change-password/{adminId}")
    public ResponseEntity<String> changePassword(
            @PathVariable Long adminId,
            @Valid @RequestBody ChangePasswordDTO dto) {

        adminSettingsService.changePassword(adminId, dto);

        return ResponseEntity.ok(
                "Password updated successfully."
        );
    }
}
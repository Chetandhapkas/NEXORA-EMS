package com.backend.employee_management.admin;

import com.backend.employee_management.login.Admin;
import com.backend.employee_management.login.AdminRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Service
public class AdminSettingsService {

    private final AdminRepository adminRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public AdminSettingsService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    // Get Admin Profile
    public AdminProfileResponseDTO getProfile(Long adminId) {

        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Admin not found"));

        return new AdminProfileResponseDTO(
                admin.getAdminId(),
                admin.getUsername(),
                admin.getEmail(),
                "Profile fetched successfully"
        );
    }

    // Update Admin Profile
    public AdminProfileResponseDTO updateProfile(
            Long adminId,
            UpdateAdminProfileDTO dto) {

        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Admin not found"));

        String username = dto.getUsername().trim();
        String email = dto.getEmail().trim().toLowerCase();

        if (adminRepository.existsByEmailIgnoreCaseAndAdminIdNot(
                email, adminId)) {

            throw new IllegalArgumentException("Email already exists");
        }

        admin.setUsername(username);
        admin.setEmail(email);

        adminRepository.save(admin);

        return new AdminProfileResponseDTO(
                admin.getAdminId(),
                admin.getUsername(),
                admin.getEmail(),
                "Profile updated successfully"
        );
    }

    // Change Admin Password
    public void changePassword(
            Long adminId,
            ChangePasswordDTO dto) {

        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Admin not found"));

        if (!passwordEncoder.matches(
                dto.getCurrentPassword(),
                admin.getPassword())) {

            throw new IllegalArgumentException(
                    "Current password is incorrect");
        }

        if (passwordEncoder.matches(
                dto.getNewPassword(),
                admin.getPassword())) {

            throw new IllegalArgumentException(
                    "New password must be different from current password");
        }

        admin.setPassword(
                passwordEncoder.encode(dto.getNewPassword()));

        adminRepository.save(admin);
    }
}
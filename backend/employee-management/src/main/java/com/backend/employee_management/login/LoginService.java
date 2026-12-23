package com.backend.employee_management.login;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Service
public class LoginService {

    private final AdminRepository adminRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public LoginService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    // Admin Registration
    public LoginResponseDTO register(AdminRegisterDTO dto) {

        if (adminRepository.existsByEmailIgnoreCase(dto.getEmail())) {
            throw new IllegalArgumentException(
                    "Email already registered."
            );
        }

        Admin admin = new Admin();

        admin.setUsername(dto.getUsername().trim());
        admin.setEmail(dto.getEmail().trim().toLowerCase());

        // Encrypt password before saving
        admin.setPassword(
                passwordEncoder.encode(dto.getPassword())
        );

        Admin savedAdmin = adminRepository.save(admin);

        return new LoginResponseDTO(
                savedAdmin.getAdminId(),
                savedAdmin.getUsername(),
                savedAdmin.getEmail(),
                "Registration successful."
        );
    }

    // Admin Login
    public LoginResponseDTO login(LoginRequestDTO dto) {

        Admin admin = adminRepository
                .findByEmailIgnoreCase(dto.getEmail().trim())
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Invalid email or password."
                        )
                );

        if (!passwordEncoder.matches(
                dto.getPassword(),
                admin.getPassword())) {

            throw new IllegalArgumentException(
                    "Invalid email or password."
            );
        }

        return new LoginResponseDTO(
                admin.getAdminId(),
                admin.getUsername(),
                admin.getEmail(),
                "Login successful."
        );
    }
}
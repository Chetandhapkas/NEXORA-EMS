package com.backend.employee_management.login;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AdminRepository
        extends JpaRepository<Admin, Long> {

    // Find admin by email
    Optional<Admin> findByEmailIgnoreCase(String email);

    // Check whether email already exists
    boolean existsByEmailIgnoreCase(String email);

    // Check whether email belongs to another admin
    boolean existsByEmailIgnoreCaseAndAdminIdNot(
            String email, Long adminId);
}

package com.backend.employee_management.audit;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AuditLogRepository
        extends JpaRepository<AuditLog, Long> {

    // Get all audit logs, latest first
    List<AuditLog> findAllByOrderByCreatedAtDesc();

    // Get logs by entity name
    List<AuditLog> findByEntityNameIgnoreCaseOrderByCreatedAtDesc(
            String entityName);
}

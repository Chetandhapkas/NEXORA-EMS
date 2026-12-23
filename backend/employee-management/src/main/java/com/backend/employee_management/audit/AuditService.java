
package com.backend.employee_management.audit;

import com.backend.employee_management.exception.ResourceNotFoundException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AuditService {

    private final AuditLogRepository auditLogRepository;

    // Constructor Injection
    public AuditService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    // Save Audit Log
    @Transactional
    public AuditLog saveAuditLog(
            String action,
            String entityName,
            String entityId,
            String description) {

        AuditLog auditLog = new AuditLog();

        auditLog.setAction(action);
        auditLog.setEntityName(entityName);
        auditLog.setEntityId(entityId);
        auditLog.setDescription(description);

        return auditLogRepository.save(auditLog);
    }

    // Get All Audit Logs
    @Transactional(readOnly = true)
    public List<AuditLog> getAllAuditLogs() {

        return auditLogRepository
                .findAllByOrderByCreatedAtDesc();
    }

    // Get Audit Log By ID
    @Transactional(readOnly = true)
    public AuditLog getAuditLogById(Long id) {

        return auditLogRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Audit log not found with ID: " + id
                        )
                );
    }

    // Get Audit Logs By Entity Name
    @Transactional(readOnly = true)
    public List<AuditLog> getAuditLogsByEntity(
            String entityName) {

        return auditLogRepository
                .findByEntityNameIgnoreCaseOrderByCreatedAtDesc(
                        entityName.trim());
    }
}

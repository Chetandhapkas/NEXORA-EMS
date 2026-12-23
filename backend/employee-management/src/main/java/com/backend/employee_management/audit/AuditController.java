
package com.backend.employee_management.audit;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audit")
@CrossOrigin(origins = "http://localhost:5173")
public class AuditController {

    private final AuditService auditService;

    // Constructor Injection
    public AuditController(AuditService auditService) {
        this.auditService = auditService;
    }

    // Get All Audit Logs
    @GetMapping
    public ResponseEntity<List<AuditLog>> getAllAuditLogs() {

        return ResponseEntity.ok(
                auditService.getAllAuditLogs());
    }

    // Get Audit Log By ID
    @GetMapping("/{id}")
    public ResponseEntity<AuditLog> getAuditLogById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                auditService.getAuditLogById(id));
    }

    // Get Audit Logs By Entity Name
    @GetMapping("/entity/{entityName}")
    public ResponseEntity<List<AuditLog>> getAuditLogsByEntity(
            @PathVariable String entityName) {

        return ResponseEntity.ok(
                auditService.getAuditLogsByEntity(entityName));
    }
}

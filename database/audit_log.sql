-- Create audit log table
CREATE TABLE IF NOT EXISTS audit_log (
    log_id BIGSERIAL PRIMARY KEY,
    admin_id BIGINT REFERENCES admin(admin_id),
    action VARCHAR(50) NOT NULL,
    entity VARCHAR(50) NOT NULL,
    entity_id BIGINT,
    action_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    details TEXT
);

-- Delete audit records older than 45 days
DELETE FROM audit_log
WHERE action_time < CURRENT_TIMESTAMP - INTERVAL '45 days';
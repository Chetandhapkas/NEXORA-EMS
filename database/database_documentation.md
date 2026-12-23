
# Employee Management System (EMS)
## Database Documentation

### 1. Database Overview
- Database Name: ems_db
- DBMS: PostgreSQL
- Cloud Database: Neon
- Schema: public

### 2. Database Tables

**ADMIN**
- admin_id – BIGSERIAL, Primary Key
- username – VARCHAR(100), NOT NULL, UNIQUE
- email – VARCHAR(150), NOT NULL, UNIQUE
- password – VARCHAR(255), NOT NULL

**DEPARTMENT**
- department_id – BIGSERIAL, Primary Key
- department_name – VARCHAR(100), NOT NULL, UNIQUE
- description – VARCHAR(255)

**EMPLOYEES**
- employee_id – BIGSERIAL, Primary Key
- full_name – VARCHAR(150), NOT NULL
- email – VARCHAR(150), NOT NULL, UNIQUE
- contact_number – VARCHAR(15), NOT NULL
- department – VARCHAR(100), NOT NULL
- designation – VARCHAR(100), NOT NULL
- joining_date – DATE, NOT NULL
- salary – NUMERIC(12,2), NOT NULL
- department_id – BIGINT, NOT NULL, Foreign Key

**AUDIT_LOG**
- log_id – BIGSERIAL, Primary Key
- admin_id – BIGINT, Foreign Key referencing admin(admin_id)
- action – VARCHAR(50), NOT NULL
- entity – VARCHAR(50), NOT NULL
- entity_id – BIGINT
- action_time – TIMESTAMP, default CURRENT_TIMESTAMP
- details – TEXT

### 3. Relationships
- One Admin can have multiple Audit Log records.
- One Department can have multiple Employees.
- Each Employee belongs to one Department through department_id.
- The employees.department column also currently stores the department name as text.

### 4. Audit Log Retention
Audit log records should be retained for 45 days.
Records older than 45 days are intended to be deleted through a scheduled cleanup process.
Automatic scheduling is not yet implemented.

### 5. Database Operations
- INSERT – Add records.
- SELECT – Retrieve records.
- UPDATE – Modify records.
- DELETE – Remove records.

### 6. Database Connectivity
The application uses Spring Boot with Spring Data JPA and Hibernate to connect to PostgreSQL Neon.

### 7. Database Platform
Neon PostgreSQL is used as the cloud-hosted database.

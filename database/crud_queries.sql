
-- =====================================
-- NEXORA EMS - CRUD QUERIES
-- =====================================

-- 1. INSERT EMPLOYEE
INSERT INTO employees
(full_name, email, contact_number, department,
 designation, joining_date, salary, department_id)
VALUES
('Neha Kulkarni', 'neha@example.com', '9876543215',
 'IT', 'Java Developer', '2025-06-01', 38000.00, 2);


-- 2. VIEW ALL EMPLOYEES
SELECT * FROM employees;


-- 3. VIEW EMPLOYEE BY ID
SELECT * FROM employees
WHERE employee_id = 1;


-- 4. SEARCH EMPLOYEE BY NAME
SELECT * FROM employees
WHERE full_name ILIKE '%Rahul%';


-- 5. SEARCH EMPLOYEE BY ID
SELECT * FROM employees
WHERE employee_id = 2;


-- 6. SEARCH EMPLOYEE BY DEPARTMENT
SELECT * FROM employees
WHERE department_id = 2;


-- 7. VIEW EMPLOYEES WITH DEPARTMENT NAMES
SELECT
    e.employee_id,
    e.full_name,
    e.email,
    d.department_name,
    e.designation,
    e.joining_date,
    e.salary
FROM employees e
JOIN department d
ON e.department_id = d.department_id;


-- 8. UPDATE EMPLOYEE
UPDATE employees
SET department_id = 2,
    department = 'IT',
    designation = 'Senior Developer',
    salary = 45000.00
WHERE employee_id = 1;


-- 9. DELETE EMPLOYEE
DELETE FROM employees
WHERE employee_id = 5;


package com.backend.employee_management.employee;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, String> {

    // Check duplicate email
    boolean existsByEmailIgnoreCase(String email);

    // Check duplicate email while updating
    boolean existsByEmailIgnoreCaseAndEmployeeIdNot(
            String email, String employeeId);

    // Search employee by name
    List<Employee> findByNameContainingIgnoreCase(String name);

    // Filter employees by department ID
    List<Employee> findByDepartment_DepartmentId(String departmentId);

    // Search by name and department
    List<Employee> findByNameContainingIgnoreCaseAndDepartment_DepartmentId(
            String name, String departmentId);
}

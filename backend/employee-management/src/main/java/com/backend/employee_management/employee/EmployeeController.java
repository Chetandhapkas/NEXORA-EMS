
package com.backend.employee_management.employee;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:5173")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Add Employee
    @PostMapping
    public ResponseEntity<EmployeeResponseDTO> addEmployee(
            @Valid @RequestBody EmployeeRequestDTO dto) {

        EmployeeResponseDTO response =
                employeeService.addEmployee(dto);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Get All Employees
    @GetMapping
    public ResponseEntity<List<EmployeeResponseDTO>> getAllEmployees(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String departmentId) {

        List<EmployeeResponseDTO> employees;

        if (name != null && !name.trim().isEmpty()
                && departmentId != null) {

            employees = employeeService.searchAndFilter(
                    name, departmentId);

        } else if (name != null && !name.trim().isEmpty()) {

            employees = employeeService.searchEmployees(name);

        } else if (departmentId != null) {

            employees = employeeService.filterByDepartment(
                    departmentId);

        } else {

            employees = employeeService.getAllEmployees();
        }

        return ResponseEntity.ok(employees);
    }

    // Get Employee By ID
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeResponseDTO> getEmployeeById(
            @PathVariable String id) {

        return ResponseEntity.ok(
                employeeService.getEmployeeById(id));
    }

    // Update Employee
    @PutMapping("/{id}")
    public ResponseEntity<EmployeeResponseDTO> updateEmployee(
            @PathVariable String id,
            @Valid @RequestBody EmployeeRequestDTO dto) {

        EmployeeResponseDTO response =
                employeeService.updateEmployee(id, dto);

        return ResponseEntity.ok(response);
    }

    // Update Employee Status
    @PatchMapping("/{id}/status")
    public ResponseEntity<EmployeeResponseDTO> updateEmployeeStatus(
            @PathVariable String id,
            @RequestBody Map<String, String> request) {

        String status = request.get("status");

        EmployeeResponseDTO response =
                employeeService.updateEmployeeStatus(id, status);

        return ResponseEntity.ok(response);
    }

    // Update Employee Work Mode
    @PatchMapping("/{id}/work-mode")
    public ResponseEntity<EmployeeResponseDTO> updateEmployeeWorkMode(
            @PathVariable String id,
            @RequestBody Map<String, String> request) {

        String workMode = request.get("workMode");

        EmployeeResponseDTO response =
                employeeService.updateEmployeeWorkMode(id, workMode);

        return ResponseEntity.ok(response);
    }

    // Delete Employee
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEmployee(
            @PathVariable String id) {

        employeeService.deleteEmployee(id);

        return ResponseEntity.ok(
                "Employee deleted successfully");
    }
}

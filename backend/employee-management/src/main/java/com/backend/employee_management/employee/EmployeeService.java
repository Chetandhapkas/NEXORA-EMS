
package com.backend.employee_management.employee;

import com.backend.employee_management.department.Department;
import com.backend.employee_management.department.DepartmentRepository;
import com.backend.employee_management.exception.ResourceNotFoundException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    // Constructor Injection
    public EmployeeService(
            EmployeeRepository employeeRepository,
            DepartmentRepository departmentRepository) {

        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    // Generate Employee ID
    private String generateEmployeeId() {

        int maxId = employeeRepository.findAll()
                .stream()
                .map(Employee::getEmployeeId)
                .filter(id -> id != null && id.matches("EMP\\d+"))
                .mapToInt(id -> Integer.parseInt(id.substring(3)))
                .max()
                .orElse(100);

        return "EMP" + (maxId + 1);
    }

    // Validate Work Mode
    private String validateWorkMode(String workMode) {

        if (workMode == null || workMode.trim().isEmpty()) {
            throw new IllegalArgumentException("Work mode is required");
        }

        String updatedWorkMode = workMode.trim().toUpperCase();

        if (!updatedWorkMode.equals("REMOTE")
                && !updatedWorkMode.equals("ON_SITE")
                && !updatedWorkMode.equals("HYBRID")) {

            throw new IllegalArgumentException(
                    "Invalid work mode. Allowed values are REMOTE, ON_SITE and HYBRID");
        }

        return updatedWorkMode;
    }

    // Add Employee
    public EmployeeResponseDTO addEmployee(EmployeeRequestDTO dto) {

        String email = dto.getEmail().trim();

        if (employeeRepository.existsByEmailIgnoreCase(email)) {
            throw new IllegalArgumentException(
                    "Employee email already exists");
        }

        Department department = departmentRepository.findById(
                dto.getDepartmentId()
        ).orElseThrow(() ->
                new ResourceNotFoundException(
                        "Department not found with ID: "
                                + dto.getDepartmentId()
                )
        );

        Employee employee = new Employee();

        employee.setEmployeeId(generateEmployeeId());
        employee.setName(dto.getName().trim());
        employee.setEmail(email);
        employee.setPhone(dto.getPhone());
        employee.setDesignation(dto.getDesignation().trim());
        employee.setJoiningDate(dto.getJoiningDate());
        employee.setDepartment(department);

        // Default Employee Status
        employee.setStatus("ACTIVE");

        // Save Employee Work Mode
        employee.setWorkMode(validateWorkMode(dto.getWorkMode()));

        Employee savedEmployee = employeeRepository.save(employee);

        return convertToDTO(savedEmployee);
    }

    // Get All Employees
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> getAllEmployees() {

        return employeeRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Get Employee By ID
    @Transactional(readOnly = true)
    public EmployeeResponseDTO getEmployeeById(String id) {

        Employee employee = findEmployee(id);

        return convertToDTO(employee);
    }

    // Update Employee
    public EmployeeResponseDTO updateEmployee(
            String id, EmployeeRequestDTO dto) {

        Employee employee = findEmployee(id);

        String email = dto.getEmail().trim();

        if (employeeRepository.existsByEmailIgnoreCaseAndEmployeeIdNot(
                email, id)) {

            throw new IllegalArgumentException(
                    "Email is already used by another employee");
        }

        Department department = departmentRepository.findById(
                dto.getDepartmentId()
        ).orElseThrow(() ->
                new ResourceNotFoundException(
                        "Department not found with ID: "
                                + dto.getDepartmentId()
                )
        );

        employee.setName(dto.getName().trim());
        employee.setEmail(email);
        employee.setPhone(dto.getPhone());
        employee.setDesignation(dto.getDesignation().trim());
        employee.setJoiningDate(dto.getJoiningDate());
        employee.setDepartment(department);

        // Update Work Mode
        employee.setWorkMode(validateWorkMode(dto.getWorkMode()));

        // Existing status is preserved during employee update.

        Employee updatedEmployee = employeeRepository.save(employee);

        return convertToDTO(updatedEmployee);
    }

    // Update Employee Status
    public EmployeeResponseDTO updateEmployeeStatus(
            String id, String status) {

        if (status == null || status.trim().isEmpty()) {
            throw new IllegalArgumentException(
                    "Employee status is required");
        }

        String updatedStatus = status.trim().toUpperCase();

        if (!updatedStatus.equals("ACTIVE")
                && !updatedStatus.equals("ON_LEAVE")) {

            throw new IllegalArgumentException(
                    "Invalid status. Allowed values are ACTIVE and ON_LEAVE");
        }

        Employee employee = findEmployee(id);

        employee.setStatus(updatedStatus);

        Employee updatedEmployee = employeeRepository.save(employee);

        return convertToDTO(updatedEmployee);
    }

    // Update Employee Work Mode
    public EmployeeResponseDTO updateEmployeeWorkMode(
            String id, String workMode) {

        Employee employee = findEmployee(id);

        employee.setWorkMode(validateWorkMode(workMode));

        Employee updatedEmployee = employeeRepository.save(employee);

        return convertToDTO(updatedEmployee);
    }

    // Delete Employee
    public void deleteEmployee(String id) {

        Employee employee = findEmployee(id);

        employeeRepository.delete(employee);
    }

    // Search Employee By Name
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> searchEmployees(String name) {

        return employeeRepository
                .findByNameContainingIgnoreCase(name.trim())
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Filter Employees By Department
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> filterByDepartment(
            String departmentId) {

        if (!departmentRepository.existsById(departmentId)) {
            throw new ResourceNotFoundException(
                    "Department not found with ID: " + departmentId);
        }

        return employeeRepository
                .findByDepartment_DepartmentId(departmentId)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Search By Name And Department
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> searchAndFilter(
            String name, String departmentId) {

        if (!departmentRepository.existsById(departmentId)) {
            throw new ResourceNotFoundException(
                    "Department not found with ID: " + departmentId);
        }

        return employeeRepository
                .findByNameContainingIgnoreCaseAndDepartment_DepartmentId(
                        name.trim(), departmentId)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Find Employee
    private Employee findEmployee(String id) {

        return employeeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Employee not found with ID: " + id
                        )
                );
    }

    // Convert Entity To Response DTO
    private EmployeeResponseDTO convertToDTO(Employee employee) {

        EmployeeResponseDTO dto = new EmployeeResponseDTO();

        dto.setEmployeeId(employee.getEmployeeId());
        dto.setName(employee.getName());
        dto.setEmail(employee.getEmail());
        dto.setPhone(employee.getPhone());
        dto.setDesignation(employee.getDesignation());
        dto.setJoiningDate(employee.getJoiningDate());

        dto.setDepartmentId(
                employee.getDepartment().getDepartmentId());

        dto.setDepartmentName(
                employee.getDepartment().getDepartmentName());

        // Include Employee Status
        dto.setStatus(employee.getStatus());

        // Include Employee Work Mode
        dto.setWorkMode(employee.getWorkMode());

        return dto;
    }
}

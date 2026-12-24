
package com.backend.employee_management.department;

import com.backend.employee_management.exception.ResourceNotFoundException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    // Generate Department ID
    private String generateDepartmentId() {

        int maxId = departmentRepository.findAll()
                .stream()
                .map(Department::getDepartmentId)
                .filter(id -> id != null && id.matches("DEPT\\d+"))
                .mapToInt(id -> Integer.parseInt(id.substring(4)))
                .max()
                .orElse(0);

        return "DEPT" + (maxId + 1);
    }

    // Add Department
    public DepartmentResponseDTO addDepartment(DepartmentDTO dto) {

        String name = dto.getDepartmentName().trim();

        if (departmentRepository.existsByDepartmentNameIgnoreCase(name)) {
            throw new IllegalArgumentException(
                    "Department already exists"
            );
        }

        Department department = new Department();

        department.setDepartmentId(generateDepartmentId());
        department.setDepartmentName(name);
        department.setDescription(dto.getDescription());

        Department savedDepartment = departmentRepository.save(department);

        return convertToDTO(savedDepartment);
    }

    // Get All Departments
    @Transactional(readOnly = true)
    public List<DepartmentResponseDTO> getAllDepartments() {

        List<Department> departments = departmentRepository.findAll();

        return departments.stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Get Department By ID
    @Transactional(readOnly = true)
    public DepartmentResponseDTO getDepartmentById(String id) {

        Department department = findDepartment(id);

        return convertToDTO(department);
    }

    // Update Department
    public DepartmentResponseDTO updateDepartment(
            String id, DepartmentDTO dto) {

        Department department = findDepartment(id);

        String name = dto.getDepartmentName().trim();

        departmentRepository.findByDepartmentNameIgnoreCase(name)
                .ifPresent(existing -> {
                    if (!existing.getDepartmentId().equals(id)) {
                        throw new IllegalArgumentException(
                                "Department name already exists"
                        );
                    }
                });

        department.setDepartmentName(name);
        department.setDescription(dto.getDescription());

        Department updatedDepartment =
                departmentRepository.save(department);

        return convertToDTO(updatedDepartment);
    }

    // Delete Department
    public void deleteDepartment(String id) {

        Department department = findDepartment(id);

        departmentRepository.delete(department);
        departmentRepository.flush();
    }

    // Find Department
    private Department findDepartment(String id) {

        return departmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Department not found with ID: " + id
                        )
                );
    }

    // Convert Entity To Response DTO
    private DepartmentResponseDTO convertToDTO(Department department) {

        DepartmentResponseDTO response = new DepartmentResponseDTO();

        response.setDepartmentId(department.getDepartmentId());
        response.setDepartmentName(department.getDepartmentName());
        response.setDescription(department.getDescription());

        return response;
    }
}

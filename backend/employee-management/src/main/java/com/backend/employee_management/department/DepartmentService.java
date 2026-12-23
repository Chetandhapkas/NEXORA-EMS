
package com.backend.employee_management.department;

import com.backend.employee_management.exception.ResourceNotFoundException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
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

        department.setDepartmentName(name);
        department.setDescription(dto.getDescription());

        Department savedDepartment = departmentRepository.save(department);

        return convertToDTO(savedDepartment);
    }

    // Get All Departments
    public List<DepartmentResponseDTO> getAllDepartments() {

        List<Department> departments = departmentRepository.findAll();

        return departments.stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Get Department By ID
    public DepartmentResponseDTO getDepartmentById(Long id) {

        Department department = findDepartment(id);

        return convertToDTO(department);
    }

    // Update Department
    public DepartmentResponseDTO updateDepartment(
            Long id, DepartmentDTO dto) {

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
    @Transactional
    public void deleteDepartment(Long id) {

        Department department = findDepartment(id);

        departmentRepository.delete(department);
        departmentRepository.flush();
    }

    // Find Department
    private Department findDepartment(Long id) {

        return departmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Department not found with ID: " + id ) );
    }

    // Convert Entity to Response DTO
    private DepartmentResponseDTO convertToDTO(Department department) {

        DepartmentResponseDTO response = new DepartmentResponseDTO();

        response.setDepartmentId(department.getDepartmentId());
        response.setDepartmentName(department.getDepartmentName());
        response.setDescription(department.getDescription());

        return response;
    }
}


package com.backend.employee_management.department;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:3000"
})
public class DepartmentController {

    private final DepartmentService departmentService;

    public DepartmentController(
            DepartmentService departmentService) {

        this.departmentService = departmentService;
    }

    // Add Department
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public DepartmentResponseDTO addDepartment(
            @Valid @RequestBody DepartmentDTO dto) {

        return departmentService.addDepartment(dto);
    }

    // Get All Departments
    @GetMapping
    public List<DepartmentResponseDTO> getAllDepartments() {

        return departmentService.getAllDepartments();
    }

    // Get Department By ID
    @GetMapping("/{id}")
    public DepartmentResponseDTO getDepartmentById(
            @PathVariable String id) {

        return departmentService.getDepartmentById(id);
    }

    // Update Department
    @PutMapping("/{id}")
    public DepartmentResponseDTO updateDepartment(
            @PathVariable String id,
            @Valid @RequestBody DepartmentDTO dto) {

        return departmentService.updateDepartment(id, dto);
    }

    // Delete Department
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteDepartment(@PathVariable String id) {

        departmentService.deleteDepartment(id);
    }
}

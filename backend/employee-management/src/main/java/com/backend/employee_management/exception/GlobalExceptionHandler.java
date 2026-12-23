
package com.backend.employee_management.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // Resource Not Found Exception - 404
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, String>> handleResourceNotFound(
            ResourceNotFoundException exception) {

        Map<String, String> response = new HashMap<>();

        response.put("message", exception.getMessage());

        return new ResponseEntity<>(
                response, HttpStatus.NOT_FOUND);
    }

    // Invalid Argument Exception - 401
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, String>> handleIllegalArgument(
            IllegalArgumentException exception) {

        Map<String, String> response = new HashMap<>();

        response.put("message", exception.getMessage());

        return new ResponseEntity<>(
                response, HttpStatus.UNAUTHORIZED);
    }

    // Validation Exception - 400
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationErrors(
            MethodArgumentNotValidException exception) {

        Map<String, String> response = new HashMap<>();

        StringBuilder errors = new StringBuilder();

        exception.getBindingResult()
                .getFieldErrors()
                .forEach(error -> {

                    if (errors.length() > 0) {
                        errors.append(", ");
                    }

                    errors.append(error.getField())
                            .append(": ")
                            .append(error.getDefaultMessage());
                });

        response.put("message", errors.toString());

        return new ResponseEntity<>(
                response, HttpStatus.BAD_REQUEST);
    }

    // Invalid JSON Request - 400
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, String>> handleInvalidJson(
            HttpMessageNotReadableException exception) {

        Map<String, String> response = new HashMap<>();

        response.put("message", "Invalid request body or JSON format");

        return new ResponseEntity<>(
                response, HttpStatus.BAD_REQUEST);
    }

    // Database Constraint Exception - 409
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, String>> handleDatabaseError(
            DataIntegrityViolationException exception) {

        Map<String, String> response = new HashMap<>();

        response.put(
                "message",
                "Database constraint violation. Check duplicate values or related records."
        );

        return new ResponseEntity<>(
                response, HttpStatus.CONFLICT);
    }

    // General Exception - 500
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, String>> handleGeneralException(
            Exception exception) {

        Map<String, String> response = new HashMap<>();

        response.put("message", "Internal server error");

        return new ResponseEntity<>(
                response, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}

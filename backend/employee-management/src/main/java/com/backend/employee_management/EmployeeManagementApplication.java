package com.backend.employee_management;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class EmployeeManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmployeeManagementApplication.class, args);
    }

    @Bean
    public CommandLineRunner connectionMessage() {
        return args -> {
            System.out.println("======================================");
            System.out.println("Backend Started Successfully!");
            System.out.println("Employee Management System is Running");
            System.out.println("Backend Connection Successful!");
            System.out.println("======================================");
        };
    }
}
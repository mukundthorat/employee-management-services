package com.example.ems.service;

import com.example.ems.model.Employee;

import java.util.List;

public interface EmployeeService {

    //Add Employee
    Employee addEmployee(Employee employee);

    //View All Employees
    List<Employee> getAllEmployees();

    //View Employee by ID
    Employee getEmployeeById(Long id);

    //Update Employee
    Employee updateEmployee(Long id,Employee employee);

    //Delete Employee
    void deleteEmployee(Long id);




}

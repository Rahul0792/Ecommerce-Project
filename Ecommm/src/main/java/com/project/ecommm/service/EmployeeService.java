package com.project.ecommm.service;

import com.project.ecommm.Repository.EmployeeRepository;
import com.project.ecommm.entity.Employee;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

        public Employee postEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }
    public void deleteEmployee(long id){
            if(!employeeRepository.existsById(id)){
                throw new EntityNotFoundException("Employee with id " +id + "Not Found ");
            }
            employeeRepository.deleteById(id);
    }
    public Employee getEmployeeById(long id){
            return employeeRepository.findById(id).orElse(null);
    }
}



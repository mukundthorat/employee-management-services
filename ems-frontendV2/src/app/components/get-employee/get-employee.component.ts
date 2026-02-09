import { Component, inject, OnInit } from '@angular/core';
import { Employee } from '../../models/employee';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { NgIf } from '@angular/common';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-get-employee',
  standalone: true,
  imports: [NgIf, FormsModule],
  templateUrl: './get-employee.component.html',
  styleUrl: './get-employee.component.css'
})
export class GetEmployeeComponent implements OnInit {
  employee?: Employee;
  error = '';
  employeeId?: number;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private employeeService = inject(EmployeeService);

  ngOnInit(): void {
    
    this.route.paramMap.subscribe(params =>{
      const id=Number(params.get('id'));

      if(id){
        this.fetchEmployee(id);
      }else{
        this.employee=undefined;
      }
    });

    
  }

  searchEmployee(): void {
    if (!this.employeeId) {
      this.error = 'Please enter an employee ID';
      return;
    }

    // Navigate → triggers route change
    this.router.navigate(['/employees', this.employeeId]);
  }

  private fetchEmployee(id: number): void {
    this.error = '';
    this.employee = undefined;

    this.employeeService.getEmployeeById(id).subscribe({
      next: (data) => this.employee = data,
      error: () => this.error = 'Employee not found'
    });
  }
}

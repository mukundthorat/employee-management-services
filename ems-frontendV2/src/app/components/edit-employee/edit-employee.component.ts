import { Component, inject, OnInit } from '@angular/core';
import { Employee } from '../../models/employee';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { NgIf } from "@angular/common";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [NgIf,FormsModule],
  templateUrl: './edit-employee.component.html',
  styleUrl: './edit-employee.component.css'
})
export class EditEmployeeComponent implements OnInit {
  
  employee?: Employee;
  error = '';
  loading = true;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private employeeService = inject(EmployeeService);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));

      if (id) {
        this.loadEmployee(id);
      }
    });
    
  }

  private loadEmployee(id:number):void{
    this.loading=true;
    this.employeeService.getEmployeeById(id).subscribe({
      next: (data) => {
        this.employee = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Employee not found';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (!this.employee) return;

    const { id, ...payload } = this.employee;

    this.employeeService.updateEmployee(id, payload).subscribe({
      next: () => {
        alert('Employee updated successfully');
        this.router.navigate(['/employees']);
      },
      error: () => {
        this.error = 'Update failed';
      }
    });
  }

}

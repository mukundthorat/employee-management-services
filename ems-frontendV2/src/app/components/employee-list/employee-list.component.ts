import { Component, inject, OnInit } from '@angular/core';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';
import { NgIf, NgForOf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [NgIf, NgForOf],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit{

  employees :Employee[]=[];
  loading=true;
  error='';

  private employeeService=inject(EmployeeService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees():void{
    this.employeeService.getAllEmployees().subscribe({
      next:(data) =>{
        this.employees=data;
        this.loading=false;
      },
      error: ()=>{
        this.error='Failed to load employees';
        this.loading=false;
      }
    });
  }
  editEmployee(id: number): void {
    this.router.navigate(['/employees/edit', id]);
  }

}

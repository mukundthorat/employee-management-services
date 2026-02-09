import { Component, inject } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.css'
})
export class AddEmployeeComponent {

  private employeeService=inject(EmployeeService);
  private router=inject(Router);

  employee= {
    name:'',
    email:'',
    department:'',
    salary:0
  };

  onSubmit():void{
    this.employeeService.addEmployee(this.employee).subscribe(
      {
        next:() =>{
          alert('Employee added successfully');
          this.router.navigate(['/employees']);
        },
        error:() =>{
          alert('Failed to add employee')
        }
      }
    );
  }

}

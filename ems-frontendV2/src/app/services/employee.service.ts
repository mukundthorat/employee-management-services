import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private http=inject(HttpClient);

  private apiUrl='http://localhost:8080/api/employees';
  
  //getAll employees, Employee List--> a method
  getAllEmployees():Observable<Employee[]>{
    return this.http.get<Employee[]>(this.apiUrl);
  }

  //a method to add employee
  addEmployee(employee:Omit<Employee,'id'>):Observable<Employee>{
    return this.http.post<Employee>(this.apiUrl,employee);
  }
  
  //a method ,get employee by id
  getEmployeeById(id:number){
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);

  }

  //a method edit 
  updateEmployee(id: number, employee: Omit<Employee, 'id'>): Observable<Employee> {
  return this.http.put<Employee>(`${this.apiUrl}/${id}`, employee);
  }

}



import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LogInService {

  private apiUrl = 'https://localhost:7034/api/Auth/login'
  constructor(private http:HttpClient) { }

  login(dni:number, password:string)
  {
    return this.http.post(this.apiUrl,{dni,password})
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LogInService } from '../../../Servicios/LogIn/log-in.service';
import { Router } from '@angular/router';



@Component({
  selector: 'app-log-in',
  imports: [CommonModule, FormsModule],
  templateUrl: './log-in.component.html',
  styleUrl: './log-in.component.scss'
})
export class LogInComponent {
  Dni:number=0;
  Password:string="";

  constructor(private auth:LogInService, private router: Router){}

mostrar(): void {
  const passwordInput = document.getElementById('passwordInput') as HTMLInputElement | null;
  const togglePassword = document.getElementById('togglePassword') as HTMLElement | null;
  const toggleIcon = document.getElementById('toggleIcon') as HTMLElement | null;

  if (!passwordInput || !togglePassword || !toggleIcon) return;

  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleIcon.classList.remove('pi-lock');
    toggleIcon.classList.add('pi-unlock');
  } else {
    passwordInput.type = 'password';
    toggleIcon.classList.remove('pi-unlock');
    toggleIcon.classList.add('pi-lock');
  }
}


  LogIn():void{
    this.auth.login(this.Dni, this.Password).subscribe({
      next: (res) => {console.log('login ok ', res)
        this.router.navigate(['/inicio'])
      },
      error: (err) => {console.log('error ', err)}
    })
  } 
}

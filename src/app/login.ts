import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginForm = {
    email: '',
    password: ''
  };
  
  onSubmit() {
    console.log('Login form submitted:', this.loginForm);
    alert('Login functionality will be implemented with backend integration.');
  }
}

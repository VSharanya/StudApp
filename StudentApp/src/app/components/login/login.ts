import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  email = signal('');
  password = signal('');

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    const body = {
      email: this.email(),
      password: this.password()
    };

    this.http.post<any>('http://localhost:5154/api/auth/login', body)
      .subscribe({
        next: (res) => {
          localStorage.setItem('token', res.token);
          this.router.navigate(['/students']);
        },
        error: () => {
          alert('Invalid login');
        }
      });
  }
}

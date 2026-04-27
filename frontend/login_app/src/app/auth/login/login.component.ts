import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, MatSnackBarModule],
  templateUrl: './login.component.html',
  styles: [`
    :host {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      width: 100%;
      background: linear-gradient(135deg, #ebebee 0%, #8d7d9d 100%);
    }

    .login-container {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
      text-align: center;
    }

    h2 {
      color: #2c3e50;
      margin-bottom: 1.5rem;
      font-size: 1.5rem;
    }

    label {
      display: block;
      text-align: left;
      font-weight: bold;
      color: #2c3e50;
      margin-top: 1rem;
      margin-bottom: 0.5rem;
    }

    input {
      width: 100%;
      padding: 0.75rem;
      margin-bottom: 1rem;
      border: 1px solid #bdc3c7;
      border-radius: 4px;
      font-size: 1rem;
      box-sizing: border-box;
    }

    input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    button {
      width: 100%;
      padding: 0.75rem;
      background-color: #667eea;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: bold;
      margin-top: 1.5rem;
      transition: background-color 0.3s;
    }

    .error {
      color: #e74c3c;
      font-size: 0.85rem;
      text-align: left;
      display: block;
      margin-top: -0.5rem;
      margin-bottom: 0.5rem;
    }

    .login-error {
      color: #e74c3c;
      margin-top: 1rem;
      display: block;
      text-align: center;
      font-weight: bold;
    }

    button:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }

    button:hover {
      background-color: #764ba2;
    }
  `]
})
export class LoginComponent implements OnInit {
  email = signal('');
  password = signal('');
  loginError = signal('');

  emailError = signal('');
  passwordError = signal('');

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  // ✅ Redirect if already logged in (after refresh)
  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['dashboard']);
    }
  }

  validateEmail() {
    const emailValue = this.email();

    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailValue) {
      this.emailError.set('Email is required');
    } else if (!emailRegex.test(emailValue)) {
      this.emailError.set('Enter a valid email (e.g. abc@gmail.com)');
    } else {
      this.emailError.set('');
    }
  }

  validatePassword() {
    const passwordValue = this.password();

    if (!passwordValue) {
      this.passwordError.set('Password is required');
    } else if (passwordValue.length < 6) {
      this.passwordError.set('Password must be at least 6 characters');
    } else {
      this.passwordError.set('');
    }
  }

  login() {
  this.validateEmail();
  this.validatePassword();

  if (this.emailError() || this.passwordError()) {
    return;
  }

  this.authService.login(
    this.email(),
    this.password(),

    // ✅ success
    () => {
      this.snackBar.open('Successfully logged in ✅', '', {
        duration: 3000,
        panelClass: ['snack-success']
      });

      this.router.navigate(['dashboard']);
    },

    // ❌ error
    (errorMsg: string) => {
      this.snackBar.open('Incorrect credentials ❌', '', {
        duration: 3000,
        panelClass: ['snack-error']
      });
    }
  );
}
  
}
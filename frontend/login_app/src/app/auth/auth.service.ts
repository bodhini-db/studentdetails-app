import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSignal = signal<{ email: string; name: string } | null>(null);
  public user = this.userSignal.asReadonly();

  private apiUrl = 'http://localhost:5239/api/Auth';

  constructor(private router: Router, private http: HttpClient) {
    this.loadUserFromStorage();
  }

  // 🔐 TOKEN helpers
  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private loadUserFromStorage() {
    const user = sessionStorage.getItem('user');
    if (user) {
      this.userSignal.set(JSON.parse(user));
    }
  }

  login(
  email: string,
  password: string,
  onSuccess: () => void,
  onError: (msg: string) => void
) {
  this.http.post<any>(`${this.apiUrl}/login_details_get`, {
    email,
    password
  }).subscribe({
    next: (res) => {
      const userData = {
        email: res.email,
        name: res.name
      };

      this.userSignal.set(userData);
      sessionStorage.setItem('user', JSON.stringify(userData));
      sessionStorage.setItem('token', res.token);

      onSuccess(); // ✅ notify component
    },
    error: (err) => {
      const message =
        err?.error?.message || 'Incorrect credentials';
      onError(message);
    }
  });
}

  logout() {
    this.userSignal.set(null);
    sessionStorage.clear();
    this.router.navigate(['login']);
  }
}
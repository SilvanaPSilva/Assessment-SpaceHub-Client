import { Observable, map, tap, finalize, shareReplay } from 'rxjs';

import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { LoginUserDto, RegisterUserDto, User } from '../../features/users/user';
import { environment } from '../../../environments/environment';

interface AuthResponse {
  token: string;
  //user: User;
}

interface TokenPayload {
  sub: string;
  email: string;
  name: string;
  iat: number;
  exp: number;
}

@Injectable({
  providedIn: 'root',
})
export class AuthCustomService {

  private readonly apiUrl = `${environment.apiUri}/auth`;

  private http = inject(HttpClient);
  private router = inject(Router);

  // private, writable state: only this service can change it
  private readonly _token = signal<string | null>(null);
  private readonly _currentUser = signal<User | null>(null);

  // public, read-only state for components to use
  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._token() !== null);

  // Keep the email while switching between login and registration
  readonly draftEmail = signal('');

  //private expiryTimer?: ReturnType<typeof setTimeout>;
  private refreshTimer?: ReturnType<typeof setTimeout>;
  private refreshInProgress$?: Observable<string>;

  private decodeToken(token: string): TokenPayload {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64)) as TokenPayload;
  }

  private scheduleRefresh(payload: TokenPayload): void {

    const msLeft = payload.exp * 1000 - Date.now();
    const refreshIn = Math.max(msLeft - 30_000, 0); // 30 seconds early

    clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => {
      this.refresh().subscribe({ error: () => this.logout() });
    }, refreshIn);
  }

  private setSession(res: AuthResponse): void {
    this._token.set(res.token);
    const payload = this.decodeToken(res.token);
    this._currentUser.set({
      _id: payload.sub,
      name: payload.name,
      email: payload.email
    });

    this.scheduleRefresh(payload);
  }

  private clearSession(): void {
    clearTimeout(this.refreshTimer);
    this._token.set(null);
    this._currentUser.set(null);
  }

  get token(): string | null {
    return this._token();
  }

  //Methods add, login and logout
  addUser(user: RegisterUserDto): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register`, user);
  }
  
  login(userCredentials: LoginUserDto): Observable<void> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/login`, userCredentials, { withCredentials: true })
      .pipe(
        tap(res => this.setSession(res)),
        map(res => undefined)
      );
  }

  logout(): void {
    this.http
      .post(`${this.apiUrl}/logout`, {}, { withCredentials: true })
      .subscribe({ error: () => { } });

    this.clearSession();

    this.router.navigate(['/account']);
  }

  logoutAll(): void {
    this.http.post(
      `${this.apiUrl}/logout-all`,
      {},
      { withCredentials: true }
    ).subscribe({
      next: () => {
        this.clearSession();
        this.router.navigate(['/account']);
      },
      error: (err) => {
        console.error('Could not log out from all devices:', err);
      }
    });
  }

  // Swap the refresh-token cookie for a new access token.
  // Returns the new access token so the interceptor can retry the failed request.
  refresh(): Observable<string> {
    if (!this.refreshInProgress$) {
      this.refreshInProgress$ = this.http
        .post<AuthResponse>(`${this.apiUrl}/refresh`, {}, { withCredentials: true })
        .pipe(
          tap(res => this.setSession(res)),
          map(res => res.token),
          finalize(() => (this.refreshInProgress$ = undefined)),
          shareReplay(1)
        );
    }
    return this.refreshInProgress$;
  }

  // This reads the payload in the token and sets a timer based on the expiry
  // private startExpiryTimer(token: string): void {
  //   const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  //   const payload = JSON.parse(atob(base64));
  //   const msLeft = payload.exp * 1000 - Date.now();

  //   clearTimeout(this.expiryTimer);
  //   this.expiryTimer = setTimeout(() => this.logout(), msLeft);
  // }

}

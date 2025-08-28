import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  User,
  onAuthStateChanged,
} from 'firebase/auth';
import { signOut } from 'firebase/auth';
import { FirebaseService } from '../services/firebase.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private user = signal<User | null>(null);
  private platformId = inject(PLATFORM_ID);
  private firebaseService = inject(FirebaseService);
  private router = inject(Router);

  setUser(user: User): void {
    this.user.set(user);
    // if (isPlatformBrowser(this.platformId)) {
    localStorage.setItem('refreshToken', user.refreshToken);
    // }
  }

  getUser(): User | null {
    return this.user();
  }

  getRefreshToken(): string | null {
    // if (isPlatformBrowser(this.platformId)) {
    return localStorage.getItem('refreshToken');
    // }

    return null;
  }

  clearUser(): void {
    this.user.set(null);
    // if (isPlatformBrowser(this.platformId)) {
    localStorage.removeItem('refreshToken');
    // }
  }

  async signUp(email: string, password: string): Promise<void> {
    const userCredential = await createUserWithEmailAndPassword(
      this.firebaseService.getAuth(),
      email!,
      password!
    );

    console.log('User signed up:', userCredential.user);
    this.setUser(userCredential.user);
    this.router.navigate(['/dashboard']);
  }

  async signIn(email: string, password: string): Promise<void> {
    const userCredential = await signInWithEmailAndPassword(
      this.firebaseService.getAuth(),
      email,
      password
    );

    console.log('User signed in:', userCredential.user);
    this.setUser(userCredential.user);
    this.router.navigate(['/dashboard']);
  }

  async signOut(): Promise<void> {
    await signOut(this.firebaseService.getAuth());
    this.clearUser();
    console.log('User signed out');
    this.router.navigate(['/auth']);
  }

  async validateAuthState(): Promise<boolean> {
    return new Promise((resolve) => {
      const auth = this.firebaseService.getAuth();

      const refreshToken = this.getRefreshToken();
      if (!refreshToken) {
        resolve(false);
        return;
      }

      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        unsubscribe();

        if (user) {
          try {
            await user.getIdToken(true);
            this.setUser(user);
            resolve(true);
          } catch (error) {
            console.warn('Token validation failed:', error);
            this.clearUser();
            resolve(false);
          }
        } else {
          this.clearUser();
          resolve(false);
        }
      });

      setTimeout(() => {
        unsubscribe();
        resolve(false);
      }, 5000);
    });
  }

  getAuthState(): Observable<User | null> {
    return new Observable((observer) => {
      const auth = this.firebaseService.getAuth();

      const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) {
          this.setUser(user);
        } else {
          this.clearUser();
        }
        observer.next(user);
      });

      return () => unsubscribe();
    });
  }
}

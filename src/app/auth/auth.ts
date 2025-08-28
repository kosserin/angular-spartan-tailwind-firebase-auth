import { Component, inject, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLoader } from '@ng-icons/lucide';
import { BrnCommandImports } from '@spartan-ng/brain/command';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardFooter, HlmCardImports } from '@spartan-ng/helm/card';
import { HlmCommandImports } from '@spartan-ng/helm/command';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { signInWithEmailAndPassword, User } from 'firebase/auth';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../@core/auth.service';
import { FirebaseService } from '../services/firebase.service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-auth',
  imports: [
    BrnCommandImports,
    HlmCommandImports,
    HlmCardImports,
    HlmLabel,
    HlmInput,
    HlmCardFooter,
    HlmButton,
    NgIcon,
    HlmIcon,
    ReactiveFormsModule,
  ],
  providers: [provideIcons({ lucideLoader })],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth {
  protected isLoading = signal(false);
  protected user = signal<User | null>(null);
  protected errorMessage = signal<string>('');
  protected form = new FormGroup({
    email: new FormControl({ value: '', disabled: false }, [Validators.required, Validators.email]),
    password: new FormControl({ value: '', disabled: false }, [Validators.required]),
  });
  protected isSignUp = signal(false);
  private authService = inject(AuthService);
  private firebaseService = inject(FirebaseService);
  private router = inject(Router);

  private setFormLoadingState(isLoading: boolean): void {
    if (isLoading) {
      this.form.disable();
    } else {
      this.form.enable();
    }
  }

  async signIn(): Promise<void> {
    const email = this.form.get('email');
    const password = this.form.get('password');
    if (email?.valid && password?.valid) {
      try {
        this.isLoading.set(true);
        this.setFormLoadingState(true);
        this.errorMessage.set('');

        const userCredential = await signInWithEmailAndPassword(
          this.firebaseService.getAuth(),
          email.value!,
          password.value!
        );

        console.log('User signed in:', userCredential.user);
        this.authService.setUser(userCredential.user);
        this.showToast('Sign in successful!', 'Welcome back', 'success');
        this.router.navigate(['/dashboard']);
      } catch (error: any) {
        console.error('Sign in error:', error);
        this.errorMessage.set(error.message || 'Failed to sign in');
        this.showToast(error.message || 'Failed to sign in', 'Please check your credentials', 'error');
      } finally {
        this.isLoading.set(false);
        this.setFormLoadingState(false);
      }
    }
  }

  async signUp(): Promise<void> {
    const email = this.form.get('email');
    const password = this.form.get('password');
    if (email?.valid && password?.valid) {
      this.isLoading.set(true);
      this.setFormLoadingState(true);
      this.errorMessage.set('');
      try {
        await this.authService.signUp(email.value!, password.value!);
        this.showToast('Account created successfully!', 'Welcome to the app', 'success');
        this.router.navigate(['/dashboard']);
      } catch (error: any) {
        console.error('Sign up error:', error);
        this.errorMessage.set(error.message || 'Failed to sign up');
        this.showToast(error.message || 'Failed to sign up', 'Please try again', 'error');
      } finally {
        this.isLoading.set(false);
        this.setFormLoadingState(false);
      }
    }
  }

  private showToast(message: string, description: string, type: 'success' | 'error' = 'success') {
    toast(message, {
      description: description,
      duration: 4000,
      class: `toast-${type}`,
      style: {
        color: 'white',
      },
    });
  }
}

import { inject, Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../@core/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  private authService = inject(AuthService);
  private router = inject(Router);

  async canActivate(): Promise<boolean | UrlTree> {
    try {
      const isValidAuth = await this.authService.validateAuthState();

      if (isValidAuth) {
        return true;
      } else {
        this.authService.clearUser();

        return this.router.createUrlTree(['/auth']);
      }
    } catch (error) {
      console.error('Auth guard validation failed:', error);
      this.authService.clearUser();

      return this.router.createUrlTree(['/auth']);
    }
  }
}

import { Component, Injectable, Input } from '@angular/core';

// Service Example: Date Utilities
@Injectable({ providedIn: 'root' })
export class DateUtilsService {
  formatDate(date: Date, format: 'short' | 'long' = 'short'): string {
    if (format === 'long') {
      return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    }
    return date.toLocaleDateString('en-US');
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  }

  addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
}

// Component Example: Alert Component
@Component({
  selector: 'lib-alert',
  imports: [],
  template: `
    <div [class]="alertClasses" role="alert">
      @if (title) {
        <strong>{{ title }}</strong>
      }
      <ng-content></ng-content>
    </div>
  `,
  styles: `
    .alert {
      padding: 12px 16px;
      margin-bottom: 16px;
      border-radius: 4px;
      border: 1px solid transparent;
    }
    .alert-success {
      background-color: #d4edda;
      border-color: #c3e6cb;
      color: #155724;
    }
    .alert-warning {
      background-color: #fff3cd;
      border-color: #ffeaa7;
      color: #856404;
    }
    .alert-error {
      background-color: #f8d7da;
      border-color: #f5c6cb;
      color: #721c24;
    }
  `
})
export class AlertComponent {
  @Input() type: 'success' | 'warning' | 'error' = 'success';
  @Input() title?: string;

  get alertClasses(): string {
    return `alert alert-${this.type}`;
  }
}

// Keep the original component for backward compatibility
@Component({
  selector: 'lib-my-lib',
  imports: [],
  template: `
    <p>
      my-lib works!
    </p>
  `,
  styles: ``
})
export class MyLib {

}

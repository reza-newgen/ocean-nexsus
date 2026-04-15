import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <mat-card class="stat-card">
      <div class="value">{{ value() }}</div>
      <div class="label">{{ label() }}</div>
    </mat-card>
  `,
  styles: [`
    .stat-card { padding: 24px; border-radius: 20px; text-align: center; height: 100%; }
    .value { font-size: 2rem; font-weight: 800; color: #0b6b63; }
    .label { color: #5f6b7a; margin-top: 6px; }
  `]
})
export class StatCardComponent {
  value = input('0');
  label = input('Label');
}

import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-feature-card',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <mat-card class="feature-card">
      <h3>{{ title() }}</h3>
      <p>{{ description() }}</p>
    </mat-card>
  `,
  styles: [`
    .feature-card { padding: 24px; border-radius: 20px; height: 100%; }
    h3 { margin-top: 0; }
    p { color: #5f6b7a; margin-bottom: 0; }
  `]
})
export class FeatureCardComponent {
  title = input('');
  description = input('');
}

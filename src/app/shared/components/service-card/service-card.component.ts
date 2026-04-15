import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterLink],
  template: `
    <mat-card class="service-card">
      <img mat-card-image [src]="image()" [alt]="title()" />
      <mat-card-content>
        <h3>{{ title() }}</h3>
        <p>{{ description() }}</p>
      </mat-card-content>
      <mat-card-actions>
        <a mat-button color="primary" [routerLink]="route()">Read More</a>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .service-card { border-radius: 20px; overflow: hidden; height: 100%; }
    img { height: 220px; object-fit: cover; }
    h3 { margin: 0 0 8px; }
    p { color: #5f6b7a; }
  `]
})
export class ServiceCardComponent {
  title = input('');
  description = input('');
  image = input('');
  route = input('/');
}

import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [MatButtonModule, RouterLink],
  templateUrl: './hero-banner.component.html',
  styleUrl: './hero-banner.component.scss'
})
export class HeroBannerComponent {
  eyebrow = input('');
  title = input('');
  subtitle = input('');
  primaryLabel = input('Contact Us');
  secondaryLabel = input('Learn More');
  primaryRoute = input('/request-call-back');
  secondaryRoute = input('/get-free-site-visit');
  image = input('assets/images/placeholder-card.jpg');
}
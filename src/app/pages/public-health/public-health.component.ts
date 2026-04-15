import { Component } from '@angular/core';
import { HeroBannerComponent } from '../../core/layout/hero-banner/hero-banner.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';
import { ContactStripComponent } from '../../shared/components/contact-strip/contact-strip.component';

@Component({
  selector: 'app-public-health',
  standalone: true,
  imports: [HeroBannerComponent, SectionTitleComponent, FeatureCardComponent, ContactStripComponent],
  templateUrl: './public-health.component.html',
  styleUrl: './public-health.component.scss'
})
export class PublicHealthComponent {
  offerings = [
    { title: 'Inspection Programs', description: 'Dummy content for field inspections, public health checks, and response workflows.' },
    { title: 'Awareness & Prevention', description: 'Placeholder text for preventive campaigns, education, and operational readiness.' },
    { title: 'Reporting & Coordination', description: 'Use this space for municipality coordination, documentation, and status updates.' }
  ];
}

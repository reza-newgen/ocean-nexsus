import { Component } from '@angular/core';
import { HeroBannerComponent } from '../../core/layout/hero-banner/hero-banner.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';
import { ContactStripComponent } from '../../shared/components/contact-strip/contact-strip.component';

@Component({
  selector: 'app-waste-compactors',
  standalone: true,
  imports: [HeroBannerComponent, SectionTitleComponent, FeatureCardComponent, ContactStripComponent],
  templateUrl: './waste-compactors.component.html',
  styleUrl: './waste-compactors.component.scss'
})
export class WasteCompactorsComponent {
  offerings = [
    { title: 'Stationary Compactors', description: 'Dummy content for fixed-location compactor systems and service planning.' },
    { title: 'Smart Fill-Level Monitoring', description: 'Placeholder text for sensor-based waste tracking and collection optimization.' },
    { title: 'Operational Support', description: 'Use this area for maintenance, service contracts, and rollout support.' }
  ];
}

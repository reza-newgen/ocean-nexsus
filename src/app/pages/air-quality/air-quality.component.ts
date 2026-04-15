import { Component } from '@angular/core';
import { HeroBannerComponent } from '../../core/layout/hero-banner/hero-banner.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';
import { ContactStripComponent } from '../../shared/components/contact-strip/contact-strip.component';

@Component({
  selector: 'app-air-quality',
  standalone: true,
  imports: [HeroBannerComponent, SectionTitleComponent, FeatureCardComponent, ContactStripComponent],
  templateUrl: './air-quality.component.html',
  styleUrl: './air-quality.component.scss'
})
export class AirQualityComponent {
  solutions = [
    {
      title: 'Continuous Ambient Air Monitoring',
      description: 'Dummy monitoring content for gaseous pollutants, particulate matter, and meteorological parameters.'
    },
    {
      title: 'Compliance Reporting',
      description: 'Ready-made block for regulatory reports, summaries, and environmental documentation.'
    },
    {
      title: 'Field Sampling & Analysis',
      description: 'Service content placeholder for technical surveys, field instruments, and evidence-based analysis.'
    }
  ];
}

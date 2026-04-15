import { Component } from '@angular/core';
import { HeroBannerComponent } from '../../core/layout/hero-banner/hero-banner.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';
import { ContactStripComponent } from '../../shared/components/contact-strip/contact-strip.component';

@Component({
  selector: 'app-ipm',
  standalone: true,
  imports: [HeroBannerComponent, SectionTitleComponent, FeatureCardComponent, ContactStripComponent],
  templateUrl: './ipm.component.html',
  styleUrl: './ipm.component.scss'
})
export class IpmComponent {
  offerings = [
    { title: 'Inspection & Monitoring', description: 'Routine site inspection, trap placement, hotspot analysis, and digital records.' },
    { title: 'Targeted Treatment', description: 'Dummy treatment workflows for rodent, insect, and crawling pest management.' },
    { title: 'Reporting & Compliance', description: 'Summary reporting, recommendations, and recurring service schedules.' }
  ];
}

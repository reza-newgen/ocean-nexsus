import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroBannerComponent } from '../../core/layout/hero-banner/hero-banner.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';
import { ContactStripComponent } from '../../shared/components/contact-strip/contact-strip.component';
import { SiteDataService } from '../../core/data/site-data.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroBannerComponent,
    SectionTitleComponent,
    ServiceCardComponent,
    StatCardComponent,
    FeatureCardComponent,
    ContactStripComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  data = inject(SiteDataService);
}

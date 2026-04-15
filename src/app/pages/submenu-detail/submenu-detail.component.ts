import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeroBannerComponent } from '../../core/layout/hero-banner/hero-banner.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';
import { ContactStripComponent } from '../../shared/components/contact-strip/contact-strip.component';

interface DetailPageData {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  sectionTitle: string;
  sectionSubtitle: string;
  features: Array<{ title: string; description: string }>;
  processTitle: string;
  processText: string;
}

@Component({
  selector: 'app-submenu-detail',
  standalone: true,
  imports: [
    CommonModule,
    HeroBannerComponent,
    SectionTitleComponent,
    FeatureCardComponent,
    ContactStripComponent
  ],
  templateUrl: './submenu-detail.component.html',
  styleUrl: './submenu-detail.component.scss'
})
export class SubmenuDetailComponent {
  private route = inject(ActivatedRoute);
  data = this.route.snapshot.data as DetailPageData;
}

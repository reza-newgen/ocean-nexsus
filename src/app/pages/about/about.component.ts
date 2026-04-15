import { Component } from '@angular/core';
import { HeroBannerComponent } from '../../core/layout/hero-banner/hero-banner.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { ContactStripComponent } from '../../shared/components/contact-strip/contact-strip.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [HeroBannerComponent, SectionTitleComponent, ContactStripComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {}

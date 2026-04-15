import { Component, inject } from '@angular/core';
import { HeroBannerComponent } from '../../core/layout/hero-banner/hero-banner.component';
import { FaqListComponent } from '../../shared/components/faq-list/faq-list.component';
import { ContactStripComponent } from '../../shared/components/contact-strip/contact-strip.component';
import { SiteDataService } from '../../core/data/site-data.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [HeroBannerComponent, FaqListComponent, ContactStripComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  data = inject(SiteDataService);
}

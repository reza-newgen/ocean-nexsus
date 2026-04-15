import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-contact-strip',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <section class="contact-strip">
      <div>
        <p>{{ eyebrow() }}</p>
        <h2>{{ title() }}</h2>
        <span>{{ subtitle() }}</span>
      </div>
      <button mat-raised-button color="primary">{{ actionLabel() }}</button>
    </section>
  `,
  styles: [`
    .contact-strip {
      max-width: 1200px;
      margin: 48px auto;
      padding: 32px 24px;
      border-radius: 24px;
      background: linear-gradient(135deg, #0b6b63, #11344b);
      color: #fff;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
    }
    p { margin: 0 0 8px; text-transform: uppercase; letter-spacing: .08em; }
    h2 { margin: 0 0 8px; }
    span { color: rgba(255,255,255,.86); }
    @media (max-width: 768px) {
      .contact-strip { flex-direction: column; align-items: flex-start; }
    }
  `]
})
export class ContactStripComponent {
  eyebrow = input('Ready to get started?');
  title = input('Let’s talk about your facility needs.');
  subtitle = input('Replace this dummy CTA with your live contact funnel.');
  actionLabel = input('Request a Site Survey');
}

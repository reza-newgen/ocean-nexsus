import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  standalone: true,
  template: `
    <div class="section-title">
      <p>{{ eyebrow() }}</p>
      <h2>{{ title() }}</h2>
      <span>{{ subtitle() }}</span>
    </div>
  `,
  styles: [`
    .section-title { margin-bottom: 24px; }
    p { margin: 0 0 8px; color: #0b6b63; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; }
    h2 { margin: 0 0 8px; font-size: 2rem; }
    span { color: #5f6b7a; display: block; max-width: 760px; }
  `]
})
export class SectionTitleComponent {
  eyebrow = input('');
  title = input('');
  subtitle = input('');
}

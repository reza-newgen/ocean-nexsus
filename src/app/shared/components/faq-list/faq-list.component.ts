import { Component, input } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-faq-list',
  standalone: true,
  imports: [MatExpansionModule],
  template: `
    <mat-accordion>
      @for (item of items(); track item.question) {
        <mat-expansion-panel>
          <mat-expansion-panel-header>
            <mat-panel-title>{{ item.question }}</mat-panel-title>
          </mat-expansion-panel-header>
          <p>{{ item.answer }}</p>
        </mat-expansion-panel>
      }
    </mat-accordion>
  `
})
export class FaqListComponent {
  items = input<{ question: string; answer: string }[]>([]);
}

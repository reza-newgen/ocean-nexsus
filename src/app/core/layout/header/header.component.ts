import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatIconModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
     mobileOpen = signal(false);

  private ipmCloseTimeout: ReturnType<typeof setTimeout> | null = null;
  private wasteCloseTimeout: ReturnType<typeof setTimeout> | null = null;

  openIpmMenu(trigger: MatMenuTrigger): void {
    if (this.ipmCloseTimeout) {
      clearTimeout(this.ipmCloseTimeout);
      this.ipmCloseTimeout = null;
    }

    if (!trigger.menuOpen) {
      trigger.openMenu();
    }
  }

  scheduleCloseIpmMenu(trigger: MatMenuTrigger): void {
    if (this.ipmCloseTimeout) {
      clearTimeout(this.ipmCloseTimeout);
    }

    this.ipmCloseTimeout = setTimeout(() => {
      trigger.closeMenu();
    }, 220);
  }

  cancelCloseIpmMenu(): void {
    if (this.ipmCloseTimeout) {
      clearTimeout(this.ipmCloseTimeout);
      this.ipmCloseTimeout = null;
    }
  }

  openWasteMenu(trigger: MatMenuTrigger): void {
    if (this.wasteCloseTimeout) {
      clearTimeout(this.wasteCloseTimeout);
      this.wasteCloseTimeout = null;
    }

    if (!trigger.menuOpen) {
      trigger.openMenu();
    }
  }

  scheduleCloseWasteMenu(trigger: MatMenuTrigger): void {
    if (this.wasteCloseTimeout) {
      clearTimeout(this.wasteCloseTimeout);
    }

    this.wasteCloseTimeout = setTimeout(() => {
      trigger.closeMenu();
    }, 220);
  }

  cancelCloseWasteMenu(): void {
    if (this.wasteCloseTimeout) {
      clearTimeout(this.wasteCloseTimeout);
      this.wasteCloseTimeout = null;
    }
  }
}

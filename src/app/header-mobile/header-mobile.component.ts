import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { isActive, Router } from '@angular/router';
import { HEADER_BUTTONS } from '../enum and interfaces/HeaderButtons';

@Component({
  selector: 'app-header-mobile',
  templateUrl: './header-mobile.component.html',
  styleUrls: ['./header-mobile.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
  ]
})
export class HeaderMobileComponent {
  logo: string = 'assets/logos/logo_1.png';
  isMenuOpen = false;
  buttons = HEADER_BUTTONS;
  // to manage routing navigation of header buttons
  private readonly isHomePage = isActive('/home', this.router, {
  paths: 'exact',
  queryParams: 'ignored',
  fragment: 'ignored',
  matrixParams: 'ignored'
});

  constructor(private router: Router) {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  async onMobileNavClicked(
    route: string,
    sectionId?: string
  ): Promise<void> {
    this.closeMenu();
    if (!sectionId) {
      await this.router.navigate([route]);
      return;
    }

    if (this.isHomePage()) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      await this.router.navigate(['/home'], {
        fragment: sectionId
      });
    }
  }

  async onGetAppClicked(): Promise<void> {
    this.closeMenu();
    await this.router.navigate(['/login']);
  }

  beCreator() {
    this.router.navigate(['/myDashboard']);
  }
}
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { HEADER_BUTTONS } from '../enum and interfaces/HeaderButtons';
import { isActive, Router } from '@angular/router';
import { ScrollService } from '../services/scroll.service';

@Component({
  selector: 'app-header-desktop',
  templateUrl: './header-desktop.component.html',
  styleUrls: ['./header-desktop.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
  ]
})
export class HeaderDesktopComponent {
  logo: string = '../../assets/logos/logo_1.png';
  buttons = HEADER_BUTTONS;
readonly isScrolled = this.scrollService.isScrolled;

  // to manage routing navigation of header buttons
  private readonly isHomePage = isActive('/home', this.router, {
    paths: 'exact',
    queryParams: 'ignored',
    fragment: 'ignored',
    matrixParams: 'ignored'
  });

  constructor(
    private router: Router,
    private scrollService: ScrollService
    // private localStorageService: LocalStorageService,
  ) {
    // this.loadActiveIndex(); // Load from storage when component initializes
  }

  // loadActiveIndex() { // TODO: check if needed here or move to localStorage service file
  //   const storedIndex = this.localStorageService.getItem(HeaderActiveIndex.key);
  //   if (storedIndex !== null) {
  //     this.localStorageService.activeIndex = parseInt(storedIndex, 10);
  //   }
  // }

  getActiveIndex(): number {
    // return this.localStorageService.activeIndex;
    return 1;
  }

  async navButtonClicked(route: string, sectionId: string | undefined): Promise<void> {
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

  openInstagram(): void {
    console.log('openFacebook clicked');
  }

  login(): void {
    this.router.navigate(['/login']);
  }

  generateRecipe(): void {
    console.log('generateRecipe clicked');
    // route or action here
  }
}
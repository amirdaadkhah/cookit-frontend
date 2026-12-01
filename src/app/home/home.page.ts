import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor(private route: ActivatedRoute) { }

  ionViewDidEnter(): void {
    const sectionId = this.route.snapshot.fragment;

    if (sectionId) {
      this.scrollToSection(sectionId);
    }
  }

  private scrollToSection(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

}

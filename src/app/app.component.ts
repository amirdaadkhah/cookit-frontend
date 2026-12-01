import { Component } from '@angular/core';
import { ScrollService } from './services/scroll.service';
import { ScrollDetail } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  constructor(private scrollService: ScrollService) { }

  onScroll(event: Event): void {
    const { scrollTop } = (event as CustomEvent<ScrollDetail>).detail;
    this.scrollService.updateScroll(scrollTop);
  }

  ionViewWillLeave(): void {
    this.scrollService.reset();
  }
}

import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScrollService {
  readonly isScrolled = signal(false);

  updateScroll(scrollTop: number): void {
    this.isScrolled.set(scrollTop > 20);
  }

  reset(): void {
    this.isScrolled.set(false);
  }
}

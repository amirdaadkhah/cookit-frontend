import { Component, Input, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Review } from '../review.modal';

@Component({
  selector: 'app-review-card',
  templateUrl: './review-card.component.html',
  styleUrls: ['./review-card.component.scss'],
  standalone: true,
  imports: [
    IonicModule
  ]
})
export class ReviewCardComponent {
  @Input({ required: true }) review!: Review;
  readonly stars = [1, 2, 3, 4, 5];
  
  constructor() { }


}

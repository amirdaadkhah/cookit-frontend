import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CardComponent } from './card/card.component';

@Component({
  selector: 'app-about-algorithm',
  templateUrl: './about-algorithm.component.html',
  styleUrls: ['./about-algorithm.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CardComponent,
  ]
})
export class AboutAlgorithmComponent {

  constructor() { }
}

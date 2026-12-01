import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { IngredientsRecipesMatchPanelComponent } from './ingredients-recipes-match-panel/ingredients-recipes-match-panel.component';

@Component({
  selector: 'app-how-it-works-example',
  templateUrl: './how-it-works-example.component.html',
  styleUrls: ['./how-it-works-example.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    IngredientsRecipesMatchPanelComponent
  ]
})
export class HowItWorksExampleComponent {

  constructor() { }
}

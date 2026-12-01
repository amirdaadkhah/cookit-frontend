import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { IngredientsRecipesMatchPanelComponent } from './ingredients-recipes-match-panel/ingredients-recipes-match-panel.component';
import { Router } from '@angular/router';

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

  constructor(private router: Router) { }

    onStartDemo(): void {
    this.router.navigate(['/demo']);
  }
}

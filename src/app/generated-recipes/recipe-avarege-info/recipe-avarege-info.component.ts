import { Component, Input } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RecipeStat } from '../model/recipe-stats.modal';

@Component({
  selector: 'app-recipe-avarege-info',
  templateUrl: './recipe-avarege-info.component.html',
  styleUrls: ['./recipe-avarege-info.component.scss'],
  standalone: true,
  imports: [
    IonicModule
  ]
})
export class RecipeAvaregeInfoComponent {
  @Input({ required: true }) stats!: RecipeStat[];

  constructor() { }
}

import { RecipeIngredient } from '@/app/models/recipe.model';
import { IngredientService } from '@/app/services/ingredient-service';
import { SearchForRecipePayload } from '@/app/services/recipe.service';
import { CommonModule } from '@angular/common';
import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

export interface IngredientChip {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-recipes-hero',
  templateUrl: './recipes-hero.component.html',
  styleUrls: ['./recipes-hero.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule
  ]
})
export class RecipesHeroComponent {
  readonly recipesCount = input<number>(0);
  readonly payload = input.required<SearchForRecipePayload>();
  readonly allIngredients = input.required<RecipeIngredient[]>();
  readonly back = output<void>();
  // readonly moreIngredientsAdded = output<void>(); //. TODO: update recipes by adding ingredients

  // TODO: get from ing-selectore before recipe generating
  // TODO: get icons from json file
  // ingredients = [
  //   { name: 'Eggs', icon: 'egg-outline' },
  //   { name: 'Spinach', icon: 'leaf-outline' },
  //   { name: 'Feta', icon: 'pizza-outline' },
  //   { name: 'Rice', icon: 'grain-outline' },
  //   { name: 'Chicken', icon: 'restaurant-outline' },
  //   { name: 'Tomatoes', icon: 'nutrition-outline' },
  //   { name: 'Lemon', icon: 'nutrition-outline' },
  //   { name: 'Bread', icon: 'fast-food-outline' },
  //   { name: 'Milk', icon: 'water-outline' },
  //   { name: 'Carrots', icon: 'nutrition-outline' },
  //   { name: 'Salmon', icon: 'fish-outline' },
  //   { name: 'Banana', icon: 'nutrition-outline' }
  // ];

  readonly ingredientChips = computed<IngredientChip[]>(() =>
    this.allIngredients().map(recipe => ({
      name: this.ingredientService.getIngredientNameById(recipe.ingredientId ?? 0), // TODO: FIX 0
      icon: 'nutrition-outline'
    }))
  );

  readonly selectedIngredients = linkedSignal(() =>
    this.payload().ingredientIds.map(id =>
      this.ingredientService.getIngredientNameById(id)
    )
  );

  constructor(
    private ingredientService: IngredientService,
    private router: Router
  ) {}

  toggleIngredient(name: string): void {
    // this.selectedIngredients.update(ingredients =>
    //   ingredients.includes(name)
    //   ? ingredients.filter(item => item !== name)
    //   : [...ingredients, name]
    // );
  }

  clearIngredients(): void {
    this.selectedIngredients.set([]);
  }

  addMoreIngredients(): void {
    this.back.emit();
  }
}
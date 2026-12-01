import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-ingredients-recipes-match-panel',
  templateUrl: './ingredients-recipes-match-panel.component.html',
  styleUrls: ['./ingredients-recipes-match-panel.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule
  ]
})
export class IngredientsRecipesMatchPanelComponent {
  ingredients = [
    { name: 'Eggs', icon: 'egg-outline' },
    { name: 'Spinach', icon: 'leaf-outline' },
    { name: 'Feta', icon: 'pizza-outline' },
    { name: 'Rice', icon: 'grain-outline' },
    { name: 'Chicken', icon: 'restaurant-outline' },
    { name: 'Tomatoes', icon: 'nutrition-outline' },
    { name: 'Lemon', icon: 'nutrition-outline' },
    { name: 'Bread', icon: 'fast-food-outline' },
    { name: 'Milk', icon: 'water-outline' },
    { name: 'Carrots', icon: 'nutrition-outline' },
    { name: 'Salmon', icon: 'fish-outline' },
    { name: 'Banana', icon: 'nutrition-outline' }
  ];

  selectedIngredients: string[] = [
    'Eggs',
    'Spinach',
    'Feta'
  ];

  recipes = [
    {
      title: 'Green Goddess Frittata',
      time: 20,
      calories: 340,
      protein: 24,
      tags: ['High-protein', 'Vegetarian'],
      ingredients: ['Eggs', 'Spinach', 'Feta', 'Milk']
    },
    {
      title: 'Cheesy Rice Arancini',
      time: 30,
      calories: 380,
      protein: 16,
      tags: ['Leftover hero', 'Comfort'],
      ingredients: ['Feta', 'Eggs', 'Rice', 'Bread']
    },
    {
      title: 'Blistered Tomato Bruschetta',
      time: 12,
      calories: 290,
      protein: 9,
      tags: ['Vegetarian', 'Quick'],
      ingredients: ['Feta', 'Tomatoes', 'Bread']
    }
  ];

  constructor() { }

  toggleIngredient(name: string): void {
    this.selectedIngredients =
      this.selectedIngredients.includes(name)
        ? this.selectedIngredients.filter(item => item !== name)
        : [...this.selectedIngredients, name];
  }

  clearIngredients(): void {
    this.selectedIngredients = [];
  }

  get matchedRecipes() {
    const selected = new Set(this.selectedIngredients);

    return this.recipes
      .map(recipe => {
        const matched = recipe.ingredients.filter(
          ingredient => selected.has(ingredient)
        );

        const missing = recipe.ingredients.filter(
          ingredient => !selected.has(ingredient)
        );

        return {
          ...recipe,
          matched,
          missing,
          match: Math.round(
            (matched.length / recipe.ingredients.length) * 100
          )
        };
      })
      .filter(recipe => recipe.match > 0)
      .sort((a, b) => b.match - a.match);
  }
}
import { SearchForRecipePayload } from '@/app/services/recipe.service';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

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
  @Input() recipesCount: number = 0;
  @Input() recipeId: string = '';
  @Input({ required: true }) payload!: SearchForRecipePayload;
  @Output() back = new EventEmitter<void>();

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
  constructor(private router: Router) { }

  toggleIngredient(name: string): void {
    this.selectedIngredients =
      this.selectedIngredients.includes(name)
        ? this.selectedIngredients.filter(item => item !== name)
        : [...this.selectedIngredients, name];
  }

  clearIngredients(): void {
    this.selectedIngredients = [];
  }

  addMoreIngredients(): void {
    this.router.navigate(['/demo']);
  }
}
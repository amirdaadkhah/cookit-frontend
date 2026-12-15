import { Component, OnInit } from '@angular/core';
import { RecipeService } from '../services/recipe.service';
import { RecipeFilter, RecipePayload } from '../models/recipe.model';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RecipeSearchResult } from '../generated-recipes/model/generated-recipe.model';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrls: ['./recipes.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule
  ]
})
export class RecipesComponent implements OnInit {
  recipes: RecipeSearchResult[] = [];
  filters: RecipeFilter = {};
  isLoading = false;

  categories = [
    'Breakfast',
    'Lunch',
    'Dinner',
    'Dessert',
    'Snack',
    'Salad',
    'Soup'
  ];

  errorMessage = '';

  placeholderImage = 'assets/images/dummy_food.png';

  constructor(
    private recipeService: RecipeService
  ) {

  }

  ngOnInit() {
    this.loadRecipes();
  }

  loadRecipes() {
    this.isLoading = true;

    this.recipeService.getAllRecipes(this.filters).subscribe({
      next: (res) => {
        this.recipes = res.recipes;
        console.log('###', this.recipes)
        this.isLoading = false;
      },
      error: (error) => {
        console.error(error);
        this.isLoading = false;
      }
    });
  }

  applyFilters(filters: RecipeFilter) {
    this.filters = filters;
    this.loadRecipes();
  }

  resetFilters() {
    this.filters = {};
    this.loadRecipes();
  }

  recipeUrl(data: any): string {
    return '';
  }
}

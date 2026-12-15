import { CommonModule } from '@angular/common';
import { Component, computed } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { AlgRecipesSuggestionComponent } from './components/Algorithms Recipes Suggestion/alg-recipes-suggestion.component';
import { RecipesHeroComponent } from './components/recipes-hero/recipes-hero.component';
import { RecipeResultService } from '../services/recipe-result.service';
import { FooterComponent } from '../footer/footer.component';
import { RecipeAvaregeInfoComponent } from './recipe-avarege-info/recipe-avarege-info.component';
import { MatchRecipesComponent } from './match-recipes/match-recipes.component';
import { FeaturedRecipeCardComponent } from '../featured-recipe-card/featured-recipe-card.component';
import { RecipeCardComponent } from '../recipe-card/recipe-card.component';

@Component({
  selector: 'app-generated-recipes',
  templateUrl: './generated-recipes.component.html',
  styleUrls: ['./generated-recipes.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    AlgRecipesSuggestionComponent,
    RecipesHeroComponent,
    FooterComponent,
    RecipeAvaregeInfoComponent,
    MatchRecipesComponent,
    FeaturedRecipeCardComponent,
    RecipeCardComponent
  ]
})
export class GeneratedRecipesComponent {
  readonly recipes = this.recipeResultService.recipes;
  readonly filteredRecipes = this.recipeResultService.filteredRecipes;
  readonly payload = computed(() => {
    const payload = this.recipeResultService.payload();
    if (!payload) {
      throw new Error('Recipe payload is not available');
    }
    return payload;
  });
  recommendedRecipe = this.recipeResultService.recommendedRecipe;
  readonly recipeStats = this.recipeResultService.recipeStats;

  readonly remainingRecipes = computed(() => {
    const recommendedId = this.recommendedRecipe()?.recipe_id;
    return this.filteredRecipes().filter(recipe =>
      recipe.recipe_id !== recommendedId
    );
  })

  readonly allRecipesIngredients = computed(() => {
    const ingredients = this.filteredRecipes().flatMap(recipe => [
      ...(recipe.matchedIngredients ?? []),
      ...(recipe.missingIngredients ?? [])
    ]);

    // remove the same ingredients and return an array of them
    return [...new Map(
      ingredients
        .filter(ingredient => 
          ingredient.ingredientId !== null &&
          ingredient.isMain === true
        )
        .map(ingredient => [ingredient.ingredientId, ingredient])
    ).values()];
  })

  constructor(
    private router: Router,
    private recipeResultService: RecipeResultService) {
  }
  goBack(): void {
    this.router.navigate(['/']); // TODO: BACK to INGREDIENT selection
  }

  onRecipeClicked(e: string) { }
  onFavoriteClicked(e: string) { }

}
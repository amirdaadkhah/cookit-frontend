import { Component, computed, input, output } from '@angular/core';
import { RecipeSearchResult } from '../generated-recipes/model/generated-recipe.model';
import { IonicModule } from '@ionic/angular';
import { IngredientService } from '../services/ingredient-service';

@Component({
  selector: 'app-recipe-card',
  templateUrl: './recipe-card.component.html',
  styleUrls: ['./recipe-card.component.scss'],
  standalone: true,
  imports: [
    IonicModule
  ]
})
export class RecipeCardComponent {
  readonly recipe = input.required<RecipeSearchResult>();
  readonly isFavorite = input(false);
  readonly showMatch = input(true);
  readonly showIngredients = input(true);
  readonly showFavorite = input(true);
  readonly favoriteClicked = output<string>();
  readonly recipeClicked = output<string>();
  readonly matchedIngredients = computed(() =>
    this.ingredientService.toIngredientChips(this.recipe().matchedIngredients)
  );
  readonly missingIngredients = computed(() =>
    this.ingredientService.toIngredientChips(this.recipe().missingIngredients)
  );
  // Check whether match information exists
  readonly hasMatch = computed(() => {
    const { match_count, missing_count } = this.recipe();
    return this.showMatch() &&
      match_count != null &&
      missing_count != null;
  });
  readonly matchedCount = computed(() =>
    Number(this.recipe().match_count ?? 0)
  );
  readonly missingCount = computed(() =>
    Number(this.recipe().missing_count ?? 0)
  );
  readonly totalIngredients = computed(() =>
    this.matchedCount() + this.missingCount()
  );
  readonly matchPercentage = computed(() => {
    const total = this.totalIngredients();
    return total > 0
      ? Math.round(this.matchedCount() / total * 100)
      : 0;
  });
  readonly progressColor = computed(() => {
    const percentage = this.matchPercentage();
    if (percentage === 100) return '#438454';
    if (percentage >= 70) return '#f4c754';

    return '#df9374';
  });
  readonly imageUrl = computed(() =>
    this.recipe().imageUrl ||
    'assets/images/recipe-placeholder.png'
  );
  readonly highlight = computed(() =>
    this.recipe().highlights?.[0] ?? null
  );

  constructor(private ingredientService: IngredientService) { }
}

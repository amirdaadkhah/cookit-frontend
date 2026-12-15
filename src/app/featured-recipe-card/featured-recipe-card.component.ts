import { Component, computed, input, output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RECIPE_CARD_STATS, RecipeCardStat, RecipeSearchResult } from '../generated-recipes/model/generated-recipe.model';
import { IngredientService } from '../services/ingredient-service';

@Component({
  selector: 'app-featured-recipe-card',
  templateUrl: './featured-recipe-card.component.html',
  styleUrls: ['./featured-recipe-card.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
  ],
})
export class FeaturedRecipeCardComponent {
  readonly recipe = input.required<RecipeSearchResult>();
  readonly isFavorite = input(false);
  readonly isTopMatch = input(true);
  readonly matchedCount = computed(() => Number(this.recipe().match_count));
  readonly missingCount = computed(() => Number(this.recipe().missing_count));
  readonly totalIngredients = computed(() => this.matchedCount() + this.missingCount());
  readonly matchPercentage = computed(() => {
    const total = this.totalIngredients();
    return total
      ? Math.round(this.matchedCount() / total * 100)
      : 0;
  });
  readonly isReady = computed(() =>
    this.totalIngredients() > 0 &&
    this.missingCount() === 0
  );
  readonly tags = computed(() =>
    this.recipe().tags.map(tag =>
      tag.replace(/[_-]/g, ' ')
    )
  );
  readonly matchedIngredients = computed(() =>
    this.ingredientService.toIngredientChips(this.recipe().matchedIngredients)
  );
  readonly missingIngredients = computed(() =>
    this.ingredientService.toIngredientChips(this.recipe().missingIngredients)
  );
  readonly favoriteClicked = output<string>();
  readonly cookClicked = output<string>();
  readonly recipeClicked = output<string>();
  // Recipe statistics
  readonly stats = computed<RecipeCardStat[]>(() => {
    const { times, nutrition, servings } = this.recipe();
    const createStat = (
      key: keyof typeof RECIPE_CARD_STATS,
      value: string | number | null | undefined
    ): RecipeCardStat => {
      const { icon, label } = RECIPE_CARD_STATS[key];
      return { icon, label, value: this.formatValue(value) };
    };

    return [
      createStat('time', times?.totalMin),
      createStat('calories', nutrition?.kcal),
      createStat('protein', nutrition?.protein),
      createStat('servings', servings)
    ];
  });

  constructor(private ingredientService: IngredientService) { }

  private formatValue(value: string | number | null | undefined, unit = ''): string {
    return value == null || value === ''
      ? '—'
      : `${value}${unit}`;
  }
}

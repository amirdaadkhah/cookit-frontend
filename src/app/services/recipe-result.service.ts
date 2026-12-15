import { computed, Injectable, signal } from '@angular/core';
import { RecipeSearchResult } from '../generated-recipes/model/generated-recipe.model';
import { SearchForRecipePayload } from './recipe.service';
import { RECIPE_STATS, RecipeStat } from '../generated-recipes/model/recipe-stats.modal';
import { RECIPE_FILTERS, RecipeFilter, RecipeSort } from '../generated-recipes/model/recipe-filter.modal';
import { calculateAverage, toNumber } from '../utils/recipe.utils';

@Injectable({
  providedIn: 'root',
})
export class RecipeResultService {
  private readonly _recipes = signal<RecipeSearchResult[]>([]);
  readonly recipes = this._recipes.asReadonly(); // ALL SEARCH and GENERATED RECIPES BY SEARCH ENGINE
  private readonly _payload = signal<SearchForRecipePayload | null>(null);
  readonly payload = this._payload.asReadonly(); // BUILT PAYLOAD FROM SELECTED INGREDIENTS BY USER
  private readonly _activeFilter = signal<RecipeFilter>('all');
  readonly activeFilter = this._activeFilter.asReadonly();
  readonly recipeFilters = computed(() => {
    const recipes = this._recipes();
    return RECIPE_FILTERS.map(filter => ({
      ...filter,
      count: recipes.filter(recipe =>
        this.matchesFilter(recipe, filter.key)
      ).length
    }));
  });
  readonly calculateAverage = calculateAverage;
  readonly toNumber = toNumber;
  private readonly _activeSort = signal<RecipeSort>('bestMatch');
  readonly activeSort = this._activeSort.asReadonly();

  readonly filteredRecipes = computed<RecipeSearchResult[]>(() => { // FILTERED RECIPES 
    const recipes = this._recipes();
    const filter = this._activeFilter();
    const sort = this._activeSort();
    const filtered = recipes.filter(recipe =>
      this.matchesFilter(recipe, filter)
    );
    return this.sortRecipes(filtered, sort);
  });

  readonly recommendedRecipe =
    computed<RecipeSearchResult | null>(() => {
      const recipes = this._recipes();
      if (recipes.length === 0) { return null; }

      return recipes.reduce((best, current) =>
        Number(current.score) > Number(best.score)
          ? current
          : best
      );
    });

  // Automatically calculated statistics
  readonly recipeStats = computed<RecipeStat[]>(() => {
    const recipes = this._recipes();

    const avg = (
      selector: (r: RecipeSearchResult) =>
        string | number | null | undefined
    ) => Math.round(this.calculateAverage(recipes.map(selector)));

    return [
      { ...RECIPE_STATS.count, value: `${recipes.length}` },
      { ...RECIPE_STATS.time, value: `${avg(r => r.times?.totalMin)} min` },
      { ...RECIPE_STATS.protein, value: `${avg(r => r.nutrition?.protein)} g` },
      { ...RECIPE_STATS.calories, value: `${avg(r => r.nutrition?.kcal)} kcal` }
    ];
  });

  setRecipes(recipes: RecipeSearchResult[]): void {
    console.log('###--- res data: ', recipes)
    this._recipes.set(recipes);
    this.resetFilters();
  }

  setPayload(payload: SearchForRecipePayload): void {
    this._payload.set(payload);
  }

  setFilter(filter: RecipeFilter): void {
    this._activeFilter.set(filter);
  }

  setSort(sort: RecipeSort): void {
    this._activeSort.set(sort);
  }

  resetFilters(): void {
    this._activeFilter.set('all');
    this._activeSort.set('bestMatch');
  }

  clear(): void {
    this._recipes.set([]);
    this._payload.set(null);
    this.resetFilters();
  }

  private matchesFilter(recipe: RecipeSearchResult, filter: RecipeFilter): boolean {
    switch (filter) {
      case 'ready':
        return Number(recipe.missing_count) === 0;
      case 'quick':
        return (recipe.times?.totalMin ?? Infinity) <= 20;
      case 'highProtein':
        return (this.toNumber(recipe.nutrition?.protein) ?? 0) >= 30;
      case 'vegetarian':
        return recipe.vegetarian;
      case 'vegan':
        return recipe.vegan;
      default:
        return true;
    }
  }

  private sortRecipes(recipes: RecipeSearchResult[], sort: RecipeSort): RecipeSearchResult[] {
    return [...recipes].sort((a, b) => {
      switch (sort) {
        case 'shortestTime':
          return (a.times?.totalMin ?? Infinity)
            - (b.times?.totalMin ?? Infinity);

        case 'highestProtein':
          return (this.toNumber(b.nutrition?.protein) ?? -Infinity)
            - (this.toNumber(a.nutrition?.protein) ?? -Infinity);

        case 'lowestCalories':
          return (this.toNumber(a.nutrition?.kcal) ?? Infinity)
            - (this.toNumber(b.nutrition?.kcal) ?? Infinity);

        case 'bestMatch':
        default:
          return Number(b.score) - Number(a.score);
      }
    });
  }
}
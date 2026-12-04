import { RecipeResultService } from '@/app/services/recipe-result.service';
import { Component } from '@angular/core';
import { RECIPE_SORT_OPTIONS, RecipeFilter, RecipeSort } from '../model/recipe-filter.modal';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-match-recipes',
  templateUrl: './match-recipes.component.html',
  styleUrls: ['./match-recipes.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule
  ]
})
export class MatchRecipesComponent {
  readonly filters = this.recipeResultService.recipeFilters;
  readonly activeFilter = this.recipeResultService.activeFilter;
  readonly activeSort = this.recipeResultService.activeSort;
  readonly sortOptions = RECIPE_SORT_OPTIONS;

  constructor(
    private recipeResultService: RecipeResultService,
  ) { }

  onFilterClicked(filter: RecipeFilter): void {
    this.recipeResultService.setFilter(filter);
  }

  onSortChanged(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.recipeResultService.setSort(value as RecipeSort);
  }
}

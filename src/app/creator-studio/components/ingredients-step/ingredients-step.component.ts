import { IngredientOption } from '@/app/models/ingredient.model';
import { INGREDIENT_UNITS } from '@/app/models/recipe.model';
import { CreatorFormService, IngredientFormGroup } from '@/app/services/creator-form.service';
import { Component, computed, input, signal } from '@angular/core';
import { FormArray, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-ingredients-step',
  templateUrl: './ingredients-step.component.html',
  styleUrls: ['./ingredients-step.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    ReactiveFormsModule
  ],
})
export class IngredientsStepComponent {
  readonly ingredients = input.required<FormArray<IngredientFormGroup>>();
  readonly availableIngredients = input.required<readonly IngredientOption[]>();
  readonly searchTerm = signal('');
  readonly expandedIngredient = signal<IngredientFormGroup | null>(null);
  readonly units = INGREDIENT_UNITS;
  readonly searchResults = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return [];
    return this.availableIngredients()
      .filter(ingredient =>
        ingredient.name.toLowerCase().includes(term)
      )
      .slice(0, 8);
  });

  readonly ingredientNames = computed(() =>
    new Map(
      this.availableIngredients().map(ingredient => [
        ingredient.ingredientId,
        ingredient.name
      ])
    )
  );

  constructor(private readonly formService: CreatorFormService) {}

  addIngredient(ingredient: IngredientOption): void {
    if (this.isIngredientSelected(ingredient.ingredientId)) return;
    this.ingredients().push(
      this.formService.createIngredient({
        ingredientId: ingredient.ingredientId,
        name: ingredient.name
      })
    );
    this.ingredients().markAsDirty();
    this.searchTerm.set('');
  }

  removeIngredient(index: number): void {
    const ingredient = this.ingredients().at(index);
    if (this.expandedIngredient() === ingredient) {
      this.expandedIngredient.set(null);
    }
    this.ingredients().removeAt(index);
    this.ingredients().markAsDirty();
  }

  isIngredientSelected(id: number): boolean {
    return this.ingredients().controls.some(
      control => control.controls.ingredientId.value === id
    );
  }

  toggleNote(ingredient: IngredientFormGroup): void {
    this.expandedIngredient.update(current =>
      current === ingredient ? null : ingredient
    );
  }

  getIngredientName(id: number | null): string {
    if (id === null) return 'Unknown ingredient';
    return this.ingredientNames().get(id)
      ?? `Ingredient ${id}`;
  }
}
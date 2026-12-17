import { Injectable } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { SocialPlatform } from '../creator-studio/recipe-wizard.model';
import { RecipeIngredient } from '../models/recipe.model';

@Injectable({ providedIn: 'root' })
export class CreatorFormService {

  constructor(private fb: FormBuilder) { }

  createForm() {
    return this.fb.group({

      video: this.fb.nonNullable.group({
        platform: this.fb.control<SocialPlatform | null>(null, {
          validators: [Validators.required]
        }),
        videoUrl: ['', [
          Validators.required,
          Validators.pattern(/^https:\/\/\S+$/i)
        ]]
      }),

      details: this.fb.nonNullable.group({
        title: ['', [
          Validators.required,
          Validators.maxLength(100)
        ]],
        description: ['', [
          Validators.required,
          Validators.maxLength(500)
        ]],
        servings: [2, [
          Validators.required,
          Validators.min(1)
        ]],
        prepMin: [0, [
          Validators.required,
          Validators.min(0)
        ]],
        cookMin: [0, [
          Validators.required,
          Validators.min(0)
        ]],
        imageUrl: ['']
      }),

      ingredients: this.fb.array<IngredientFormGroup>([], {
        validators: [Validators.required]
      }),

      instructions: this.fb.array([this.createInstruction()], {
        validators: [Validators.required]
      }
      ),

      nutrition: this.fb.group({
        kcal: this.createNutritionControl(),
        protein: this.createNutritionControl(),
        fat: this.createNutritionControl(),
        carbs: this.createNutritionControl()
      })
    });
  }

  createIngredient(ingredient?: Partial<RecipeIngredient>) {
    return this.fb.nonNullable.group({

      ingredientId: this.fb.control<number | null>(
        ingredient?.ingredientId ?? null, {
        validators: [Validators.required]
      }
      ),

      name: this.fb.control<string | null>(ingredient?.name ?? null),
      isMain: [ingredient?.isMain ?? false],
      optional: [ingredient?.optional ?? false],
      qty: this.fb.control<number | null>(
        ingredient?.qty ?? null, {
        validators: [Validators.min(0.01)]
      }
      ),
      unit: [ingredient?.unit ?? 'g'],
      note: this.fb.control<string | null>(ingredient?.note ?? null),
      substitutes: this.fb.nonNullable.control<number[]>(
        ingredient?.substitutes ?? []
      )
    });
  }

  createInstruction() {
    return this.fb.nonNullable.control('', {
      validators: [Validators.required]
    });
  }

  private createNutritionControl() {
    return this.fb.control<number | null>(null, {
      validators: [Validators.min(0)]
    });
  }
}

export type IngredientFormGroup =
  ReturnType<CreatorFormService['createIngredient']>;

export type RecipeFormGroup =
  ReturnType<CreatorFormService['createForm']>;

export type RecipeFormValue =
  ReturnType<RecipeFormGroup['getRawValue']>;
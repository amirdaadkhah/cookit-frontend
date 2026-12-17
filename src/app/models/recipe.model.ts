import { RecipeSearchResult } from "../generated-recipes/model/generated-recipe.model";

export type RecipeCategory = 'dessert' | 'breakfast' | 'snack' | 'food' | 'drink' | 'salad' | 'dressing' | 'sauce' | 'soup';

export interface RecipeIngredient {
  ingredientId: number | null;
  name: string | null;
  isMain: boolean;
  optional: boolean;
  qty: number | null;
  unit: string;
  note: string | null;
  substitutes: number[];
}

export interface SubRecipe {
  subRecipeId: string | null;
  name: string | null;
  qty: number | null;
  unit: string;
  note: string | null;
}

export interface RecipePayload {
  title: string;
  category: string[];
  diet: {
    vegan: boolean;
    vegetarian: boolean;
  };
  isWarm: boolean;
  times: {
    prepMin: number | null;
    cookMin: number | null;
    totalMin: number | null;
  };
  nutrition: {
    portion: string | null;
    kcal: string | null;
    protein: string | null;
  };
  servings: number | null;
  ingredients: RecipeIngredient[];
  subRecipes: SubRecipe[];
  media: {
    instagram: string | null;
    tiktok: string | null;
    youtube: string | null;
    webpage: string | null;
  };
  tags: string[];
  origin: string | null;
  steps: string[];
  updatedAt: string;
}

export type ValidationResult = {
  message: string;
  color: 'warning' | 'danger' | 'success';
};

export interface RecipeFilter {
  category?: string;
  title?: string;
  maxCalories?: number;
  minProtein?: number;
  page?: number;
  limit?: number;
}

export interface RecipeResponse {
  recipes: RecipeSearchResult[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const INGREDIENT_UNITS = [
  'pcs',
  'g',
  'kg',
  'ml',
  'l',
  'tsp',
  'tbsp',
  'cup',
  'pinch'
] as const;
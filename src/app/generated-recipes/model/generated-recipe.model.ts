import { RecipeIngredient } from "@/app/models/recipe.model";

export interface RecipeSearchResult {
  recipe_id: string;
  title: string;
  category: string[];
  match_count: number;
  main_match_count: number;
  missing_count: number;
  score: number;
  nutrition: RecipeNutrition;
  tags: string[];
  times: RecipeCookingTimes;
  vegan: boolean;
  vegetarian: boolean;

  // Additional information for recipe cards
  imageUrl?: string;
  description?: string;
  servings?: number;
  rating?: number;
  reviewCount?: number;

  matchedIngredients?: RecipeIngredient[];
  missingIngredients?: RecipeIngredient[];
  highlights?: string[];
}

export interface RecipeStep {
  order: number;
  description: string;
}

export interface RecipeNutrition {
  kcal: number;
  portion: string;
  protein: number;
}

export interface RecipeCookingTimes {
  cookMin: number;
  prepMin: number;
  totalMin: number
}

export type RecipeDifficulty =
  | 'Easy'
  | 'Medium'
  | 'Hard';

export interface RecipeCardStat {
  icon: string;
  label: string;
  value: string;
}

export const RECIPE_CARD_STATS = {
  time: {
    icon: 'time-outline',
    label: 'Total time'
  },
  calories: {
    icon: 'flame-outline',
    label: 'Calories'
  },
  protein: {
    icon: 'fitness-outline',
    label: 'Protein'
  },
  servings: {
    icon: 'people-outline',
    label: 'Servings'
  }
} as const;
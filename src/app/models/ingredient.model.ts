export interface Ingredient {
  id: number;
  name: string;
  category: string;
  image: string;
  type?: string; // For meat: 'lamb', 'beef', etc.
  parts?: IngredientPart[]; // optional parts if this ingredient has sub-items
}

export interface IngredientPart {
  id: number;
  name: string;
  image: string;
}

export interface IngredientChip {
  name: string;
  icon: string;
}

export interface IngredientOption {
  ingredientId: number;
  name: string;
}
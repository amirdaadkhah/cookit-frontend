export type RecipeFilter =
    'ready'
  | 'all'
  | 'lowCal'
  | 'quick'
  | 'highProtein'
  | 'vegetarian'
  | 'vegan';

export type RecipeSort =
  | 'bestMatch'
  | 'shortestTime'
  | 'highestProtein'
  | 'lowestCalories';

export const RECIPE_FILTERS: {
  key: RecipeFilter;
  label: string;
}[] = [
  { key: 'all', label: 'All matches' },
  { key: 'lowCal', label: 'Low Calorie' },
  { key: 'quick', label: '20 min or less' },
  { key: 'highProtein', label: 'High protein' },
  { key: 'vegetarian', label: 'Vegetarian' },
  { key: 'vegan', label: 'Vegan' }
];

export const RECIPE_SORT_OPTIONS: {
  key: RecipeSort;
  label: string;
}[] = [
  { key: 'bestMatch', label: 'Best match' },
  { key: 'shortestTime', label: 'Shortest time' },
  { key: 'highestProtein', label: 'Highest protein' },
  { key: 'lowestCalories', label: 'Lowest calories' }
];
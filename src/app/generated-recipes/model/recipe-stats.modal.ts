export interface RecipeStat {
  icon: string;
  value: string;
  label: string;
}

export const RECIPE_STATS = {
  count: {
    icon: 'restaurant-outline',
    label: 'matched recipes'
  },
  time: {
    icon: 'time-outline',
    label: 'average cook time'
  },
  protein: {
    icon: 'flame-outline',
    label: 'average protein'
  },
  calories: {
    icon: 'nutrition-outline',
    label: 'average calories'
  }
} as const;
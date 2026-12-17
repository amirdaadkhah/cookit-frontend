export type RecipeWizardStep =
  | 'video'
  | 'details'
  | 'ingredients'
  | 'instructions'
  | 'nutrition'
  | 'review';

export interface WizardStep {
  key: RecipeWizardStep;
  label: string;
  icon: string;
}

export const RECIPE_WIZARD_STEPS: readonly WizardStep[] = [
  {
    key: 'video',
    label: 'Video',
    icon: 'videocam-outline'
  },
  {
    key: 'details',
    label: 'Details',
    icon: 'document-text-outline'
  },
  {
    key: 'ingredients',
    label: 'Ingredients',
    icon: 'nutrition-outline'
  },
  {
    key: 'instructions',
    label: 'Steps',
    icon: 'list-outline'
  },
  {
    key: 'nutrition',
    label: 'Nutrition',
    icon: 'flame-outline'
  },
  {
    key: 'review',
    label: 'Review',
    icon: 'checkmark-done-outline'
  }
];

export type SocialPlatform =
  | 'youtube'
  | 'instagram'
  | 'tiktok';

// RecipeIngredient
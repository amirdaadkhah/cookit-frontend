import { RecipeFormValue } from '@/app/services/creator-form.service';
import { Component, computed, input, output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RecipeWizardStep } from '../../recipe-wizard.model';

@Component({
  selector: 'app-review-step',
  templateUrl: './review-step.component.html',
  styleUrls: ['./review-step.component.scss'],
  standalone: true,
  imports: [
    IonicModule
  ]
})
export class ReviewStepComponent {
  readonly recipe = input.required<RecipeFormValue>();
  readonly editStep = output<RecipeWizardStep>();
  readonly totalTime = computed(() => {
    const details = this.recipe().details;
    return (details.prepMin ?? 0) +
      (details.cookMin ?? 0);
  });

  readonly platformIcon = computed(() => {
    switch (this.recipe().video.platform) {
      case 'youtube':
        return 'logo-youtube';

      case 'instagram':
        return 'logo-instagram';

      case 'tiktok':
        return 'logo-tiktok';

      default:
        return 'videocam-outline';
    }
  });

  readonly nutritionStats = computed(() => {
    const nutrition = this.recipe().nutrition;

    return [
      {
        label: 'Calories',
        value: nutrition.kcal,
        unit: 'kcal',
        icon: 'flame-outline'
      },
      {
        label: 'Protein',
        value: nutrition.protein,
        unit: 'g',
        icon: 'fitness-outline'
      },
      {
        label: 'Fat',
        value: nutrition.fat,
        unit: 'g',
        icon: 'water-outline'
      },
      {
        label: 'Carbs',
        value: nutrition.carbs,
        unit: 'g',
        icon: 'nutrition-outline'
      }
    ].filter(stat => stat.value != null);
  });
}

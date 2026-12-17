import { RecipeFormGroup } from '@/app/services/creator-form.service';
import { Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-nutrition-step',
  templateUrl: './nutrition-step.component.html',
  styleUrls: ['./nutrition-step.component.scss'],
  standalone: true,
    imports: [
      IonicModule,
      ReactiveFormsModule
    ]
})
export class NutritionStepComponent {
readonly group = input.required<RecipeFormGroup['controls']['nutrition']>();

  readonly fields = [
    {
      key: 'kcal',
      label: 'Calories',
      unit: 'kcal',
      icon: 'flame-outline'
    },
    {
      key: 'protein',
      label: 'Protein',
      unit: 'g',
      icon: 'fitness-outline'
    },
    {
      key: 'fat',
      label: 'Fat',
      unit: 'g',
      icon: 'water-outline'
    },
    {
      key: 'carbs',
      label: 'Carbs',
      unit: 'g',
      icon: 'nutrition-outline'
    }
  ] as const;
}
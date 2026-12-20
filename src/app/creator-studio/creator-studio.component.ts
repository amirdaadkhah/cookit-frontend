import { Component, OnInit, output, signal, Signal } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RecipeWizardController } from './recipe-wizard.controller';
import { WizardStepperComponent } from './components/wizard-stepper/wizard-stepper.component';
import { VideoStepComponent } from './components/video-step/video-step.component';
import { DetailsStepComponent } from './components/details-step/details-step.component';
import { IngredientsStepComponent } from './components/ingredients-step/ingredients-step.component';
import { InstructionsStepComponent } from './components/instructions-step/instructions-step.component';
import { NutritionStepComponent } from './components/nutrition-step/nutrition-step.component';
import { ReviewStepComponent } from './components/review-step/review-step.component';
import { RecipeWizardStep } from './recipe-wizard.model';
import { FooterComponent } from '../footer/footer.component';
import { IngredientService } from '../services/ingredient-service';
import { IngredientOption } from '../models/ingredient.model';
import { toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, map } from 'rxjs';

@Component({
  selector: 'app-creator-studio',
  templateUrl: './creator-studio.component.html',
  styleUrls: ['./creator-studio.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    WizardStepperComponent,
    VideoStepComponent,
    DetailsStepComponent,
    IngredientsStepComponent,
    InstructionsStepComponent,
    NutritionStepComponent,
    ReviewStepComponent,
    FooterComponent
  ],
  providers: [
    RecipeWizardController,
  ]
})
export class CreatorStudioComponent implements OnInit {
  readonly publishRequested = output<ReturnType<RecipeWizardController['getPayload']>>();
  readonly draftRequested = output<ReturnType<RecipeWizardController['getPayload']>>();
  readonly availableIngredients: Signal<IngredientOption[]>;
  readonly isPublishing = signal(false);
  readonly publishError = signal<string | null>(null);
  readonly publishSuccess = signal(false);
  
  constructor(
    public readonly controller: RecipeWizardController,
    private readonly ingredientService: IngredientService
  ) {
    this.availableIngredients = toSignal(
      combineLatest([
        this.ingredientService.ingredients$,
        this.ingredientService.generalIngredients$
      ]).pipe(
        map(([ingredients, generalIngredients]): IngredientOption[] =>
          [...ingredients, ...generalIngredients].flatMap(ingredient => [
            {
              ingredientId: ingredient.id,
              name: ingredient.name
            },
            ...(ingredient.parts ?? []).map(part => ({
              ingredientId: part.id,
              name: part.name
            }))
          ])
        )
      ),
      { initialValue: [] }
    );
  }

  ngOnInit(): void {
    this.ingredientService.loadIngredients();
  }

  editStep(step: RecipeWizardStep): void {
    const index = this.controller.steps.findIndex(
      item => item.key === step
    );

    if (index >= 0) {
      this.controller.goToStep(index);
    }
  }

  publish(): void {
    if (!this.controller.validateForm()) return;
    const payload = this.controller.getPayload();
    console.log(payload);
    // TODO: Send payload to API
  }

  saveDraft(): void {
    const payload = this.controller.getPayload();
    console.log(payload);
    // TODO: Save draft
  }
}

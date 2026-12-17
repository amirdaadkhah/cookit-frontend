import { computed, Injectable, Signal, signal } from "@angular/core";
import { RECIPE_WIZARD_STEPS } from "./recipe-wizard.model";
import { CreatorFormService, RecipeFormGroup, RecipeFormValue } from "../services/creator-form.service";
import { FormControlStatus } from "@angular/forms";
import { toSignal } from "@angular/core/rxjs-interop";
import { map } from "rxjs";


@Injectable()
export class RecipeWizardController {
  readonly form: RecipeFormGroup;
  readonly formStatus: Signal<FormControlStatus>;
  readonly recipe: Signal<RecipeFormValue>;
  readonly steps = RECIPE_WIZARD_STEPS; // Wizard steps
  private readonly _currentStep = signal(0);
  readonly currentStep = this._currentStep.asReadonly();
  // Computed
  readonly totalSteps = computed(() =>
    this.steps.length
  );
  readonly activeStep = computed(() =>
    this.steps[this.currentStep()]
  );
  readonly isFirstStep = computed(() =>
    this.currentStep() === 0
  );
  readonly isLastStep = computed(() =>
    this.currentStep() === this.totalSteps() - 1
  );
  readonly progress = computed(() =>
    Math.round(
      ((this.currentStep() + 1) / this.totalSteps()) * 100
    )
  );
  readonly isFormValid = computed(() =>
    this.formStatus() === 'VALID'
  );

  constructor(
    private readonly formService: CreatorFormService
  ) {
    this.form = this.formService.createForm();
    this.formStatus = toSignal(this.form.statusChanges, {
      initialValue: this.form.status
    });

    this.recipe = toSignal(this.form.valueChanges.pipe(
      map(() => this.form.getRawValue())
    ),
      { initialValue: this.form.getRawValue() }
    );
  }

  next(): void {
    if (this.isLastStep()) return;
    const control = this.getActiveControl();
    control.markAllAsTouched();
    if (control.invalid || control.pending) return;
    this._currentStep.update(step => step + 1);
  }

  back(): void {
    if (this.isFirstStep()) return;
    this._currentStep.update(step => step - 1);
  }

  goToStep(index: number): void {
    if (
      Number.isInteger(index) &&
      index >= 0 &&
      index <= this.currentStep()
    ) {
      this._currentStep.set(index);
    }
  }

  // Validation
  private getActiveControl() {
    const key = this.activeStep().key;
    return key === 'review' ? this.form : this.form.controls[key];
  }

  validateForm(): boolean {
    this.form.markAllAsTouched();
    return this.form.valid;
  }

  // Payload
  getPayload() {
    const {
      video,
      details,
      ingredients,
      instructions,
      nutrition
    } = this.form.getRawValue();

    return {
      title: details.title,
      description: details.description,
      servings: details.servings,
      imageUrl: details.imageUrl,
      times: {
        prepMin: details.prepMin,
        cookMin: details.cookMin,
        totalMin: details.prepMin + details.cookMin
      },
      ingredients,
      steps: instructions.map((description, index) => ({
        order: index + 1,
        description
      })),
      nutrition,
      video
    };
  }
}
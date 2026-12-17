import { CreatorFormService } from '@/app/services/creator-form.service';
import { Component, input, OnInit } from '@angular/core';
import { FormArray, FormControl, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-instructions-step',
  templateUrl: './instructions-step.component.html',
  styleUrls: ['./instructions-step.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    ReactiveFormsModule
  ]
})
export class InstructionsStepComponent {
  readonly instructions = input.required<FormArray<FormControl<string>>>();

  constructor(
    private readonly formService: CreatorFormService
  ) { }

  addStep(): void {
    this.instructions().push(
      this.formService.createInstruction()
    );
    this.instructions().markAsDirty();
  }

  removeStep(index: number): void {
    if (this.instructions().length <= 1) return;
    this.instructions().removeAt(index);
    this.instructions().markAsDirty();
  }

  moveStep(index: number, direction: -1 | 1): void {
    const instructions = this.instructions();
    const target = index + direction;

    if (target < 0 || target >= instructions.length) return;

    const control = instructions.at(index);
    instructions.removeAt(index, { emitEvent: false });
    instructions.insert(target, control, { emitEvent: false });
    instructions.updateValueAndValidity();
    instructions.markAsDirty();
  }
}
import { Component, input, output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { WizardStep } from '../../recipe-wizard.model';

@Component({
  selector: 'app-wizard-stepper',
  templateUrl: './wizard-stepper.component.html',
  styleUrls: ['./wizard-stepper.component.scss'],
  standalone: true,
  imports: [
    IonicModule
  ],
})
export class WizardStepperComponent {
  readonly steps = input.required<readonly WizardStep[]>();
  readonly currentStep = input(0);
  readonly stepClicked = output<number>();

  constructor() { }
}

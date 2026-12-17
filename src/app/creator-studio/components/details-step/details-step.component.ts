import { RecipeFormGroup } from '@/app/services/creator-form.service';
import { Component, input, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-details-step',
  templateUrl: './details-step.component.html',
  styleUrls: ['./details-step.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    ReactiveFormsModule
  ]
})
export class DetailsStepComponent {
  readonly group = input.required<RecipeFormGroup['controls']['details']>();

  constructor() { }
}

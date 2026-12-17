import { RecipeFormGroup } from '@/app/services/creator-form.service';
import { Component, input } from '@angular/core';
import { SocialPlatform } from '../../recipe-wizard.model';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-video-step',
  templateUrl: './video-step.component.html',
  styleUrls: ['./video-step.component.scss'],
  standalone: true,
    imports: [
      IonicModule,
      ReactiveFormsModule
    ]
})
export class VideoStepComponent {
  readonly group = input.required<RecipeFormGroup['controls']['video']>();

  readonly platforms = [
    {
      key: 'youtube',
      label: 'YouTube',
      icon: 'logo-youtube',
      color: '#ff0033'
    },
    {
      key: 'instagram',
      label: 'Instagram',
      icon: 'logo-instagram',
      color: '#d94683'
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      icon: 'logo-tiktok',
      color: '#183d2d'
    }
  ] as const;

  constructor() { }

  selectPlatform(platform: SocialPlatform): void {
    const control = this.group().controls.platform;
    control.setValue(platform);
    control.markAsDirty();
    control.markAsTouched();
  }
}

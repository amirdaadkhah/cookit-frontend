import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ReviewCardComponent } from './review-card/review-card.component';
import { Review } from './review.modal';

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    ReviewCardComponent
  ]
})
export class ReviewsComponent {

  readonly reviews: Review[] = [
    {
      id: 1,
      name: 'Priya Sharma',
      description: 'Home cook · mom of two',
      comment: 'I stopped panic-buying on a whim. MIXIWA tells me what I can actually make with the half-empty fridge I already own — and it’s genuinely delicious.',
      rating: 5,
      initials: 'PS',
      avatarColor: '#347453',
      highlighted: true
    },
    {
      id: 2,
      name: 'Elena Rodriguez',
      description: 'Marathoner · amateur foodie',
      comment: 'Nutrition info that doesn’t feel like homework. My macros finally make sense — and the smart swaps are spot on.',
      rating: 5,
      initials: 'ER',
      avatarColor: '#194A36'
    },
    {
      id: 3,
      name: 'Dr. Amara Okafor',
      description: 'Registered dietitian',
      comment: 'As a dietitian, I recommend MIXIWA without hesitation. Recipes are balanced, realistic, and actually tasty — a rare combo.',
      rating: 5,
      initials: 'AO',
      avatarColor: '#245C43'
    },
    {
      id: 4,
      name: 'Alex Morgan',
      description: 'Food lover · home cook',
      comment: 'The leftover remix is unreal. Last night’s roast became today’s grain bowl, and my wallet noticed.',
      rating: 5,
      initials: 'AM',
      avatarColor: '#E78B4D'
    },
    {
      id: 5,
      name: 'Dan & Jo Whitfield',
      description: 'Newlyweds · waste warriors',
      comment: 'We literally halved our trash bag size in the first month. The app pays for itself.',
      rating: 5,
      initials: 'DJ',
      avatarColor: '#ECAF45'
    },
    {
      id: 6,
      name: 'Sarah Mitchell',
      description: 'Busy parent · food enthusiast',
      comment: 'My kids now ask “what can we mix?” instead of “what’s for dinner?” That alone is worth it.',
      rating: 5,
      initials: 'SM',
      avatarColor: '#C7754D'
    }
  ];
  constructor() { }


}

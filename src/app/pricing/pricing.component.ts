import { Component, EventEmitter, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { BillingPeriod, PricingPlan } from './pricing.modal';
import { PricingCardComponent } from './pricing-card/pricing-card.component';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    PricingCardComponent
  ]
})
export class PricingComponent {
  billingPeriod: BillingPeriod = 'yearly';

  readonly plans: PricingPlan[] = [
    {
      id: 'starter',
      name: 'Starter',
      description: 'For curious cooks dipping a toe in.',
      monthlyPrice: 0,
      yearlyPrice: 0,
      features: [
        '3 smart recipe matches daily',
        'Pantry tracker (up to 20 items)',
        'Healthy community recipes',
        'Zero-waste basics'
      ],
      buttonText: 'Start free'
    },
    {
      id: 'pro',
      name: 'Pro',
      description: 'For everyday healthy cooks.',
      monthlyPrice: 8,
      yearlyPrice: 6,
      popular: true,
      features: [
        'Unlimited smart recipe matches',
        'Zero-Waste Mode + freshness alerts',
        'Full nutrition insights & swaps',
        'Voice-guided step-by-step cooking',
        'Offline cookbook'
      ],
      buttonText: 'Go Pro'
    },
    {
      id: 'family',
      name: 'Family',
      description: 'For households that cook together.',
      monthlyPrice: 12,
      yearlyPrice: 9,
      features: [
        'Everything in Pro',
        '6 profiles + kid-friendly picks',
        'Shared grocery lists',
        'Weekly meal planner'
      ],
      buttonText: 'Bring the family'
    }
  ];

  constructor() { }

  changeBilling(period: BillingPeriod): void {
    this.billingPeriod = period;
  }

  onSelectPlan(plan: PricingPlan): void {
    console.log({
      planId: plan.id,
      billingPeriod: this.billingPeriod,
      price: this.billingPeriod === 'yearly'
        ? plan.yearlyPrice
        : plan.monthlyPrice
    });

    // Navigate to registration or checkout.
  }
}

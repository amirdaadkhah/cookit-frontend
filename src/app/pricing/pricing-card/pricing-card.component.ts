import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { BillingPeriod, PricingPlan } from '../pricing.modal';

@Component({
  selector: 'app-pricing-card',
  templateUrl: './pricing-card.component.html',
  styleUrls: ['./pricing-card.component.scss'],
  standalone: true,
  imports: [
    IonicModule
  ]
})
export class PricingCardComponent {
  @Input({ required: true }) plan!: PricingPlan;
  @Input() billingPeriod: BillingPeriod = 'yearly';
  @Output() selectPlan = new EventEmitter<PricingPlan>();

  constructor() { }

  get price(): number {
    return this.billingPeriod === 'yearly'
      ? this.plan.yearlyPrice
      : this.plan.monthlyPrice;
  }

  get billingText(): string {
    if (this.price === 0) {
      return 'Free forever';
    }

    return this.billingPeriod === 'yearly'
      ? `$${this.price * 12} billed annually`
      : 'Billed monthly';
  }

  onSelectPlan(): void {
    this.selectPlan.emit(this.plan);
  }
}

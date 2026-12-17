import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { NutritionStepComponent } from './nutrition-step.component';

describe('NutritionStepComponent', () => {
  let component: NutritionStepComponent;
  let fixture: ComponentFixture<NutritionStepComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [NutritionStepComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NutritionStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

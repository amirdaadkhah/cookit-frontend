import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { IngredientsStepComponent } from './ingredients-step.component';

describe('IngredientsStepComponent', () => {
  let component: IngredientsStepComponent;
  let fixture: ComponentFixture<IngredientsStepComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [IngredientsStepComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IngredientsStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

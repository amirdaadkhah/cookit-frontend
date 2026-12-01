import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HowItWorksExampleComponent } from './how-it-works-example.component';

describe('HowItWorksExampleComponent', () => {
  let component: HowItWorksExampleComponent;
  let fixture: ComponentFixture<HowItWorksExampleComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [HowItWorksExampleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HowItWorksExampleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

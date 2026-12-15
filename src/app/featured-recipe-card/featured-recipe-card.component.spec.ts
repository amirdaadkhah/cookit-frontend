import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FeaturedRecipeCardComponent } from './featured-recipe-card.component';

describe('FeaturedRecipeCardComponent', () => {
  let component: FeaturedRecipeCardComponent;
  let fixture: ComponentFixture<FeaturedRecipeCardComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [FeaturedRecipeCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturedRecipeCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

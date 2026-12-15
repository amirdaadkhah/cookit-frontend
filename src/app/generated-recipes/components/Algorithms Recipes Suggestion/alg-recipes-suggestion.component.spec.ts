import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AlgRecipesSuggestionComponent } from './alg-recipes-suggestion.component';

describe('AlgRecipesSuggestionComponent', () => {
  let component: AlgRecipesSuggestionComponent;
  let fixture: ComponentFixture<AlgRecipesSuggestionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [AlgRecipesSuggestionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AlgRecipesSuggestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

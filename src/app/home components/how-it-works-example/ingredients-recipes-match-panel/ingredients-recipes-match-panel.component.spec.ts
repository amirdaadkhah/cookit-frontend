import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { IngredientsRecipesMatchPanelComponent } from './ingredients-recipes-match-panel.component';

describe('IngredientsRecipesMatchPanelComponent', () => {
  let component: IngredientsRecipesMatchPanelComponent;
  let fixture: ComponentFixture<IngredientsRecipesMatchPanelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [IngredientsRecipesMatchPanelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IngredientsRecipesMatchPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

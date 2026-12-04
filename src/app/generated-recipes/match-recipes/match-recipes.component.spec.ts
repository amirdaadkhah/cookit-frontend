import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { MatchRecipesComponent } from './match-recipes.component';

describe('MatchRecipesComponent', () => {
  let component: MatchRecipesComponent;
  let fixture: ComponentFixture<MatchRecipesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [MatchRecipesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MatchRecipesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

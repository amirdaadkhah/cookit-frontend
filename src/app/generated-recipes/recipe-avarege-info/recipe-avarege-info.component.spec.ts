import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RecipeAvaregeInfoComponent } from './recipe-avarege-info.component';

describe('RecipeAvaregeInfoComponent', () => {
  let component: RecipeAvaregeInfoComponent;
  let fixture: ComponentFixture<RecipeAvaregeInfoComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [RecipeAvaregeInfoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeAvaregeInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

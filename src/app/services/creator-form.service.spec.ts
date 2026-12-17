import { TestBed } from '@angular/core/testing';

import { CreatorFormService } from './creator-form.service';

describe('CreatorFormService', () => {
  let service: CreatorFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreatorFormService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

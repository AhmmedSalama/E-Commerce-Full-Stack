import { TestBed } from '@angular/core/testing';

import { HeroSettingsService } from './hero-settings.service';

describe('HeroSettingsService', () => {
  let service: HeroSettingsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HeroSettingsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

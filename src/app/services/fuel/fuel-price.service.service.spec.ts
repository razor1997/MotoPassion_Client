import { TestBed } from '@angular/core/testing';

import { FuelPriceServiceService } from './fuel-price.service.service';

describe('FuelPriceServiceService', () => {
  let service: FuelPriceServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FuelPriceServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

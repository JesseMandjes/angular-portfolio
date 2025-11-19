import { TestBed } from '@angular/core/testing';

import { ErfgoedDetailsService } from './order-details.service';

describe('OrderDetailsService', () => {
  let service: ErfgoedDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErfgoedDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

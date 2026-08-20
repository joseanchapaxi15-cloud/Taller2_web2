import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { inventarioGuard } from './inventario-guard';

describe('inventarioGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => inventarioGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});

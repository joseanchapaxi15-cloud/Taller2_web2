import { CanMatchFn } from '@angular/router';

export const inventarioGuard: CanMatchFn = (route, segments) => {
  return true;
};

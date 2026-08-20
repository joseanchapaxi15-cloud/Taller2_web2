import { CanDeactivateFn } from '@angular/router';

export const salirGuard: CanDeactivateFn<unknown> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  return true;
};

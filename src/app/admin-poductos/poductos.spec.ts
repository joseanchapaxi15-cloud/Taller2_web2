import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Poductos } from './poductos';

describe('Poductos', () => {
  let component: Poductos;
  let fixture: ComponentFixture<Poductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Poductos],
    }).compileComponents();

    fixture = TestBed.createComponent(Poductos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

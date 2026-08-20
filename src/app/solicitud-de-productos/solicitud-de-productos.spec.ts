import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitudDeProductos } from './solicitud-de-productos';

describe('SolicitudDeProductos', () => {
  let component: SolicitudDeProductos;
  let fixture: ComponentFixture<SolicitudDeProductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitudDeProductos],
    }).compileComponents();

    fixture = TestBed.createComponent(SolicitudDeProductos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActividadesProfesor } from './actividades-profesor';

describe('ActividadesProfesor', () => {
  let component: ActividadesProfesor;
  let fixture: ComponentFixture<ActividadesProfesor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActividadesProfesor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActividadesProfesor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

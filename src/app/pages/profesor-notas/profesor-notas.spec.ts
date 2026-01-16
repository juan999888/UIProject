import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfesorNotas } from './profesor-notas';

describe('ProfesorNotas', () => {
  let component: ProfesorNotas;
  let fixture: ComponentFixture<ProfesorNotas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfesorNotas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfesorNotas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

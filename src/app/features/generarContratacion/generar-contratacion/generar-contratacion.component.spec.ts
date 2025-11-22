import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerarContratacionComponent } from './generar-contratacion.component';

describe('GenerarContratacionComponent', () => {
  let component: GenerarContratacionComponent;
  let fixture: ComponentFixture<GenerarContratacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenerarContratacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenerarContratacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

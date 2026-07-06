import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaUsuariosComponentComponent } from './lista-usuarios.component';

describe('ListaUsuariosComponentComponent', () => {
  let component: ListaUsuariosComponentComponent;
  let fixture: ComponentFixture<ListaUsuariosComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaUsuariosComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaUsuariosComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

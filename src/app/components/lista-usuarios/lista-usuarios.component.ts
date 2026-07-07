import { Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuario.service';
import { UsuarioCardComponent } from '../usuario-card/usuario-card.component';

import { FormularioUsuarioComponent } from '../formulario-usuario/formulario-usuario.component';

import { signal } from '@angular/core';

import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [UsuarioCardComponent, FormularioUsuarioComponent],
  templateUrl: './lista-usuarios.component.html',
  styleUrl: './lista-usuarios.component.css'
})
export class ListaUsuariosComponent implements OnInit {

  private usuarioService = inject(UsuarioService);
  usuarios = this.usuarioService.usuarios;
  usuarioSeleccionado = signal<Usuario | null>(null);

  ngOnInit(): void {
    this.usuarioService.obtenerUsuarios();
  }

  eliminarUsuario(id: number): void {
    this.usuarioService.eliminarUsuario(id);
  }

  editarUsuario(usuario: Usuario): void {

  this.usuarioSeleccionado.set(usuario);

}
}



import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { UsuarioService } from '../../services/usuario.service';
import { UsuarioCardComponent } from '../usuario-card/usuario-card.component';

import { FormularioUsuarioComponent } from '../formulario-usuario/formulario-usuario.component';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [UsuarioCardComponent, FormularioUsuarioComponent, MatFormFieldModule, MatInputModule],
  templateUrl: './lista-usuarios.component.html',
  styleUrl: './lista-usuarios.component.css'
})
export class ListaUsuariosComponent implements OnInit {

  private usuarioService = inject(UsuarioService);
  usuarios = this.usuarioService.usuarios;
  usuarioSeleccionado = signal<Usuario | null>(null);

  textoBusqueda = signal('');
  usuariosFiltrados = computed(() => {

    const texto = this.textoBusqueda().toLowerCase();

    return this.usuarioService.usuarios().filter(usuario =>
      usuario.nombre.toLowerCase().includes(texto) ||
      usuario.correo.toLowerCase().includes(texto)
    );

  });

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



import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { UsuarioService } from '../../services/usuario.service';
import { UsuarioCardComponent } from '../usuario-card/usuario-card.component';

import { FormularioUsuarioComponent } from '../formulario-usuario/formulario-usuario.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [UsuarioCardComponent, FormularioUsuarioComponent, MatFormFieldModule, MatInputModule, MatProgressBarModule, MatButtonModule, MatIconModule],
  templateUrl: './lista-usuarios.component.html',
  styleUrl: './lista-usuarios.component.css'
})
export class ListaUsuariosComponent implements OnInit {

  usuarioService = inject(UsuarioService);
  usuarios = this.usuarioService.usuarios;
  usuarioSeleccionado = signal<Usuario | null>(null);
  mostrarFormulario = signal(false);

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

  nuevoUsuario(): void {
    this.usuarioSeleccionado.set(null);
    this.mostrarFormulario.set(true);
  }

  editarUsuario(usuario: Usuario): void {

    this.usuarioSeleccionado.set(usuario);
    this.mostrarFormulario.set(true);

  }

  cerrarFormulario(): void {
    this.usuarioSeleccionado.set(null);
    this.mostrarFormulario.set(false);
  }
}



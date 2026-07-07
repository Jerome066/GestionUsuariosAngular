import { Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuario.service';
import { UsuarioCardComponent } from '../usuario-card/usuario-card.component';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [UsuarioCardComponent],
  templateUrl: './lista-usuarios.component.html',
  styleUrl: './lista-usuarios.component.css'
})
export class ListaUsuariosComponent implements OnInit {

  private usuarioService = inject(UsuarioService);

  usuarios = this.usuarioService.usuarios;

  ngOnInit(): void {
    this.usuarioService.obtenerUsuarios();

  }

  eliminarUsuario(id: number): void {
    this.usuarioService.eliminarUsuario(id);
  }
}



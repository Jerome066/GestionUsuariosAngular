import { Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [],
  templateUrl: './lista-usuarios.component.html',
  styleUrl: './lista-usuarios.component.css'
})
export class ListaUsuariosComponent implements OnInit {

  private usuarioService = inject(UsuarioService);
  
  usuarios = this.usuarioService.usuarios;

  ngOnInit(): void {
    this.usuarioService.obtenerUsuarios();
  }
}



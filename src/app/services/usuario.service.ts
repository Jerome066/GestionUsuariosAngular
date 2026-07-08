import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario.model';


@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private http = inject(HttpClient);
  private api = 'https://jsonplaceholder.typicode.com/users';

  loading = signal(false);

  usuarios = signal<Usuario[]>([]);


  constructor() {

  }

  obtenerUsuarios(): void {
    this.loading.set(true);

    this.http.get<any[]>(this.api)
      .subscribe({

        next: datos => {

          const usuarios = datos.map(usuario => ({
            id: usuario.id,
            nombre: usuario.name,
            correo: usuario.email,
            activo: true
          }));

          this.usuarios.set(usuarios);

          this.loading.set(false);

        },

        error: error => {

          console.error(error);

          this.loading.set(false);

        }

      });
  }

  eliminarUsuario(id: number): void {

    this.usuarios.update(usuarios =>
      usuarios.filter(usuario => usuario.id !== id)
    );

  }

  agregarUsuario(usuario: Usuario): void {

    this.usuarios.update(usuarios => [
      ...usuarios,
      usuario
    ]);

  }

  actualizarUsuario(usuarioActualizado: Usuario): void {

    this.usuarios.update(usuarios =>
      usuarios.map(usuario =>
        usuario.id === usuarioActualizado.id
          ? usuarioActualizado
          : usuario
      )
    );

  }
}

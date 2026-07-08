import { Component, inject, input, effect, output } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';

import { MatFormFieldModule } from '@angular/material/form-field';

import { UsuarioService } from '../../services/usuario.service';

import { Usuario } from '../../models/usuario.model';

import { FormGroupDirective } from '@angular/forms';
import { viewChild } from '@angular/core';


@Component({
  selector: 'app-formulario-usuario',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule
  ],
  templateUrl: './formulario-usuario.component.html',
  styleUrl: './formulario-usuario.component.css'
})

export class FormularioUsuarioComponent {

  formDirective = viewChild(FormGroupDirective);

  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioService);

  usuarioEditar = input<Usuario | null>(null);
  guardado = output<void>();

  usuarioActual: Usuario | null = null;

  formulario = this.fb.group({
    nombre: ['', Validators.required],
    correo: ['',
      [
        Validators.required,
        Validators.email
      ]
    ],
    activo: [true]
  });

  constructor() {

    effect(() => {

      const usuario = this.usuarioEditar();
      this.usuarioActual = usuario;
      if (!usuario) {
        this.formulario.reset({
          activo: true
        });
        return;
      }

      this.formulario.patchValue({
        nombre: usuario.nombre,
        correo: usuario.correo,
        activo: usuario.activo
      });

    });

  }

  guardarUsuario(): void {

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const usuario: Usuario = {
      id: this.usuarioActual?.id ?? Date.now(),
      nombre: this.formulario.value.nombre!,
      correo: this.formulario.value.correo!,
      activo: this.formulario.value.activo!
    };

    if (this.usuarioActual) {
      this.usuarioService.actualizarUsuario(usuario);
    } else {
      this.usuarioService.agregarUsuario(usuario);
    }

    // this.formulario.reset({
    //   activo: true
    // });

    // this.usuarioActual = null;

    this.formDirective()?.resetForm({
      activo: true
    });

    this.usuarioActual = null;
    this.guardado.emit();
  }


}

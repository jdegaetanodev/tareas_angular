import { Component, EventEmitter, input, Input, Output } from '@angular/core';
import { USUARIOS_FALSOS } from '../usuarios-falsos';

/*
type Usuario = {
  id: string;
  avatar: string;
  nombre: string;
};

interface Usuario {
  id: string;
  avatar: string;
  nombre: string;
}
*/

@Component({
  selector: 'app-usuario',
  standalone: true,
  templateUrl: './usuario.component.html',
  styleUrl: './usuario.component.css',
})
export class UsuarioComponent {

  //@Input({ required: true }) usuario!: Usuario;

  @Input({ required: true }) id!: string;
  @Input({ required: true }) avatar!: string;
  @Input({ required: true }) nombre!: string;

  @Output() seleccion = new EventEmitter<string>();

  // Usando Signals
  //avatar = input.required<string>();
  //nombre = input.required<string>();

  get rutaImagen() {
    return 'assets/usuarios/' + this.avatar;
  }

  alSeleccionarUsuario() {
    this.seleccion.emit(this.id);
  }
}

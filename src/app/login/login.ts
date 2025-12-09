import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  usuario: string = '';
  password: string = '';

  constructor(private router: Router) {}

  validar() {
    try {
      if (!this.usuario || !this.password) {
        alert('Completa todos los campos');
        return;
      }

      const valido =
        this.usuario === 'Mariano' && this.password === '12345';

      if (valido) {
        alert(
          'Bienvenido ' +
            this.usuario +
            '. El usuario y contraseña ingresados son correctos'
        );
        // Navega a la ruta de formulario
        this.router.navigate(['/formulario']);
      } else {
        alert(
          'Contraseña incorrecta. Ingresa tu usuario y contraseña nuevamente'
        );
      }
    } catch (error) {
      console.error('Error en validar():', error);
      alert('Ocurrió un error en el login. Revisa la consola.');
    }
  }
}

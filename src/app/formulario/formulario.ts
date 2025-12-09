import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  fecha: string;
  nombre: string;
  idProyecto: string;
  comentarios: string;
  status: string;
}

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.html',
  styleUrls: ['./formulario.css'],
})
export class FormularioComponent {
  id: string = '';
  titulo: string = '';
  descripcion: string = '';
  fecha: string = '';
  nombre: string = '';
  idProyecto: string = '';
  comentariosIniciales: string = '';
  statusAlta: string = 'Por hacer';

  tareas: Tarea[] = [
    {
      id: 1,
      titulo: 'Tarea 1',
      descripcion: 'Realizar tarea',
      fecha: '2025-11-22',
      nombre: 'Mariano',
      idProyecto: '1 - M',
      comentarios: 'Terminar para el fin',
      status: 'Por hacer',
    },
  ];

  selectedTaskIndex: number | null = null;
  editableStatus: string = '';
  nuevoComentario: string = '';

  statusFilter: string = 'Todos';

  ESTATUS_OPCIONES: string[] = [
    'Por hacer',
    'En progreso',
    'Rechazado',
    'Cancelado',
    'Cerrado',
    'En pruebas de calidad',
    'En validación por el usuario',
    'En proceso de liberación',
  ];

  registrar() {
    try {
      if (
        !this.id ||
        !this.titulo ||
        !this.descripcion ||
        !this.fecha ||
        !this.nombre ||
        !this.idProyecto ||
        !this.statusAlta
      ) {
        alert(
          'Campos incompletos. No dejes ningún campo del formulario vacío antes de registrar la tarea.'
        );
        return;
      }

      const idNum = Number(this.id);

    if (isNaN(idNum) || idNum <= 0) {
      alert('El ID debe ser un número mayor a 0');
      return;
    }


      const nueva: Tarea = {
        id: Number(this.id),
        titulo: this.titulo,
        descripcion: this.descripcion,
        fecha: this.fecha,
        nombre: this.nombre,
        idProyecto: this.idProyecto,
        comentarios: this.comentariosIniciales || '',
        status: this.statusAlta,
      };

      this.tareas.push(nueva);
      this.limpiarFormulario();
    } catch (err) {
      console.error('Error registrando tarea:', err);
      alert('Ocurrió un error al registrar la tarea.');
    }
  }

  limpiarFormulario() {
    this.id = '';
    this.titulo = '';
    this.descripcion = '';
    this.fecha = '';
    this.nombre = '';
    this.idProyecto = '';
    this.comentariosIniciales = '';
    this.statusAlta = 'Por hacer';
  }

  limpiarTabla() {
    try {
      this.tareas = [];
      this.selectedTaskIndex = null;
      this.editableStatus = '';
      this.nuevoComentario = '';
    } catch (err) {
      console.error('Error limpiando tabla:', err);
    }
  }

  seleccionar(index: number) {
    try {
      this.selectedTaskIndex = index;
      const t = this.tareas[index];
      this.editableStatus = t.status;
      this.nuevoComentario = '';
    } catch (err) {
      console.error('Error al seleccionar tarea:', err);
    }
  }

  actualizarTarea() {
    try {  if (this.selectedTaskIndex === null) {  alert(
          'Selecciona una tarea dando doble clic en la tabla para poder actualizarla.');
        return;}
      const t = this.tareas[this.selectedTaskIndex];
      t.status = this.editableStatus;
      if (this.nuevoComentario.trim() !== '') {
        const fecha = new Date();
        const timestamp = fecha.toLocaleString();
        const comentarioFormateado = `[${timestamp}] ${this.nuevoComentario.trim()}`;
        t.comentarios = t.comentarios
          ? `${t.comentarios} | ${comentarioFormateado}`
          : comentarioFormateado;
        this.nuevoComentario = '';  }
      alert('Tarea actualizada correctamente.');
    this.selectedTaskIndex = null;  
    this.editableStatus = '';
    this.nuevoComentario = '';
    } catch (err) {
      console.error('Error al actualizar tarea:', err);
      alert('Ocurrió un error al actualizar la tarea.');} }

  get listaFiltrada(): Tarea[] {
    try {
      if (this.statusFilter === 'Todos') {
        return this.tareas;
      }
      return this.tareas.filter((t) => t.status === this.statusFilter);
    } catch (err) {
      console.error('Error en filtro:', err);
      return this.tareas;
    }
  }

  get tareaSeleccionada(): Tarea | null {
    if (this.selectedTaskIndex === null) return null;
    return this.tareas[this.selectedTaskIndex] ?? null;
  }
}



import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// Angular Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-ideas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule
  ],
 @Component({
  selector: 'app-ideas',
  standalone: true,
  imports: [
    // ... tus imports de material ...
  ],
  templateUrl: './ideas.html',       
  styleUrls: ['./ideas.css']         
})
})
export class IdeasComponent implements OnInit {
  // Arreglo local para renderizar tus tarjetas
  ideas: any[] = [];

  // Objeto enlazado al formulario de creación
  nuevaIdea = {
    titulo: '',
    categoria: '',
    descripcion: ''
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Aquí llamarás a tu servicio cuando cargue la página:
    // this.ideaService.getIdeas().subscribe(res => this.ideas = res);
    
    // Lista "quemada" temporal por si ocupas probar el diseño visual rápido:
    this.ideas = [
      { id: '1', titulo: 'Hacer el backend auth', categoria: 'Examen', descripcion: 'Terminar los servicios de JWT y Firestore antes de las 9.' },
      { id: '2', titulo: 'Comprar café', categoria: 'Personal', descripcion: 'Se necesita energía para programar en Angular 21.' }
    ];
  }

  crearIdea() {
    if (!this.nuevaIdea.titulo || !this.nuevaIdea.descripcion) return;

    // Simulación de agregar a la lista inmediatamente sin recargar
    const nuevaConId = { id: Date.now().toString(), ...this.nuevaIdea };
    this.ideas = [...this.ideas, nuevaConId];

    // Limpiar el formulario
    this.nuevaIdea = { titulo: '', categoria: '', descripcion: '' };
  }

  logout() {
    localStorage.removeItem('token'); // Elimina el JWT
    this.router.navigate(['/login']);  // Redirige
  }
}
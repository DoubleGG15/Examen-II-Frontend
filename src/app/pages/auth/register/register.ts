import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import {AuthService} from '../../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  // Asegúrate de que sea pública (por defecto en TS lo es si no lleva "private")
  registerForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    edad: ['', [Validators.required, Validators.min(1)]],
    numeroIdentidad: ['', [Validators.required, Validators.minLength(13)]],
    telefono: ['', Validators.required],
    rol: ['usuario']
  });

  onSubmit() {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: (response) => {
          console.log('Usuario registrado con éxito', response);
          alert('¡Registro exitoso! Ya puedes iniciar sesión.');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('Error al registrar', err);
          alert('Error: ' + (err.error?.message || 'No se pudo conectar con el servidor'));
        }
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }}

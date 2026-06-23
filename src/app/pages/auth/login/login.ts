import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

// 🚀 IMPORTACIONES DE MATERIAL AGREGADAS PARA EL FORMULARIO BONITO
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,      
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: (response) => {
          // Guardamos el token en el almacenamiento del navegador
          localStorage.setItem('token', response.token);
          console.log('Login exitoso');
          
          // 🚀 CORREGIDO: Redirigimos a la pantalla de ideas del examen
          this.router.navigate(['/ideas']);
        },
        error: (err) => {
          console.error('Error al iniciar sesión', err);
          alert('Error: ' + (err.error?.message || 'Credenciales incorrectas'));
        }
      });
    }
    else {
      this.loginForm.markAllAsTouched();
    }
  }
}
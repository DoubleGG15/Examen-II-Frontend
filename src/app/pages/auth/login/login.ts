import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {
  private readonly fb=inject(FormBuilder);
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
          // Redirigimos al catálogo (que crearemos en el Escenario 2)
          this.router.navigate(['/libros']);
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

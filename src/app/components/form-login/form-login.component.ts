import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-form-login',
  templateUrl: './form-login.component.html',
  styleUrls: ['./form-login.component.css']
})
export class FormLoginComponent {
  loginData = {
    email: '',
    password: ''
  };

  isSubmitting = false;

  constructor(
    private toastr: ToastrService,
    private router: Router
  ) {}

  onSubmit(form: NgForm): void {
    if (form.valid) {
      this.isSubmitting = true;
      
      // Simular proceso de login
      console.log('Datos de login:', this.loginData);
      
      // Simular validación de credenciales
      setTimeout(() => {
        this.isSubmitting = false;
        
        // Simular diferentes escenarios
        if (this.loginData.email === 'admin@mybooks.com' && this.loginData.password === '123456') {
          this.toastr.success('¡Bienvenido a MyBooks!', 'Login exitoso');
          form.resetForm();
          this.loginData = { email: '', password: '' };
          this.router.navigate(['/books']);
        } else {
          this.toastr.error('Credenciales incorrectas', 'Error de login');
        }
      }, 1000);
    } else {
      // Marcar todos los campos como touched para mostrar errores
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      this.toastr.warning('Por favor, completa todos los campos correctamente', 'Formulario inválido');
    }
  }
}

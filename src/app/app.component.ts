import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  formulario: FormGroup;
  datosRegistrados: any = null; 
  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      edad: ['', [Validators.required, Validators.min(19)]],
      telefono: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  registrar() {
    if (this.formulario.valid) {
      this.datosRegistrados = this.formulario.value; 
      console.log("Datos registrados:", this.datosRegistrados); 
    }
  }
}

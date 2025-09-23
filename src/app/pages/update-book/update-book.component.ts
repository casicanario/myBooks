import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BooksService } from '../../shared/services/books.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'update-book',
  templateUrl: './update-book.component.html',
  styleUrls: ['./update-book.component.css']
})
export class UpdateBookComponent implements OnInit {
  updateBookForm: FormGroup;
  bookId: number | null = null;
  isLoading: boolean = false;

  genres: string[] = [
    'Ficción',
    'No ficción',
    'Misterio',
    'Romance',
    'Ciencia ficción',
    'Fantasía',
    'Biografía',
    'Historia',
    'Autoayuda',
    'Tecnología',
    'Aventura',
    'Terror'
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private booksService: BooksService,
    private toastr: ToastrService
  ) {
    this.updateBookForm = this.createForm();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.bookId = +params['id'];
      if (this.bookId) {
        this.loadBook();
      } else {
        this.toastr.error('ID de libro no válido', 'Error');
        this.router.navigate(['/books']);
      }
    });
  }

  createForm(): FormGroup {
    return this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      author: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      genre: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0.01), Validators.max(9999.99)]],
      description: ['', [Validators.maxLength(500)]],
      image: ['', [Validators.pattern('https?://.+')]],
      isbn: ['', [Validators.pattern('^[0-9-]{10,17}$')]],
      publishedDate: [''],
      pages: ['', [Validators.min(1), Validators.max(9999)]]
    });
  }

  loadBook(): void {
    if (this.bookId === null) return;
    
    this.isLoading = true;
    this.booksService.getOne$(this.bookId).subscribe({
      next: (book) => {
        if (book) {
          this.updateBookForm.patchValue(book);
          this.isLoading = false;
        } else {
          this.toastr.error('Libro no encontrado', 'Error');
          this.router.navigate(['/books']);
        }
      },
      error: (error) => {
        console.error('Error loading book:', error);
        this.toastr.error('Error al cargar el libro', 'Error');
        this.router.navigate(['/books']);
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.updateBookForm.valid && this.bookId !== null) {
      this.isLoading = true;
      
      const bookData: Book = {
        id: this.bookId,
        ...this.updateBookForm.value
      };

      this.booksService.edit$(bookData).subscribe({
        next: (success) => {
          if (success) {
            this.toastr.success('Libro actualizado exitosamente', '¡Éxito!');
            this.router.navigate(['/books']);
          } else {
            this.toastr.error('No se pudo actualizar el libro', 'Error');
          }
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error updating book:', error);
          this.toastr.error('Error al actualizar el libro', 'Error');
          this.isLoading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
      this.toastr.warning('Por favor, completa todos los campos requeridos', 'Formulario incompleto');
    }
  }

  onCancel(): void {
    this.router.navigate(['/books']);
  }

  // Métodos de utilidad para el formulario
  isFieldInvalid(fieldName: string): boolean {
    const field = this.updateBookForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.updateBookForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return `${this.getFieldLabel(fieldName)} es requerido`;
      if (field.errors['minlength']) return `${this.getFieldLabel(fieldName)} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      if (field.errors['maxlength']) return `${this.getFieldLabel(fieldName)} no puede exceder ${field.errors['maxlength'].requiredLength} caracteres`;
      if (field.errors['min']) return `${this.getFieldLabel(fieldName)} debe ser mayor a ${field.errors['min'].min}`;
      if (field.errors['max']) return `${this.getFieldLabel(fieldName)} debe ser menor a ${field.errors['max'].max}`;
      if (field.errors['pattern']) return `${this.getFieldLabel(fieldName)} tiene un formato inválido`;
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      title: 'Título',
      author: 'Autor',
      genre: 'Género',
      price: 'Precio',
      description: 'Descripción',
      image: 'URL de imagen',
      isbn: 'ISBN',
      publishedDate: 'Fecha de publicación',
      pages: 'Número de páginas'
    };
    return labels[fieldName] || fieldName;
  }

  private markFormGroupTouched(): void {
    Object.keys(this.updateBookForm.controls).forEach(key => {
      const control = this.updateBookForm.get(key);
      control?.markAsTouched();
    });
  }
}

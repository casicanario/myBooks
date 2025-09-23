import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BooksService } from '../../shared/services/books.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent implements OnInit {
  addBookForm!: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private booksService: BooksService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.addBookForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      author: ['', [Validators.required, Validators.minLength(2)]],
      genre: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      description: [''],
      isbn: [''],
      pages: ['', Validators.min(1)]
    });
  }

  onSubmit(): void {
    if (this.addBookForm.valid) {
      this.isSubmitting = true;
      
      const bookData: Omit<Book, 'id'> = {
        ...this.addBookForm.value,
        price: parseFloat(this.addBookForm.value.price),
        pages: this.addBookForm.value.pages ? parseInt(this.addBookForm.value.pages) : undefined
      };

      setTimeout(() => {
        this.booksService.add(bookData);
        this.toastr.success('Libro añadido correctamente', 'Éxito');
        this.router.navigate(['/books']);
        this.isSubmitting = false;
      }, 500);
    } else {
      this.markFormGroupTouched();
      this.toastr.error('Por favor, completa todos los campos obligatorios', 'Error');
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.addBookForm.controls).forEach(key => {
      this.addBookForm.get(key)?.markAsTouched();
    });
  }

  onCancel(): void {
    this.router.navigate(['/books']);
  }
}

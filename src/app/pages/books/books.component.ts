import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil } from 'rxjs';
import { BooksService } from '../../shared/services/books.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-books',
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.css']
})
export class BooksComponent implements OnInit, OnDestroy {
  books: Book[] = [];
  filteredBooks: Book[] = [];
  searchTerm: string = '';
  isLoading: boolean = true;
  private destroy$ = new Subject<void>();

  constructor(
    private booksService: BooksService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadBooks();
    this.toastr.info('Gestiona tu biblioteca personal', 'Página de Libros');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadBooks(): void {
    this.isLoading = true;
    this.booksService.getAll$()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (books) => {
          this.books = books;
          this.filteredBooks = [...books];
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading books:', error);
          this.toastr.error('Error al cargar los libros', 'Error');
          this.isLoading = false;
        }
      });
  }

  addBook(): void {
    this.router.navigate(['/add-book']);
  }

  editBook(book: Book): void {
    this.router.navigate(['/update-book', book.id]);
  }

  deleteBook(book: Book): void {
    if (confirm(`¿Estás seguro de que quieres eliminar "${book.title}"?`)) {
      const success = this.booksService.delete(book.id);
      if (success) {
        this.toastr.success(`Libro "${book.title}" eliminado exitosamente`, 'Libro Eliminado');
      } else {
        this.toastr.error('No se pudo eliminar el libro', 'Error');
      }
    }
  }

  searchBooks(): void {
    if (this.searchTerm.trim()) {
      this.filteredBooks = this.booksService.search(this.searchTerm);
      if (this.filteredBooks.length > 0) {
        this.toastr.success(`Se encontraron ${this.filteredBooks.length} libro(s)`, 'Búsqueda Exitosa');
      } else {
        this.toastr.warning(`No se encontraron libros con: "${this.searchTerm}"`, 'Sin Resultados');
      }
    } else {
      this.filteredBooks = [...this.books];
      this.toastr.info('Mostrando todos los libros', 'Búsqueda Limpiada');
    }
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredBooks = [...this.books];
    this.toastr.info('Búsqueda limpiada', 'Filtros Removidos');
  }

  onSearchInput(): void {
    if (this.searchTerm.trim() === '') {
      this.filteredBooks = [...this.books];
    }
  }

  viewBook(book: Book): void {
    this.toastr.info(`Mostrando detalles de "${book.title}"`, 'Vista de Libro');
    // Aquí podrías navegar a una página de detalles del libro si existiera
  }
}

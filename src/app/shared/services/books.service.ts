import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Book } from '../../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BooksService {
  private booksSubject = new BehaviorSubject<Book[]>(this.getInitialBooks());
  public books$ = this.booksSubject.asObservable();

  constructor() {}

  // Obtener todos los libros
  getAll(): Book[] {
    return this.booksSubject.value;
  }

  // Obtener todos los libros como Observable
  getAll$(): Observable<Book[]> {
    return this.books$;
  }

  // Obtener un libro por ID
  getOne(id: number): Book | undefined {
    return this.booksSubject.value.find(book => book.id === id);
  }

  // Obtener un libro por ID como Observable
  getOne$(id: number): Observable<Book | undefined> {
    return new Observable(observer => {
      const book = this.booksSubject.value.find(book => book.id === id);
      observer.next(book);
      observer.complete();
    });
  }

  // Añadir un nuevo libro
  add(book: Omit<Book, 'id'>): void {
    const currentBooks = this.booksSubject.value;
    const newId = Math.max(...currentBooks.map(b => b.id), 0) + 1;
    const newBook: Book = { ...book, id: newId };
    
    this.booksSubject.next([...currentBooks, newBook]);
    this.saveToLocalStorage();
  }

  // Editar un libro existente
  edit(book: Book): boolean {
    const currentBooks = this.booksSubject.value;
    const index = currentBooks.findIndex(b => b.id === book.id);
    
    if (index !== -1) {
      currentBooks[index] = { ...book };
      this.booksSubject.next([...currentBooks]);
      this.saveToLocalStorage();
      return true;
    }
    return false;
  }

  // Editar un libro existente como Observable
  edit$(book: Book): Observable<boolean> {
    return new Observable(observer => {
      const success = this.edit(book);
      observer.next(success);
      observer.complete();
    });
  }

  // Eliminar un libro
  delete(id: number): boolean {
    const currentBooks = this.booksSubject.value;
    const filteredBooks = currentBooks.filter(book => book.id !== id);
    
    if (filteredBooks.length !== currentBooks.length) {
      this.booksSubject.next(filteredBooks);
      this.saveToLocalStorage();
      return true;
    }
    return false;
  }

  // Buscar libros por título o autor
  search(query: string): Book[] {
    if (!query.trim()) {
      return this.booksSubject.value;
    }
    
    const searchTerm = query.toLowerCase();
    return this.booksSubject.value.filter(book => 
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm) ||
      book.genre.toLowerCase().includes(searchTerm)
    );
  }

  // Guardar en localStorage
  private saveToLocalStorage(): void {
    localStorage.setItem('mybooks_data', JSON.stringify(this.booksSubject.value));
  }

  // Cargar desde localStorage o datos iniciales
  private getInitialBooks(): Book[] {
    const saved = localStorage.getItem('mybooks_data');
    if (saved) {
      return JSON.parse(saved);
    }

    return [
      {
        id: 1,
        title: 'El Principito',
        author: 'Antoine de Saint-Exupéry',
        genre: 'Fábula',
        price: 12.99,
        description: 'Una hermosa historia sobre la amistad, el amor y la pérdida.',
        image: '/assets/images/principito.jpg',
        isbn: '978-0156012195',
        pages: 96
      },
      {
        id: 2,
        title: 'El Poder',
        author: 'Naomi Alderman',
        genre: 'Ciencia Ficción',
        price: 9.99,
        description: 'Una novela distópica sobre el poder y la sociedad.',
        image: '/assets/images/poder.jpg',
        isbn: '978-0316547611',
        pages: 432
      },
      {
        id: 3,
        title: 'Diario de Ana Frank',
        author: 'Ana Frank',
        genre: 'Biografía',
        price: 15.99,
        description: 'El conmovedor diario de una joven durante la Segunda Guerra Mundial.',
        image: '/assets/images/ana-frank.jpg',
        isbn: '978-0553296983',
        pages: 283
      }
    ];
  }
}

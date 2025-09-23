export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  price: number;
  description?: string;
  image?: string;
  isbn?: string;
  publishedDate?: Date;
  pages?: number;
}
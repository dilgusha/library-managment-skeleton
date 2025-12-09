import { BookModel } from "../models/BookModel";
import { AuthorModel } from "../models/AuthorModel";
import { CreateBookDto, UpdateBookDto } from "../types/book";

export class BookService {
  private model = new BookModel();
  private authorModel = new AuthorModel();

  async getAllBooks() {
    const books = await this.model.findAll();
    return books || [];
  }

  async getBookById(id: number) {
    const book = await this.model.findById(id);
    return book || null;
  }

  async createBook(data: CreateBookDto) {
    const book = await this.model.create(data);
    return book || null;
  }

  async updateBook(id: number, data: UpdateBookDto) {
    const book = await this.model.findById(id);
    if (!book) return null;
    return await this.model.update(id, data);
  }

  async deleteBook(id: number) {
    const book = await this.model.findById(id);
    if (!book) return null;
    return await this.model.delete(id);
  }

  async getBookAuthors(bookId: number) {
    const book = await this.model.findById(bookId);
    if (!book) return null;
    return await this.model.getAuthors(bookId);
  }

  async addAuthorToBook(bookId: number, authorId: number) {
    const book = await this.model.findById(bookId);
    const author = await this.authorModel.findById(authorId); 
    if (!book || !author) return 'book or author not found';
    return await this.model.addAuthor(bookId, authorId);
  }

  async removeAuthorFromBook(bookId: number, authorId: number) {
    const book = await this.model.findById(bookId);
    const author = await this.authorModel.findById(authorId); 
    if (!book || !author) return 'book or author not found';
    return await this.model.removeAuthor(bookId, authorId);
  }
}

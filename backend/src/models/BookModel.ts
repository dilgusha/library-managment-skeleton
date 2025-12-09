import { query } from "../db/query";
import { CreateBookDto, UpdateBookDto } from "../types/book";
import { AuthorModel } from "./AuthorModel";

export class BookModel {

  /**
   * Fetch all books with genre name
   */
  async findAll() {
    const result = await query(
      `SELECT b.*, g.name as genre_name
       FROM books b
       LEFT JOIN genres g ON b.genre_id = g.id`
    );
    return result.rows; // return plain objects
  }

  /**
   * Find a book by ID
   */
  async findById(id: number) {
    const result = await query("SELECT * FROM books WHERE id = $1", [id]);
    if (!result.rows.length) return null;
    return result.rows[0]; // plain object
  }

  /**
   * Create a new book
   */
  async create(data: CreateBookDto) {
    const result = await query(
      "INSERT INTO books (title, genre_id, publication_year) VALUES ($1, $2, $3) RETURNING *",
      [data.title, data.genre_id, data.publication_year]
    );
    return result.rows[0]; // plain object
  }

  /**
   * Update a book by ID
   */
  async update(id: number, data: UpdateBookDto) {
    const result = await query(
      "UPDATE books SET title = $1, genre_id = $2 WHERE id = $3 RETURNING *",
      [data.title, data.genre_id, id]
    );
    return result.rows[0];
  }

  /**
   * Delete a book by ID
   */
  async delete(id: number) {
    const result = await query("DELETE FROM books WHERE id = $1 RETURNING *", [id]);
    return result.rows.length > 0; // true if deleted
  }

  /**
   * Get all authors for a specific book
   */
  async getAuthors(bookId: number) {
    const result = await query(
      `SELECT a.*
       FROM book_authors ba
       LEFT JOIN authors a ON a.id = ba.author_id
       WHERE ba.book_id = $1`,
      [bookId]
    );

    return result.rows.map((row: any) => row); // return plain author objects
  }

  /**
   * Add an author to a book (many-to-many)
   */
  async addAuthor(bookId: number, authorId: number) {
    const result = await query(
      "INSERT INTO book_authors (book_id, author_id) VALUES ($1, $2) RETURNING *",
      [bookId, authorId]
    );
    return result.rows.length > 0;
  }

  /**
   * Remove an author from a book
   */
  async removeAuthor(bookId: number, authorId: number) {
    const result = await query(
      "DELETE FROM book_authors WHERE book_id = $1 AND author_id = $2 RETURNING *",
      [bookId, authorId]
    );
    return result.rows.length > 0;
  }
}

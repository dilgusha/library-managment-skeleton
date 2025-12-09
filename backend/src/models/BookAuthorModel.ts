import { query } from "../db/query";

export class BookAuthorModel {

  /**
   * Find all book-author relationships
   */
  async findAll() {
    const result = await query("SELECT * FROM book_authors");
    return result.rows.map((row: any) => ({
      book_id: row.book_id,
      author_id: row.author_id,
    }));
  }

  /**
   * Create a book-author relationship
   */
  async create(bookId: number, authorId: number) {
    const result = await query(
      "INSERT INTO book_authors (book_id, author_id) VALUES ($1, $2) RETURNING *",
      [bookId, authorId]
    );
    return {
      book_id: result.rows[0].book_id,
      author_id: result.rows[0].author_id,
    };
  }

  /**
   * Delete a book-author relationship
   */
  async delete(bookId: number, authorId: number) {
    const result = await query(
      "DELETE FROM book_authors WHERE book_id = $1 AND author_id = $2 RETURNING *",
      [bookId, authorId]
    );
    return result.rows.length > 0;
  }

  /**
   * Find all authors for a book
   */
  async findAuthorsByBook(bookId: number) {
    const result = await query(
      "SELECT a.* FROM authors a JOIN book_authors ba ON a.id = ba.author_id WHERE ba.book_id = $1",
      [bookId]
    );

    return result.rows.map((row: any) => ({
      id: row.id,
      name: row.name,
      bio: row.bio,
      birth_year: row.birth_year,
      created_at: row.created_at,
    }));
  }

  /**
   * Find all books by an author
   */
  async findBooksByAuthor(authorId: number) {
    const result = await query(
      "SELECT b.* FROM books b JOIN book_authors ba ON b.id = ba.book_id WHERE ba.author_id = $1",
      [authorId]
    );

    return result.rows.map((row: any) => ({
      id: row.id,
      title: row.title,
      genre_id: row.genre_id,
      publication_year: row.publication_year,
    }));
  }
}

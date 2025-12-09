import { query } from "../db/query";
import { CreateAuthorDto, UpdateAuthorDto } from "../types/author";
import { BookModel } from "./BookModel";

export class AuthorModel {

  /**
   * Fetch all authors
   */
  async findAll() {
    const result = await query("SELECT * FROM authors ORDER BY name");
    return result.rows; 
  }

  /**
   * Find an author by ID
   */
  async findById(id: number) {
    const result = await query("SELECT * FROM authors WHERE id = $1", [id]);
    if (!result.rows.length) return null;
    return result.rows[0]; 
  }

  /**
   * Create a new author 
   */
  async create(data: CreateAuthorDto) {
    const result = await query(
      "INSERT INTO authors (name, bio, birth_year) VALUES ($1, $2, $3) RETURNING *",
      [data.name, data.bio, data.birth_year]
    );
    return result.rows[0]; 
  }

  /**
   * Update an author by ID
   */
  async update(id: number, data: UpdateAuthorDto) {
    const result = await query(
      "UPDATE authors SET name = $1, bio = $2 WHERE id = $3 RETURNING *",
      [data.name, data.bio, id]
    );
    return result.rows[0];
  }

  /**
   * Delete an author by ID
   */
  async delete(id: number) {
    const result = await query("DELETE FROM authors WHERE id = $1 RETURNING *", [id]);
    return result.rows.length > 0;
  }

  /**
   * Get all books by a specific author using LEFT JOIN
   */
  async getBooks(authorId: number) {
    const result = await query(
      `SELECT b.* 
     FROM book_authors ba
     LEFT JOIN books b ON b.id = ba.book_id
     WHERE ba.author_id = $1`,
      [authorId]
    );

    if (!result.rows.length) return [];

    return result.rows.map((row: any) => ({
      id: row.id,
      title: row.title,
      genre_id: row.genre_id,
      publication_year: row.publication_year,
    }));
  }


}

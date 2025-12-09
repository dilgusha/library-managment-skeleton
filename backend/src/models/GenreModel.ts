import { query } from "../db/query";

export class GenreModel {

  /**
   * Fetch all genres
   */
  async findAll() {
    const result = await query("SELECT * FROM genres ORDER BY name");
    return result.rows.map((row: any) => ({
      id: row.id,
      name: row.name,
      description: row.description,
      created_at: row.created_at,
    }));
  }

  /**
   * Find a genre by ID
   */
  async findById(id: number) {
    const result = await query("SELECT * FROM genres WHERE id = $1", [id]);
    if (!result.rows.length) return null;
    const row = result.rows[0];
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      created_at: row.created_at,
    };
  }

  /**
   * Create a new genre
   */
 async create(data: { name: string; description?: string }) {
  const result = await query(
    "INSERT INTO genres (name, description) VALUES ($1, $2) RETURNING *",
    [data.name, data.description || '']
  );
  return result.rows[0]; 
}


  /**
   * Update a genre by ID
   */
  async update(id: number, data: { name: string; description: string }) {
    const result = await query(
      "UPDATE genres SET name = $1, description = $2 WHERE id = $3 RETURNING *",
      [data.name, data.description, id]
    );
    const row = result.rows[0];
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      created_at: row.created_at,
    };
  }

  /**
   * Delete a genre by ID
   */
  async delete(id: number) {
    const result = await query("DELETE FROM genres WHERE id = $1 RETURNING *", [id]);
    return result.rows.length > 0;
  }

  /**
   * Get all books in a specific genre
   */
  async getBooks(genreId: number) {
    const result = await query("SELECT * FROM books WHERE genre_id = $1", [genreId]);
    return result.rows.map((row: any) => ({
      id: row.id,
      title: row.title,
      genre_id: row.genre_id,
      publication_year: row.publication_year,
    }));
  }
}

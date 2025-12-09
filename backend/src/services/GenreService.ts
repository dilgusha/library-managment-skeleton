import { GenreModel } from "../models/GenreModel";
import { CreateGenreDto, UpdateGenreDto } from "../types/genre";

export class GenreService {
  private model = new GenreModel();

  /**
   * Get all genres
   */
  async getAllGenres() {
    const genres = await this.model.findAll();
    return genres || [];
  }

  /**
   * Get a genre by ID
   */
  async getGenreById(id: number) {
    const genre = await this.model.findById(id);
    return genre || null;
  }

  /**
   * Create a new genre
   */
  async createGenre(data: CreateGenreDto) {
    const genre = await this.model.create({
      name: data.name,
      description: data.description || '',
    });
    return genre || null;
  }


  /**
   * Update a genre by ID
   */
  async updateGenre(id: number, data: UpdateGenreDto) {
    const genre = await this.model.findById(id);
    if (!genre) {
      return 'genre not found';
    }

    // Ensure description is always a string
    const updatedGenre = await this.model.update(id, {
      name: data.name || genre.name,
      description: data.description || '',
    });

    return updatedGenre;
  }


  /**
   * Delete a genre by ID
   */
  async deleteGenre(id: number) {
    const genre = await this.model.findById(id);
    if (!genre) {
      return 'genre not found';
    }
    return await this.model.delete(id);
  }

  /**
   * Get all books in a specific genre
   */
  async getGenreBooks(genreId: number) {
    const genre = await this.model.findById(genreId);
    if (!genre) {
      return 'genre not found';
    }
    return await this.model.getBooks(genreId);
  }
}

import { AuthorModel } from "../models/AuthorModel";
import { CreateAuthorDto, UpdateAuthorDto } from "../types/author";

export class AuthorService {
  private model = new AuthorModel();

  /**
   * Get all authors
   */
  async getAllAuthors() {
    const authors = await this.model.findAll();
    if(!authors) return [];
    return authors;
  }

  async getAuthorById(id: number) {
    const author = await this.model.findById(id);
    if(!author) return 'author not found'
    return author; 
  }

  async createAuthor(data: CreateAuthorDto) {
    const author = await this.model.create(data);
    return author; // returns the created author object
  }

  /**
   * Update an author by ID
   */
  async updateAuthor(id: number, data: UpdateAuthorDto) {
    const author = await this.model.findById(id);
    if (!author) return null;

    return await this.model.update(id, data);
  }

  /**
   * Delete an author by ID
   */
  async deleteAuthor(id: number) {
    const author = await this.model.findById(id);
    if (!author) return false; // could also throw an error

    return await this.model.delete(id); // returns true if deleted
  }

  /**
   * Get all books by a specific author
   */
  async getAuthorBooks(authorId: number) {
    const author = await this.model.findById(authorId);
    if (!author) return []; // return empty array if author not found

    return await this.model.getBooks(authorId); // returns array of BookModel instances
  }
}

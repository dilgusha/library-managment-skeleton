import { LoanModel } from "../models/LoanModel";
import { CreateLoanDto, UpdateLoanDto } from "../types/loan";

export class LoanService {
  private model = new LoanModel();

  /**
   * TODO:  implement business logic here
   */
  async getAllLoans() {
    // TODO: Add any business logic
    const loans = await this.model.findAll();
    if (!loans) {
      return [];
    }
    return loans;
  }

  /**
   * TODO:  implement business logic here
   */
  async getLoanById(id: number) {
    // TODO: Add validation
    const loan = await this.model.findById(id);
    if (!loan) {
      return null;
    }
    return loan;
  }

  /**
   * TODO:  implement business logic here
   * Consider: checking if book is available (not currently loaned)
   */
  async createLoan(data: CreateLoanDto) {
    // TODO: Validate data and check book availability
    const loan = await this.model.create(data);
    if (!loan) {
      return null;
    }
    return loan;
  }

  /**
   * TODO:  implement business logic here
   */
  async updateLoan(id: number, data: UpdateLoanDto) {
    // TODO: Add validation
    const loan = await this.model.findById(id);
    if (!loan) {
      return null;
    }
    return await this.model.update(id, data);
  }

  /**
   * TODO:  implement business logic here
   */
  async deleteLoan(id: number) {
    // TODO: Add validation
    const loan = await this.model.findById(id);
    if (!loan) {
      return null;
    }
    return await this.model.delete(id);
  }

  /**
   * TODO:  implement business logic here
   */
  async getActiveLoans() {
    // TODO: Add any filtering logic
    const loans = await this.model.findActive();
    if (!loans) {
      return [];
    }
    return loans;
  }

  /**
   * TODO: Students implement business logic here
   */
  async getOverdueLoans() {
    // TODO: Add any filtering logic
    const loans = await this.model.findOverdue();
    if (!loans) {
      return [];
    }
    return loans;
  }

  /**
   * TODO:  implement business logic here
   * Consider: calculating late fees, updating book availability
   */
  async returnLoan(id: number) {
    // TODO: Add business logic for returning a book
    const loan = await this.model.findById(id);
    if (!loan) {
      return null;
    }
    return await this.model.markAsReturned(id);
  }
}

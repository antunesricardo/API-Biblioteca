import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Loan } from '@prisma/client';

@Injectable()
export class LoansService {
  constructor(private prisma: PrismaService) {}

  async borrowBook(bookId: number, borrowerId: number): Promise<Loan> {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });

    if (!book) {
      throw new NotFoundException(`Livro com ID ${bookId} não encontrado.`);
    }

    if (!book.available) {
      throw new BadRequestException(`Livro "${book.title}" não está disponível para empréstimo.`);
    }

    // Calcular data de devolução (7 dias)
    const dueAt = new Date();
    dueAt.setDate(dueAt.getDate() + 7);

    return this.prisma.$transaction(async (tx) => {
      // 1. Criar o registro de empréstimo
      const loan = await tx.loan.create({
        data: {
          bookId,
          borrowerId,
          dueAt,
        },
      });

      // 2. Atualizar a disponibilidade do livro
      await tx.book.update({
        where: { id: bookId },
        data: { available: false },
      });

      return loan;
    });
  }

  async returnBook(bookId: number, borrowerId: number): Promise<Loan> {
    const loan = await this.prisma.loan.findFirst({
      where: {
        bookId,
        borrowerId,
        returnedAt: null,
      },
    });

    if (!loan) {
      throw new NotFoundException(`Nenhum empréstimo ativo encontrado para o livro ${bookId} e usuário ${borrowerId}.`);
    }

    return this.prisma.$transaction(async (tx) => {
      // 1. Atualizar o registro de empréstimo com a data de devolução
      const returnedLoan = await tx.loan.update({
        where: { id: loan.id },
        data: { returnedAt: new Date() },
      });

      // 2. Atualizar a disponibilidade do livro
      await tx.book.update({
        where: { id: bookId },
        data: { available: true },
      });

      return returnedLoan;
    });
  }

  async findActiveLoans(): Promise<Loan[]> {
    return this.prisma.loan.findMany({
      where: {
        returnedAt: null,
      },
      include: {
        book: true,
        borrower: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }
}

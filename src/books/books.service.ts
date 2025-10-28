import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book } from '@prisma/client';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  async create(createBookDto: CreateBookDto): Promise<Book> {
    return this.prisma.book.create({ data: createBookDto });
  }

  async findAll(): Promise<Book[]> {
    return this.prisma.book.findMany();
  }

  async findOne(id: number): Promise<Book> {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book) {
      throw new NotFoundException(`Livro com ID ${id} não encontrado.`);
    }
    return book;
  }

  async update(id: number, updateBookDto: UpdateBookDto): Promise<Book> {
    await this.findOne(id); // Verifica se o livro existe
    return this.prisma.book.update({
      where: { id },
      data: updateBookDto,
    });
  }

  async remove(id: number): Promise<Book> {
    await this.findOne(id); // Verifica se o livro existe
    return this.prisma.book.delete({ where: { id } });
  }

  async updateAvailability(id: number, available: boolean): Promise<Book> {
    await this.findOne(id); // Verifica se o livro existe
    return this.prisma.book.update({
      where: { id },
      data: { available },
    });
  }
}

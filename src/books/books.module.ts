import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { BooksController } from './books.controller';

@Module({
  imports: [PrismaModule, AuthModule],
  providers: [BooksService],
  controllers: [BooksController]
})
export class BooksModule {}

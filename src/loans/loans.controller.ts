import { Controller, Post, Body, UseGuards, Request, ParseIntPipe, Get, Patch, Param } from '@nestjs/common';
import { LoansService } from './loans.service';
import { CreateLoanDto } from './dto/create-loan.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('loans')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Post('borrow')
  @Roles(UserRole.STUDENT, UserRole.TEACHER, UserRole.COORDINATOR, UserRole.ADMIN)
  borrow(@Body() createLoanDto: CreateLoanDto, @Request() req) {
    const borrowerId = req.user.sub; // ID do usuário logado
    return this.loansService.borrowBook(createLoanDto.bookId, borrowerId);
  }

  @Patch('return/:bookId')
  @Roles(UserRole.STUDENT, UserRole.TEACHER, UserRole.COORDINATOR, UserRole.ADMIN)
  returnBook(@Param('bookId', ParseIntPipe) bookId: number, @Request() req) {
    const borrowerId = req.user.sub; // ID do usuário logado
    return this.loansService.returnBook(bookId, borrowerId);
  }

  @Get('active')
  @Roles(UserRole.ADMIN, UserRole.COORDINATOR)
  findActiveLoans() {
    return this.loansService.findActiveLoans();
  }
}

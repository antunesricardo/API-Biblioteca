import { Module } from '@nestjs/common';
import { LoansService } from './loans.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { LoansController } from './loans.controller';

@Module({
  imports: [PrismaModule, AuthModule],
  providers: [LoansService],
  controllers: [LoansController]
})
export class LoansModule {}

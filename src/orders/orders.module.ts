import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule], // ← Add this
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  // payload
  //   {
  //   "userId": 1,
  //   "items": [
  //     {
  //       "productId": 3,
  //       "quantity": 2
  //     },
  //     {
  //       "productId": 2,
  //       "quantity": 1
  //     }
  //   ]
  // }

  // response
  //   {
  //     "id": 2,
  //     "userId": 1,
  //     "createdAt": "2026-08-20T10:26:18.150Z",
  //     "updatedAt": "2026-08-20T10:26:18.150Z",
  //     "user": {
  //         "id": 1,
  //         "email": "test@example.com",
  //         "name": "Test User",
  //         "createdAt": "2026-08-19T10:18:53.058Z",
  //         "updatedAt": "2026-08-19T10:18:53.058Z"
  //     },
  //     "items": [
  //         {
  //             "id": 3,
  //             "orderId": 2,
  //             "productId": 3,
  //             "quantity": 2,
  //             "createdAt": "2026-08-20T10:26:18.150Z",
  //             "updatedAt": "2026-08-20T10:26:18.150Z",
  //             "product": {
  //                 "id": 3,
  //                 "name": "HP",
  //                 "price": 5000,
  //                 "createdAt": "2026-08-20T08:05:53.559Z",
  //                 "updatedAt": "2026-08-20T08:05:53.559Z"
  //             }
  //         },
  //         {
  //             "id": 4,
  //             "orderId": 2,
  //             "productId": 2,
  //             "quantity": 1,
  //             "createdAt": "2026-08-20T10:26:18.150Z",
  //             "updatedAt": "2026-08-20T10:26:18.150Z",
  //             "product": {
  //                 "id": 2,
  //                 "name": "Laptop",
  //                 "price": 1000,
  //                 "createdAt": "2026-08-20T07:37:10.673Z",
  //                 "updatedAt": "2026-08-20T07:37:10.673Z"
  //             }
  //         }
  //     ]
  // }
  async create(createOrderDto: CreateOrderDto) {
    return this.prisma.order.create({
      data: {
        userId: createOrderDto.userId,
        items: {
          create: createOrderDto.items,
        },
      },
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  findAll() {
    return this.prisma.order.findMany({
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  findOne(id: number) {
    return this.prisma.order.findUnique({
      where: { id },
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return this.prisma.order.update({
      where: { id },
      data: {
        userId: updateOrderDto.userId,
      },
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  remove(id: number) {
    return this.prisma.order.delete({
      where: { id },
      include: {
        items: true,
      },
    });
  }
}

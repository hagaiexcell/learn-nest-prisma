import { Type } from 'class-transformer';
import { IsArray, IsInt, IsPositive, ValidateNested } from 'class-validator';

class OrderItemsInput {
  @IsInt()
  @IsPositive()
  productId!: number;

  @IsInt()
  @IsPositive()
  quantity!: number;
}

export class CreateOrderDto {
  @IsInt()
  @IsPositive()
  userId!: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemsInput)
  items!: OrderItemsInput[];
}

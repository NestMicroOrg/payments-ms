import { Type } from "class-transformer";
import { ArrayMinSize, IsArray, IsNumber, IsPositive, IsString, ValidateNested } from "class-validator";


export class PaymentSessionDto {

    @IsString({ message: 'Order ID must be a string' })
    orderId: string;

    @IsString({ message: 'Currency must be a string' })
    currency: string;

    @IsArray({ message: 'Items must be an array' })
    @ArrayMinSize(1, { message: 'At least one item is required' })
    @ValidateNested({ each: true })
    @Type(() => PaymentSessionItemDto)
    items: PaymentSessionItemDto[]
}


export class PaymentSessionItemDto {

    @IsString({ message: 'Item name must be a string' })
    name: string;

    @IsNumber({}, { message: 'Item price must be a number' })
    @IsPositive({ message: 'Item price must be a positive number' })
    price: number;

    @IsNumber({}, { message: 'Item quantity must be a number' })
    @IsPositive({ message: 'Item quantity must be a positive number' })
    quantity: number;
}
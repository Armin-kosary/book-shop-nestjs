import { IsNumber, IsString } from "class-validator"

export class AddProductDto{
    @IsString()
    name: string

    @IsNumber()
    price: number
        
}
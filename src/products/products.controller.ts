import { Body, Controller, Get, Post, ValidationPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { AddProductDto } from './dto/add.product.dto';

@Controller('products')
export class ProductsController {
    constructor(private readonly productService: ProductsService){}

    @Post('create')
    createNewProduct(@Body(ValidationPipe) addProductDto: AddProductDto){
        return this.productService.addNewProduct(addProductDto)
    }

    @Get('list')
    productsList(){
        return this.productService.getAllProducts()
    }
}

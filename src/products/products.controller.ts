import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, ValidationPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { AddProductDto, UpdateProductDto } from './dto/add.product.dto';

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

    @Get(':id')
    getProductById(@Param('id', ParseIntPipe) productId){
        return this.productService.getProductById(productId)
    }

    @Put('update/:id')
    updateProductById(@Param('id', ParseIntPipe) productId: number, @Body(ValidationPipe) updateProductDto: UpdateProductDto){
        return this.productService.updateProductById(productId, updateProductDto)
    }
}

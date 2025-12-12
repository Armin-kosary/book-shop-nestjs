import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { AddProductDto, UpdateProductDto } from './dto/add.product.dto';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private productRepository: Repository<Product>
    ){}

    addNewProduct(addProductDto: AddProductDto): Promise<Product>{
        const newProduct = this.productRepository.create(addProductDto)
        return this.productRepository.save(newProduct)
    }

    getAllProducts(): Promise<Product[]>{
        return this.productRepository.find()
    }

    getProductById(id: number): Promise<Product | null>{
        return this.productRepository.findOneByOrFail({id: id})
    }

    updateProductById(id: number, UpdateProductDto: UpdateProductDto): Promise<object>{
        return this.productRepository.update({id: id}, UpdateProductDto)
    }
}

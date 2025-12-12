import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { AddProductDto } from './dto/add.product.dto';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private userRepository: Repository<Product>
    ){}

    addNewProduct(addProductDto: AddProductDto): Promise<Product>{
        const newProduct = this.userRepository.create(addProductDto)
        return this.userRepository.save(newProduct)
    }

    getAllProducts(): Promise<Product[]>{
        return this.userRepository.find()
    }
}

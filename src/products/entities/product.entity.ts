import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class Product{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name: string

    @Column()
    price: number
    
    @Column({ default: false })
    count: boolean
    
    @Column()
    soldCount: number
}
export type CategoryId = "accessories"| "monitors"| "notebooks"

export interface Product {
    id: string;
    name: string;
    image:string;
    description: string;
    price: number;
    stock: number;
    categoryId:string;
    createdAt?: Date;
    updatedAt?:Date;


}
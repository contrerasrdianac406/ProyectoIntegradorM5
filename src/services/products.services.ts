
// son los metodos de firestore 
import {
    collection,
    getDocs,
    doc,
    getDoc,
    query,
    where,
    orderBy,
} from "firebase/firestore";
import { db } from "../config/firebase";
import type { Product } from "../types/product.types";


//* Obtener todos los productos 
export const getProducts = async ():Promise<Product[]> =>{
    const snapshot = await getDocs(collection(db, "products"));
    // captura de los productos de la BD 
    return snapshot.docs.map((doc)=>{
        const data = doc.data();
        return{
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate(),
            updatedAt:data.updatedAt?.toDate(),
        } as Product;
    });
};

//* obtener un producto por ID
export const getProductById = async (id:string): Promise <Product| null > => {
    const ref = doc (db, "products", id);
    const snapshot = await getDoc(ref);
    // si no lo encuentra el producto devuelve nulo
    if(!snapshot.exists()) return null;
        const data = snapshot.data();

    return {
        id:snapshot.id,
        ...data,
        createdAt: data.createdAt?.toDate(),
        updatedAt: data.updatedAt?.toDate(),
    } as Product;
};

//* Obtener productos por categoria ordenados por precio
export const getProductByCategory = async (
    categoryId: Product["categoryId"],
): Promise <Product[]> => {
    const q = query(
        collection(db, "products"),
        where("categoryId", "==", categoryId),
        orderBy("price", "asc"),
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => {
        const data = doc.data();
        return{
            id:doc.id,
            ...data,
            createdAt: data.createdAt?.toDate(),
            updatedAt:data.updatedAt?.toDate(),
        } as Product;
    });
};








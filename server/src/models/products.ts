import { Product } from "./_loaddatabase.js";
import type { AddProducts } from "../types/products.js";
import type { currentUser } from "../types/users.js";


export async function getProductsList() {
    return await Product.find()
}


export async function getProductItem(id: string) {
    return await Product.findOne({_id : id})
}


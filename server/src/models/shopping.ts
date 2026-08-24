import type { AddShopping } from "../types/shopping.js";
import type { currentUser } from "../types/users.js";
import { Shopping } from "./_loaddatabase.js";

export async function addShopping(add:AddShopping) {
    const newShopping = new Shopping(add)
    return await newShopping.save()
}


export async function shoppingM(userID: string) {
    return await Shopping.find({user: userID}).populate('product')
}

export async function deleteShopping(id: string, user: string) {
    return await Shopping.findOneAndDelete({_id: id, user: user})
}
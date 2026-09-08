import type { AddShopping } from "../types/shopping.js";
import type { currentUser } from "../types/users.js";
import { Shopping } from "./_loaddatabase.js";

export async function addShopping(add:AddShopping) {
    const newShopping = new Shopping(add)
    return await newShopping.save()
}


export async function shoppingM(userID: string) {
    const shopping = await Shopping.find({user: userID}).populate('product')
    const total = shopping.reduce((sum, item: any) => {
        return sum + item.product.price * item.quantity;
    }, 0)

    return {
        shopping, 
        total
    }

}

export async function deleteShopping(id: string, user: string) {
    return await Shopping.findOneAndDelete({_id: id, user: user})
}


export async function increaseQuantity(id: string, user: string) {
    return await Shopping.findOneAndUpdate(
        { _id: id, user },
        { $inc: { quantity: 1 } },
        { new: true }
    );
}



export async function decreaseQuantity(id: string, user: string) {
    return await Shopping.findOneAndUpdate(
        {_id: id, user, quantity: {$gt: 1}},
        {$inc: {quantity: -1}},
        {new: true}
    )
}
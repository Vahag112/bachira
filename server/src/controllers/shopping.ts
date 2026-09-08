import type { NextFunction, Request, Response } from "express";
import { addShopping, decreaseQuantity, deleteShopping, increaseQuantity, shoppingM } from "../models/shopping.js";
import { getProductItem } from "../models/products.js";
import createError from 'http-errors'

interface Param {
    id?: string
}


export async function shopping(req: Request<Param>, res: Response) {
    

    if(!req.params.id){
        throw createError(404, 'Not found')
    }
    const product = await getProductItem(req.params.id)
    
    if(!product){
        throw createError(404, 'Not found')
    }

    const item:{user: string, product: string} = {
        user: req.user.id,
        product: product._id
    }
    


    await addShopping(item)

    res.status(201).end()

}


export async function shoppingPage(req: Request<Param>, res: Response, next: NextFunction) {
    try {
        if (!req.user) {
            throw createError(404, 'Not found')
        }

        const shopping = await shoppingM(req.user.id)
        
        
        res.json(shopping)
    } catch (err) {
        next(err)
    }
}


export async function removeShopping(req: Request, res: Response, next: NextFunction) {
    try {
        const {id} = req.params
        

        if(!id || typeof id !== 'string'){
            throw createError(404, 'Not found')
        }

        const result = await deleteShopping(id, req.user.id)
        if(!result){
            throw createError(404, 'Shopping item not found')
        }
        res.status(204).end()

    } catch (err) {
        next(err)
    }
}


export async function increaseShopping(req: Request, res: Response, next: NextFunction) {
    try {
        const {id} = req.params

        if(!id || typeof id !== 'string'){
            throw createError(404, 'Not found')
        }

       const result = await increaseQuantity(id, req.user.id)

       if(!result){
        throw createError(404, 'Not found')
       }

        res.status(204).end()
        
    } catch (err) {
        next(err)
    }
}


export async function decreaseShopping(req: Request, res: Response, next: NextFunction) {
    try {
        const {id} = req.params

        if(!id || typeof id !== 'string'){
            throw createError(404, 'Not found')
        }

        const result = await decreaseQuantity(id, req.user.id)

        
       if(!result){
        throw createError(404, 'Not found')
       }
        
        res.status(204).end()


    } catch (err) {
        next(err)
    }
}
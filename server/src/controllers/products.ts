import type { NextFunction, Request, Response } from "express";
import { getProductsList } from "../models/products.js";
import createError from 'http-errors'


export async function products(req:Request,res:Response) {
    const p = await getProductsList()

    if(!p){
        throw createError(404, 'not found')
    }

    res.json({products: p})
}






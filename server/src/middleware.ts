import type { NextFunction, Request, Response } from "express";
import { matchedData, validationResult } from "express-validator";
import { verifyPromisified } from "./utility.js";
import { getUser } from "./models/users.js";
import type { JwtPayload } from "jsonwebtoken";

export async function isLoggedIn(req: Request, res: Response, next: NextFunction) {
    if(!req.user){
        return res.status(401).end()
    }
    next()
}


export async function handleErrors(req:Request, res:Response, next:NextFunction) {
    const r = validationResult(req)
    if(!r.isEmpty()){
        const t = r.mapped()
        
        res.status(406)
        res.json({errors: t})
    }else{
        req.body = matchedData(req)
        next()
    }
}

export async function loadCurrentUser(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies?.accessToken

    if(token){
        const secret = process.env.TSECRET!
        try {
            const {name} = (await verifyPromisified(token, secret)) as JwtPayload
            const user = await getUser(name)
            req.user = {
                username: user.username,
                avatar: user.avatar, 
                id: user._id
            }
            
        } catch (err) {
            ;
        }
    }

    next()
}




export async function isGuest(req:Request, res:Response, next: NextFunction) {
    if(req.user){
        return res.status(403).end()
    }
    next()
}



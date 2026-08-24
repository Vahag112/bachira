import { createHash, pbkdf2, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import jwt from 'jsonwebtoken'

export const pbkdf2Promisified = promisify(pbkdf2)


export const signPromisified = (payload: object, secret: string, expiresInSeconds: number): Promise<string> => {
    return new Promise((resolve, reject) => {
        jwt.sign(payload, secret, {expiresIn: expiresInSeconds}, (err, token) => {
            if(err){
                reject(err)
            }else{
                resolve(token as string)
            }
        })
    })
}

export const verifyPromisified = (token: string, secret: string): Promise<string | jwt.JwtPayload> => {
    return new Promise((resolve, reject) => {
        jwt.verify(token, secret, (err, decoded) => {
            if(err)
                reject(err)
            else
                resolve(decoded as string | jwt.JwtPayload)
        })
    })
}


export function hashToken(token: string) {
   return createHash('sha256').update(token).digest('hex')
}


export function compareTokenHash(token: string, storedHash: string) {
    const incoming = Buffer.from(hashToken(token))
    const stored = Buffer.from(storedHash)
    if(incoming.length !== stored.length) return false;
    return timingSafeEqual(incoming, stored)
}
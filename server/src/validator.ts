import { body } from "express-validator";
import { getUser } from "./models/users.js";
import { timingSafeEqual } from "node:crypto";
import { pbkdf2Promisified } from "./utility.js";

const registerV = [
    body('username').isString().trim().notEmpty().withMessage('Fill the field').custom(async value =>{
        if(await getUser(value)){
            throw new Error('Username already exists.')
        }
        return true
    }),
    body('password').isString().trim().notEmpty().withMessage('Fill the field').isStrongPassword({minLength: 7}),
    body('password2').isString().trim().notEmpty().withMessage('Fill the field').custom((value, {req}) => {
        if(value !== req.body.password){
            throw new Error('Wrong repeat')
        }
        return true
    })

] 

export {registerV}

const loginV = [
    body('username').isString().trim().notEmpty().withMessage('Fill the field').custom(async (value, {req}) =>{
        const user = await getUser(value)
        if(user){
            req._user = user
            return true
        }else
            throw new Error('Not found')

    }),
    body('password').isString().trim().notEmpty().withMessage('Fill the field').custom(async (value, {req}) => {
        if(req._user){
            const savedPassword = req._user.password
            const salt = req._user.salt
            const password =await pbkdf2Promisified(value, salt, 100000, 32, 'sha256')

            if(timingSafeEqual(savedPassword, password)){
                return true
            }else
                throw new Error('Wrong password')
        }else
            return true
    })
]

export {loginV}
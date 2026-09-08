import type { NextFunction, Request, Response } from "express";
import { randomBytes } from 'node:crypto'
import { compareTokenHash, hashToken, pbkdf2Promisified, signPromisified, verifyPromisified } from "../utility.js";
import { addAvatar, addUser, deleteAvatar, getUser, setRefreshTokenHash } from "../models/users.js";
import createError from 'http-errors'
import type { JwtPayload } from "jsonwebtoken";
import { unlink } from "fs/promises";
import { User } from "../models/_loaddatabase.js";
import path from "node:path";

const ACCESS_EXPIRES_SEC = 60 * 15
const REFRESH_EXPIRES_SEC = 60 * 60 * 24 * 3

const cookieOpts = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const
}


export async function avatar(req: Request, res: Response) {

    if(req.user.avatar){
        return res.status(400).json({
            msg: 'Avatar already exists'
        })
    }

    if (!req.file) {
        return res.status(400).json({ msg: 'image is required' })
    }


    const user = await addAvatar(req.user.id, req.file.filename)

    if (!user) {
        throw createError(404, 'Not found')
    }

    res.status(200).json({
        username: user.username,
        avatar: user.avatar,
        id: user.id
    })

}


export async function removeAvatar(req: Request, res: Response) {
    const {username} = req.user
    if(!username){
        throw createError(404, 'Not found')
    }

    const user = await User.findOne({username: username})

    if(!user){
        throw createError(404, 'User not found')
    }

    if(user.avatar){
        const avatarPath = path.join(process.cwd(), 'public', 'avatar', user.avatar)
        await unlink(avatarPath).catch(() => {})
    }

    const updatedUser = await deleteAvatar(req.user.id)

    res.status(200).json(updatedUser.avatar)

}

export async function register(req: Request, res: Response) {
    const salt = randomBytes(16)
    const hash = await pbkdf2Promisified(req.body.password, salt, 100000, 32, 'sha256')

    const user = {
        username: req.body.username,
        password: hash,
        salt: salt
    }

    await addUser(user)

    res.status(201).end()

}


export async function login(req: Request, res: Response) {
    if (!req._user) {
        throw createError(404, 'Not Found')
    }

    const accessToken = await signPromisified({ name: req._user.username }, process.env.TSECRET!, ACCESS_EXPIRES_SEC)
    const refreshToken = await signPromisified({ name: req._user.username }, process.env.RSECRET!, REFRESH_EXPIRES_SEC)

    await setRefreshTokenHash(req._user.username, hashToken(refreshToken))

    res.cookie('accessToken', accessToken, { ...cookieOpts, maxAge: ACCESS_EXPIRES_SEC * 1000 })
    res.cookie('refreshToken', refreshToken, { ...cookieOpts, maxAge: REFRESH_EXPIRES_SEC * 1000 })

    res.status(200).json({ username: req._user.username, avatar: req._user.avatar})

}


export async function refresh(req: Request, res: Response) {

    const token = req.cookies?.refreshToken


    if (!token) {
        throw createError(401, 'Unauthorized')
    }


    const secret = process.env.RSECRET!
    let decoded: JwtPayload

    try {
        decoded = await verifyPromisified(token, secret) as JwtPayload
    } catch {
        throw createError(401, 'Invalid refresh token')
    }


    const user = await getUser(decoded.name)


    if (
        !user ||
        !user.refreshTokenHash ||
        !compareTokenHash(token, user.refreshTokenHash)
    ) {

        if (user) {
            await setRefreshTokenHash(user.username, null)
        }

        throw createError(401, 'Refresh token revoked')
    }


    const newAccessToken = await signPromisified(
        { name: user.username },
        process.env.TSECRET!,
        ACCESS_EXPIRES_SEC
    )

    const newRefreshToken = await signPromisified(
        { name: user.username },
        process.env.RSECRET!,
        REFRESH_EXPIRES_SEC
    )


    await setRefreshTokenHash(
        user.username,
        hashToken(newRefreshToken)
    )


    res.cookie('accessToken', newAccessToken, {
        ...cookieOpts,
        maxAge: ACCESS_EXPIRES_SEC * 1000
    })

    res.cookie('refreshToken', newRefreshToken, {
        ...cookieOpts,
        maxAge: REFRESH_EXPIRES_SEC * 1000
    })


    return res.status(200).end()
}

export async function logout(req: Request, res: Response) {
    const token = req.cookies?.refreshToken

    if (token) {
        const secret = process.env.RSECRET!
        try {
            const decoded = (await verifyPromisified(token, secret)) as JwtPayload
            await setRefreshTokenHash(decoded.name, null)
        } catch {
            ;
        }
    }

    res.clearCookie('accessToken', cookieOpts)
    res.clearCookie('refreshToken', cookieOpts)

    res.status(200).end()
}
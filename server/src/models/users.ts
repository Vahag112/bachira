import type { UsersData } from "../types/users.js";
import { User } from "./_loaddatabase.js";


export async function getUser(name: string) {
    return await User.findOne({ username: name })
}


export async function addUser(user: UsersData) {
    const oUser = new User(user)
    await oUser.save()
}



export async function setRefreshTokenHash(username: string, hash: string | null) {
    await User.updateOne({ username }, { refreshTokenHash: hash })
}

export async function addAvatar(userId: string, filename: string) {
    return await User.findByIdAndUpdate(
        userId,
        {
            avatar: filename
        },
        { new: true }
    )

}


export async function deleteAvatar(userId: string) {
    
    return await User.findByIdAndUpdate(
        userId,
        {
            avatar: null
        },
        { new: true }
    )
}
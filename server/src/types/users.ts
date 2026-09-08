export type UsersData = {
    username: string
    password: Buffer
    salt: Buffer
    avatar?: string | null
}


export type currentUser = {
    username: string
    avatar: string | null
    id: string
}
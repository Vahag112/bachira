import { UsersData, currentUser } from "./users.ts";

declare global {
    namespace Express {
        interface Request {
            _user: UsersData
            user: currentUser
        }
    }
}

export {}
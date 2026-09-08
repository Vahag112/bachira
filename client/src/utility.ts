import { createContext } from "react"

export const baseUrl = 'http://localhost:5200'


export type User = {
    username: string
    avatar: string | null
    id: string
}

type AuthContextType = {
    user: User | null
    acceptUser: (user: User | null) => void
}

type RefreshContextType = {
  refresh: boolean
  refreshList: () => void
}

export const AuthContext = createContext<AuthContextType>({
    user: null,
    acceptUser: () => {}
})


export const RefreshContext = createContext<RefreshContextType>({
  refresh: false,
  refreshList: () => {}
})
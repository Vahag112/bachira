import { useContext, useState, type FormEvent } from 'react'
import type { Errors } from '../../types/userErrors'
import './LRstyle.scss'
import { Navigate, useNavigate } from 'react-router-dom'
import { AuthContext, baseUrl } from '../../utility'


export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState<Errors>({})
    const redirect = useNavigate()
    const { acceptUser, user } = useContext(AuthContext)


    async function handleFormSubmit(evt: FormEvent<HTMLFormElement>) {
        evt.preventDefault()
        const response = await fetch(`${baseUrl}/login`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        })
        if (response.ok) {
            const data = await response.json()
            acceptUser(data)
            redirect('/')
        }
        else if (response.status == 406) {
            const data = await response.json()
            setErrors(data.errors)
        } else {
            alert(response.status + ': ' + response.statusText)
        }
    }

    return (
        <>
        {user ? <Navigate to='/' replace/> : (

                <div className="lr">
                    <div className="container">
                        <h2>Log In</h2>
                        <form onSubmit={handleFormSubmit}>
                            <div className="box">
                                <input type="text" placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)} />
                                {errors.username && <span>{errors.username.msg}</span>}
                            </div>
                            <div className="box">
                                <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                            {errors.password && <span>{errors.password.msg}</span>}
                            </div>
                            <button>Log In</button>
                        </form>
                    </div>
                </div>
        )}
        </>

    )
}

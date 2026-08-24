import { useContext, useState, type FormEvent } from 'react'
import { AuthContext, baseUrl } from '../../utility'
import './LRstyle.scss'
import { Navigate, useNavigate } from 'react-router-dom'
import type { Errors } from '../../types/userErrors'

export default function Register() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [password2, setPassword2] = useState('')
    const [errors, setErrors] = useState<Errors>({})
    const { user } = useContext(AuthContext)
    const redirect = useNavigate()



    async function handleFormSubmit(evt: FormEvent<HTMLFormElement>) {
        evt.preventDefault()
        const response = await fetch(`${baseUrl}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username,
                password,
                password2
            })
        })
        if (response.ok) {
            redirect('/login')
        } else if (response.status == 406) {
            const data = await response.json()
            setErrors(data.errors)

        } else {
            alert(response.status + ": " + response.statusText)
        }
    }

    return (
        <>
        {user ? <Navigate to='/' replace/> : (

        <div className="lr">
            <div className="container">
                <h2>Sign up</h2>
                <form onSubmit={handleFormSubmit}>
                    <div className="box">
                        <input type="text" placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)} />
                        {errors.username && <span>{errors.username.msg}</span>}
                    </div>
                    <div className="box">
                        <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                        {errors.password && <span>{errors.password.msg}</span>}
                    </div>
                    <div className="box">
                        <input type="password" placeholder='Repeat Password' value={password2} onChange={(e) => setPassword2(e.target.value)} />
                        {errors.password2 && <span>{errors.password2.msg}</span>}
                    </div>
                    <button>Sign up</button>
                </form>
            </div>
        </div>
        )}

        </>
    )
}

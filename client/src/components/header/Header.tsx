import { Link, useNavigate } from 'react-router-dom'
import './Header.scss'
import { useContext, useState } from 'react'
import { AuthContext, baseUrl } from '../../utility'
import { CiUser } from "react-icons/ci";
import { IoIosLogOut } from "react-icons/io";
import { IoBagOutline } from "react-icons/io5";
import { FaBarsStaggered } from 'react-icons/fa6';


export default function Header() {
    const redirect = useNavigate()
    const {user, acceptUser} = useContext(AuthContext)
    const [open, setOpen] = useState(false)
    
    
    const navList: {item: string, href: string}[] = [
        {item: 'Home', href: '/'},
        {item: 'Products', href: '/'},
        {item: 'Categories', href: '/'},
        {item: 'Brands', href: '/'},
        {item: 'Pricing', href: '/'},
    ]

    async function logout() {
        try {
            const response = await fetch(`${baseUrl}/logout`, {
                method: 'POST',
                credentials: 'include'
            })

            if(response.ok){
                acceptUser(null)
                redirect('/')
            }
        } catch (error) {
            console.error(error);
            
        }
    }

  return (
    <header>
        <div className="container">
            <h1><Link to='/'>Ba<span>chira</span></Link></h1>  
            <nav className={open ? 'active' : ''}>
                <ul>
                    {
                        navList.map(elem => (
                            <li key={elem.item}><Link to={elem.href}>{elem.item}</Link></li>
                        ))
                    }
                </ul>
            </nav>
            <div className="btns">
                {user ? (
                    <>
                    <Link to='/users'><CiUser /></Link>
                    <Link to='/shopping'><IoBagOutline /></Link>
                    <IoIosLogOut onClick={logout}/>
                    </>
                ):(
                    <>
                    <Link to='/login'>Log In</Link>
                    <Link to='/register'><button>Register</button></Link>
                    </>
                )}
                <button className="bars" onClick={() => {setOpen(prev => !prev)}}><FaBarsStaggered /></button>
            </div>
        </div>
    </header>
  )
}

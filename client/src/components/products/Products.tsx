import React, { useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import './Products.scss'
import { baseUrl, RefreshContext, AuthContext } from '../../utility'
import type { Product } from '../../types/product'
import { useNavigate } from 'react-router-dom'
export default function Products() {
   
    const [items, setItems] = useState<Product[]>([])
    const {refresh, refreshList} = useContext(RefreshContext)
    const redirect = useNavigate()
    const {user} = useContext(AuthContext)
    const [showToast, setShowToast] = useState(false)
    const toastTimeout = useRef<null | number>(null);


    useEffect(() => {
        (async () => {
            const response = await fetch(`${baseUrl}`)
            if (response.ok) {
                const data = await response.json()
                setItems(data.products)
            } else {
                alert(response.status + ': ' + response.statusText)
            }
        })()
    }, [user,refresh])


    function showToastMessage() {
        if (toastTimeout.current) {
            clearTimeout(toastTimeout.current);
        }

        setShowToast(false);

        setTimeout(() => {
            setShowToast(true);

            toastTimeout.current = setTimeout(() => {
                setShowToast(false);
            }, 1000);
        }, 10);
    }

    async function add(id: string) {
        if(!user) return redirect('/login');
        const response = await fetch(`${baseUrl}/${id}`, {
            credentials: 'include',
            method: 'POST'
        })
        if(response.ok){
            refreshList()
            showToastMessage()
        }else{
            alert(response.status + ': ' + response.statusText)
        }
    }

    return (
        <div className='products' id='products'>
            <div className="container">
                <h2>Popular Products From All Brands</h2>
                <div className="content">
                    {
                        items.map(elem => (
                            <div className="item" key={elem._id}>
                                <img src={`${baseUrl}${elem.img}`} loading='lazy' alt={elem.title} />
                                <h3>{elem.title}</h3>
                                <span>$ {elem.price}</span>

                                <button onClick={() => { add(elem._id) }}>Add To Cart</button>
                            </div>
                        ))
                    }
                </div>

               {showToast &&
                    <div className="message">
                        Added to cart
                    </div>
                }     
            </div>
        </div>
    )
}

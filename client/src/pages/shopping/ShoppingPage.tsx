import { useContext, useEffect, useState } from 'react'
import './ShoppingPage.scss'
import { AuthContext, baseUrl, RefreshContext } from '../../utility'
import type { Product } from '../../types/product'
import { Link, Navigate } from 'react-router-dom'

type ShoppingItemsType = {
    _id: string
    product: Product
    quantity: number
}

export default function ShoppingPage() {

    const { user } = useContext(AuthContext)
    const { refresh, refreshList } = useContext(RefreshContext)
    const [items, setItems] = useState<ShoppingItemsType[]>([])
    const [total, setTotal] = useState(0)


    useEffect(() => {
        if (!user) return;
        (async () => {
            const response = await fetch(`${baseUrl}/shopping`, {
                credentials: 'include'
            })
            if (response.ok) {
                const data = await response.json()

                setItems(data.shopping)
                setTotal(data.total)

            }
        })()
    }, [user, refresh])


    async function deleteBtn(id: string) {
        if (!user) return;
        const response = await fetch(`${baseUrl}/shopping/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        })
        if (response.ok) {
            refreshList()

        } else {
            alert(response.status + ': ' + response.statusText)
        }

    }


    async function increase(id: string) {
        const response = await fetch(`${baseUrl}/shopping/${id}/increase`, {
            method: 'PUT',
            credentials: 'include'
        })
        if(response.ok){
            refreshList()
        }else{
            alert(response.status + ': ' + response.statusText)
        }
    }

    async function decrease(id: string) {
        const response = await fetch(`${baseUrl}/shopping/${id}/decrease`, {
            method: 'PUT',
            credentials: 'include'
        })
        if(response.ok){
            refreshList()
        }else{
            alert(response.status + ': ' + response.statusText)
        }
    }

    return (
        <>
            {!user && <Navigate to='/' replace />}
            {user && items.length === 0 && <h2 className='add'><Link to='/#products'>Add Products</Link></h2>}
            {user &&
                <div className='shopping'>
                    <div className="container">
                        <h2>Total price: {total}$</h2>
                        {
                            items.map(elem => (
                                <div className="item" key={elem._id}>
                                    <img src={`${baseUrl}${elem.product.img}`} alt="" />
                                    <div className="box">
                                        <h2>{elem.product.title}</h2>
                                        <span className='price'>{elem.product.price}$</span>
                                        <button onClick={() => { deleteBtn(elem._id) }} className='delBtn'>Delete</button>
                                        <div className="quantity">
                                            <button onClick={() => {
                                                if(elem.quantity === 1){
                                                    return ;
                                                }else{
                                                    decrease(elem._id)
                                                }
                                            }}>-</button>
                                            <span>{elem.quantity}</span>
                                            <button onClick={() => {increase(elem._id)}}>+</button>
                                        </div>
                                    </div>

                                </div>
                            ))
                        }
                    </div>
                </div>
            }
        </>
    )
}

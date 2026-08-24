import { useContext, useEffect, useState } from 'react'
import './ShoppingPage.scss'
import { AuthContext, baseUrl, RefreshContext} from '../../utility'
import type { Product } from '../../types/product'
import { Link, Navigate } from 'react-router-dom'

type ShoppingItemsType = {
    _id : string
    product: Product
}   

export default function ShoppingPage() {

    const { user } = useContext(AuthContext)
    const { refresh, refreshList } = useContext(RefreshContext)
    const [items, setItems] = useState<ShoppingItemsType[]>([])
    

    useEffect(() => {
        if (!user) return;
        (async () => {
            const response = await fetch(`${baseUrl}/shopping`, {
                credentials: 'include'
            })
            if (response.ok) {
                const data = await response.json()
                setItems(data.shopping)

            }
        })()
    }, [user, refresh])


    async function deleteBtn(id: string) {
        if(!user) return;
        const response = await fetch(`${baseUrl}/shopping/${id}`,{
            method: 'DELETE',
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
        {!user && <Navigate to='/' replace/>}
        {user && items.length === 0 && <h2 className='add'><Link to='/#products'>Add Products</Link></h2> }
       {user &&
        <div className='shopping'>
            <div className="container">
                {
                    items.map(elem => (
                        <div className="item" key={elem._id}>
                            <img src={`${baseUrl}${elem.product.img}`} alt="" />
                            <div className="box">
                                <h2>{elem.product.title}</h2>
                                <span>{elem.product.price}$</span>
                                <button onClick={() => {deleteBtn(elem._id)}}>Delete</button>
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

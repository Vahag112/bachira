import { useContext, useEffect, useState } from 'react'
import './addProducts.scss'
import { AuthContext, baseUrl } from '../../utility'
import type { Product } from '../../types/product'


export default function addProducts() {
    const { user } = useContext(AuthContext)
    const [items, setItems] = useState<Product[]>([])

    useEffect(() => {
        (async () => {
            const response = await fetch(`${baseUrl}/add`)
            if (response.ok) {
                setItems((await response.json()).shopping)
            }
            else {
                alert(response.status + ': ' + response.statusText)
            }
        })()
    }, [user])



    
    return (
        <div className='add'>
            <div className="container">
                {
                    items.map(elem => (
                        <div className="item" key={elem._id}>
                            <img src={elem.img} alt="" />
                            <div className="box">
                                <h2>{elem.title}</h2>
                                <span>{elem.price}</span>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

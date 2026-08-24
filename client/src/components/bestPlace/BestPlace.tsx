import { Link } from 'react-router-dom'
import './BestPlace.scss'
import i1 from '../../images/hero_image.png'

export default function BestPlace() {
    return (
        <div className='bestPlace'>
            <div className="container">
                <div className="content">
                    <h2>Best Place to Buy<br />Everything.</h2>
                    <p>At Bachira, you can shop for all your favorite beauty brands, clothes, household products and more at a single place.</p>
                    <Link to='/'><button>Shopping Now</button></Link>
                </div>
                <img src={i1} alt="" loading='lazy'/>
            </div>
        </div>
    )
}

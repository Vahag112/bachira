import { Link } from 'react-router-dom'
import './Footer.scss'

type FooterList = {
    title: string
    items: string[]
}


export default function Footer() {


    const list: FooterList[] = [
        {title:'For Beginner', items: ['About', 'Career', 'Promotion']},
        {title:'Overview', items: ['Product', 'Categories', 'Pricing']},
        {title:'Explore Us', items: ['Explore Us', 'Our Career', 'Terms & Conditions']},
        {title:'Connect Us', items: ['support@bachira.com', '021 - 555 -456', 'Sudirman, South Jakarta']},
    ]


    return (
        <footer>
            <div className="container">
                <div className="box">
                    <h2>Ba<span>chira</span></h2>
                    <p>Bachira is an online store dealing with all product Bachira provide cheap, high quality, products to customers.</p>
                </div>

                {
                    list.map((elem, index) => (
                        <ul key={index}>
                            <li><h3>{elem.title}</h3></li>
                            {
                                elem.items.map((elem,index) => (
                                    <li key={index}><Link to='/'>{elem}</Link></li>
                                ))
                            }
                        </ul>
                    ))
                }

            </div>
        </footer>
    )
}

import i1 from '../../images/section3_img1.png'
import i2 from '../../images/section3_img2.png'
import i3 from '../../images/section3_img3.png'
import './Choose.scss'

type List = {
    icon: string,
    title: string
    text: string
}

export default function Choose() {


    const list: List[] = [
        {icon: i1,  title: 'Free Delivery', text: 'Lorem ipsum dolor sit amet, consectetu adipiscing elit, sed do eiusmod tempor. Lorem ipsum dolor sit amet.'},
        {icon: i2,  title: 'Trusted Platfrom', text: 'Lorem ipsum dolor sit amet, consectetu adipiscing elit, sed do eiusmod tempor. Lorem ipsum dolor sit amet.'},
        {icon: i3,  title: 'Here For You', text: 'Lorem ipsum dolor sit amet, consectetu adipiscing elit, sed do eiusmod tempor. Lorem ipsum dolor sit amet.'}
    ]

    return (
        <div className='choose'>
            <div className="container">
                <h2>Why Choose Ba<span>chira</span>?</h2>
                <div className="content">
                    {
                        list.map((elem,index) => (
                            <div className="item" key={index}>
                                <img src={elem.icon} loading='lazy' alt="" />
                                <h3>{elem.title}</h3>
                                <p>{elem.text}</p>
                                
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

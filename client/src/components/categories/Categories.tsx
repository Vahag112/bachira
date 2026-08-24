import i1 from '../../images/fashion.png'
import i2 from '../../images/skincare.png'
import i3 from '../../images/shoes.png'
import i4 from '../../images/electronic.png'
import './Categories.scss'

type CategoriesList = {
  img: string
  name: string
  items: string
}

export default function Categories() {

  const list: CategoriesList[] = [
    { img: i1, name: 'Fashion',     items: '30.000 items' },
    { img: i2, name: 'Skincare',    items: '2,000 items' },
    { img: i3, name: 'Shoes',       items: '10,000 items' },
    { img: i4, name: 'Electronic',  items: '10,000 items' }
  ]

  return (
    <div className='categories'>
      <div className="container">
        <h2>Browse Categories of<br />The Store</h2>
        <div className="content">
          {
            list.map((elem, index)=> (
            <div className="item" key={index} style={{backgroundImage:`url(${elem.img})` }}>
              <div className="box">
                <span>{elem.name}</span>
                <p>{elem.items}</p>
              </div>
            </div>

            ))
          }
        </div>
      </div>
    </div>
  )
}

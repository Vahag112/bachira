import { Link } from 'react-router-dom'
import './NotFound.scss'

export default function NotFound() {
  return (
    <div className='notFound'>
      <div className="container">
        <h2>his page isn't available</h2>
        <Link to='/'>Main page</Link>
      </div>
    </div>
  )
}

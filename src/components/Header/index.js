import Cookies from 'js-cookie'
import {Link, useNavigate} from 'react-router-dom'
import './index.css'

const Header = () => {
    const navigate = useNavigate()
    const onLogout = () => {
        Cookies.remove('jwt_token')
        navigate('/login', {replace: true})
    }
    return(
        <nav className='nav-bar'>
            <Link to="/" className='link'>NXTFLIX</Link>
            <div className='nav-items'>
                <Link to="/" className='link'>Home</Link>
                <Link to="/watch-later" className='link'>Watch Later</Link>
                <button type="button" className='button' onClick={onLogout}>Logout</button>
            </div>
        </nav>
    )
}

export default Header
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo-white.png'
import './Header.css'

function Header() {
    return (
        <header className="site-header">
            <img className="site-logo" src={logo} alt="Logo" />


        </header>
    )
}

export default Header
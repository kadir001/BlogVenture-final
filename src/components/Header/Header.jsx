import logo from '../../assets/logo-white.png'
import './Header.css'

function Header() {
    return (
        <header className="site-header" id="top">
            <img className="site-logo" src={logo} alt="Logo" />
        </header>
    )
}

export default Header
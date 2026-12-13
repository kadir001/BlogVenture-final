
import logo from '../../assets/logo-white.png'
import './Header.css'

function Header() {
    return (
        <header className="site-header" id="top">
            <img className="site-logo" src={logo} alt="Logo" />

            <nav className="site-nav">
                <a href="#blog-overview">Alle posts</a>
            </nav>
        </header>
    )
}

export default Header

import './style.scss'
import headerLogo from '../../assets/Header/Shopper.svg'
import { useState } from 'react'
// import searchIcon from '../../assets/Header/search-Filled.svg'
const Header = () => {

    const[active,setActive] = useState('')  // Делаем state для наших ссылок в nav


    return ( 
        <header className="header">
            <div className="container">
                <div className="header_wrapper">
                  
                  <div className="header_logo">

                    <a href="#">
                        <img src={headerLogo} alt="Header Logo" />
                    </a>

                  </div>

                  <div className="header_top">

                    <div className="header_top-wrapper">

                         
                    <div className="header_search-wrapper">
                            <input className='header_search' type="text" placeholder='Search items' />
                    </div>

                        <button className="header_button-add">0 items Added</button>

                        <button className="header_button-reg"> Login or Sign up</button>

                    </div>

                  </div>

                </div>
            </div>
            
                <nav className="header_nav">
            
                    <ul className="header_nav-items">
                        <li className="header_nav-item">

                            <a onClick={(e) => {
                                e.preventDefault()
                                setActive('Features')}} href="" className={`header_nav-link ${active === 'Features' ? 'active' : ''}`}
                                >Features</a>
                        </li>

                        <li className="header_nav-item">

                             <a onClick={(e) => {
                                e.preventDefault()
                                setActive('Products')}} href="" className={`header_nav-link ${active === 'Products' ? 'active' : ''}`}
                                >Products</a>
                        </li>

                        <li className="header_nav-item">

                            <a onClick={(e) => {
                                e.preventDefault()
                                setActive('Blog')}} href="" className={`header_nav-link ${active === 'Blog' ? 'active' : ''}`}
                                >Blog</a>

                        </li>

                        <li className="header_nav-item">

                             <a onClick={(e) => {
                                e.preventDefault()
                                setActive('About')}} href="" className={`header_nav-link ${active === 'About' ? 'active' : ''}`}
                                >About</a>

                        </li>
                    </ul>
                 
                </nav>

        </header>

     );
}
 
export default Header;
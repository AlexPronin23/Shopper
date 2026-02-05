import './style.scss'

// Photos
import Facebook from '../../assets/Footer/Facebook.svg'
import Twitter from '../../assets/Footer/Twitter.svg'
import Instagram from '../../assets/Footer/Instagram.svg'

const Footer = () => {
    return ( 
        <div className="footer">
            <div className="container container-sm">

                <div className="footer_header">
                    <h2 className="footer_ready">Ready to get started?</h2>
                    <button className="footer_get">Get started</button>
                </div>

                <div className="footer_wrapper">

                    <div className="footer_left">

                        <div className="footer_title">Subscribe to our <br /> Website</div>
                        
                        <div className="footer_form">

                        <input type="text" className='footer_input' placeholder='Email address' />
                        <button className='footer_btn'>&gt;</button></div>
        
                    </div>

                    <nav className="footer_nav">
                        <ul className="footer_items">

                            <li className="footer_item">
                                <a href="" className="footer_link active">Services</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link active">About</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link active">Help</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link">Email Marketing</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link">Our Story</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link">FAQs</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link">Campaigns</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link">Benefits</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link">Contact Us</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link">Branding</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link">Team</a>
                            </li>
                            <li className="footer_item">
                                <a href="" className="footer_link">Offline</a>
                            </li>

                            <li className="footer_item">
                                <a href="" className="footer_link">Careers</a>
                            </li>
                        </ul>
                    </nav>

                </div>

                <div className="footer_bottom">

                    <div className="footer_policy">
                        <p className="footer_conditions">Terms & Conditions</p>
                        <p className="footer_privacy">Privacy Policy</p>
                    </div>

                    <div className="footer_social">
                        <img src={Facebook} alt="Facebook" />
                        <img src={Twitter} alt="Twitter" />
                        <img src={Instagram} alt="Instagram" />
                    </div>

                </div>

            </div>
        </div>
     );
}
 
export default Footer;
import './style.scss'

// Photos
import EarsPhones1 from './../../../assets/Trending/EarsPhones1.png'
import EarsPhones2 from './../../../assets/Trending/EarsPhones2.png'
import EarsPhones3 from './../../../assets/Trending/EarsPhones3.png'
import Stars from '../../../assets/Sellers/Stars.svg'
import RightArrow from '../../../assets/Sellers/RightArrow.svg'
import { useState } from 'react'

const Trending = () => {
    
    const [tabActive, setTabActive] = useState('') // State для табов
    
    return ( 
           <div className="trending">
                    <div className="container">
        
                    <h1 className="trending_title">Trending Earphones</h1>
        
                    <div className="trending_tabs">

                        <button onClick={(e) => {
                            e.preventDefault()
                            setTabActive('Earbuds')
                        }} className={`trending_tab ${tabActive === 'Earbuds' ? 'active' : ''}`}>Earbuds</button>

                        <button onClick={(e) => {
                            e.preventDefault()
                            setTabActive('Wireless')
                        }} className={`trending_tab ${tabActive === 'Wireless' ? 'active' : ''}`}>Wireless</button>

                          <button onClick={(e) => {
                            e.preventDefault()
                            setTabActive('Wired')
                        }} className={`trending_tab ${tabActive === 'Wired' ? 'active' : ''}`}>Wired</button>


                    </div>
        
                    <div className="trending_card">
        
                        <div className="trending_product">
        
                            <div className="trending_column">
        
                            <div className="trending_discount green">Save <br /> 60%</div>
                            <img src={EarsPhones1} alt="Wired headphones" className="trending_img" />
        
                            <div className="trending_info">
        
                                <h2 className="trending_name">Boat Rockerz 333</h2>
        
                                <div className="trending_reviews">
        
                                    <img src={Stars} alt="Stars" />
                                    <p className="trending_review">75 Reviews</p>
                                </div>
        
                                <p className="trending_price">20$</p>
                            </div>
        
                        </div>
                        <button className="trending_add">Add to cart</button>
        
                        </div>
                        
        
        
                         <div className="trending_product">
        
                            <div className="trending_column blue_light">
        
                           <img src={EarsPhones2} alt="Wired headphones" className="trending_img" />
        
                            <div className="trending_info">
        
                                <h2 className="trending_name">Boat Rockerz 234</h2>
        
                                <div className="trending_reviews">
        
                                    <img src={Stars} alt="Stars" />
                                    <p className="trending_review">75 Reviews</p>
                                </div>
        
                                <p className="trending_price">40$</p>
        
                            </div>
        
                        </div>
                             <button className="trending_add">Add to cart</button>
                         </div>
                     
                        
                         <div className="trending_product">
        
                            <div className="trending_column aqua">
        
                            <div className="trending_discount purple">Save <br /> 40%</div>
        
                            <img src={EarsPhones3} alt="Wired headphones" className="trending_img" />
        
                            <div className="trending_info">
        
                                <h2 className="trending_name">Boat Rockerz 323</h2>
        
                                <div className="trending_reviews">
        
                                    <img src={Stars} alt="Stars" />
                                    <p className="trending_review">75 Reviews</p>
                                </div>
        
                                <p className="trending_price">30$</p>
        
                            </div>
        
                        </div>
                            <button className="trending_add">Add to cart</button>
                         </div>
                        
                    </div>
        
                    <button className="trending_next">
        
                         <img className='trending_right' src={RightArrow} alt="Right arrow" /> 
        
                    </button>
        
                    </div>
                </div>
     );
}
 
export default Trending;
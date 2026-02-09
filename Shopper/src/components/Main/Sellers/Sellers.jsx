import './style.scss'
// Photos
import WiredHeadphones from '../../../assets/Sellers/WiredHeadphones.png'
import WirelessEarsphones1 from '../../../assets/Sellers/WirelessEarsphones1.png';
import WirelessEarsphones2 from '../../../assets/Sellers/WirelessEarsphones2.png';
import Stars from '../../../assets/Sellers/Stars.svg'
import RightArrow from '../../../assets/Sellers/RightArrow.svg'
import { useState } from 'react';

const Sellers = () => {

    const[tabActive,setTabActive] = useState('') // State для табов

    return ( 
        <div className="sellers">
            <div className="container">

            <h1 className="sellers_title">Top Sellers</h1>

            <div className="sellers_tabs">
                <button onClick={(e) => {
                    e.preventDefault()
                    setTabActive('Top picks')
                }} className={`sellers_tab ${tabActive === 'Top picks' ? 'active' : ''}`}>Top picks</button>

                <button onClick={(e) => {
                    e.preventDefault()
                    setTabActive('Watches')
                }} className={`sellers_tab ${tabActive === 'Watches' ? 'active' : ''}`}>Watches</button>
                
            </div>

            <div className="sellers_card">

                <div className="sellers_product">

                    <div className="sellers_column">

                    <div className="sellers_discount green">Save <br /> 60%</div>
                    <img src={WiredHeadphones} alt="Wired headphones" className="sellers_img" />

                    <div className="sellers_info">

                        <h2 className="sellers_name">Boat Rockerz 333</h2>

                        <div className="sellers_reviews">

                            <img src={Stars} alt="Stars" />
                            <p className="sellers_review">75 Reviews</p>
                        </div>

                        <p className="sellers_price">20$</p>
                    </div>

                </div>
                <button className="sellers_add">Add to cart</button>

                </div>
                


                 <div className="sellers_product">

                    <div className="sellers_column blue">

                   <img src={WirelessEarsphones1} alt="Wired headphones" className="sellers_img" />

                    <div className="sellers_info">

                        <h2 className="sellers_name">Boat Rockerz 234</h2>

                        <div className="sellers_reviews">

                            <img src={Stars} alt="Stars" />
                            <p className="sellers_review">75 Reviews</p>
                        </div>

                        <p className="sellers_price">40$</p>

                    </div>

                </div>
                     <button className="sellers_add">Add to cart</button>
                 </div>
             
                
                 <div className="sellers_product">

                    <div className="sellers_column purple">

                    <div className="sellers_discount purple">Save <br /> 40%</div>

                    <img src={WirelessEarsphones2} alt="Wired headphones" className="sellers_img" />

                    <div className="sellers_info">

                        <h2 className="sellers_name">Boat Rockerz 323</h2>

                        <div className="sellers_reviews">

                            <img src={Stars} alt="Stars" />
                            <p className="sellers_review">75 Reviews</p>
                        </div>

                        <p className="sellers_price">30$</p>

                    </div>

                </div>
                    <button className="sellers_add">Add to cart</button>
                 </div>
                
                
                
            </div>

            <button className="sellers_next">

                 <img className='sellers_right' src={RightArrow} alt="Right arrow" /> 

            </button>

            </div>
        </div>
     );
}
 
export default Sellers;
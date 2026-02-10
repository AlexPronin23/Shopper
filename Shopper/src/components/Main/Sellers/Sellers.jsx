import './style.scss'
// Photos
import WiredHeadphones from '../../../assets/Sellers/WiredHeadphones.png'
import WirelessEarsphones1 from '../../../assets/Sellers/WirelessEarsphones1.png';
import WirelessEarsphones2 from '../../../assets/Sellers/WirelessEarsphones2.png';
import Stars from '../../../assets/Sellers/Stars.svg'
import RightArrow from '../../../assets/Sellers/RightArrow.svg'
import { useState } from 'react';
import Card from '../Card/Card';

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
                <Card 
                precent = '60' 
                src={WiredHeadphones}
                alt='Wired headphones' 
                name = 'Boat Rockerz 333' 
                stars={Stars} 
                price= '20'
                theme = 'green'
                />
    
                <Card 
                precent = '60' 
                src={WirelessEarsphones1}
                alt='Wireless Earsphones1' 
                name = 'Boat kerz 234' 
                stars={Stars} 
                price= '40'
                theme = 'blue'
                none = 'none'
                />
    
                <Card 
                precent = '60' 
                src={WirelessEarsphones2}
                alt='Wireless Earsphones' 
                name = 'Boat Rockerz 323' 
                stars={Stars} 
                price= '30'
                theme = 'purple'
                />

            </div>

            <button className="sellers_next">

                 <img className='sellers_right' src={RightArrow} alt="Right arrow" /> 

            </button>

            </div>
        </div>
     );
}
 
export default Sellers;
import './style.scss'

// Photos
import Picture1 from '../../../assets/Launches/Picture1.png'
import Picture2 from '../../../assets/Launches/Picture2.png'
import LeftArrow from '../../../assets/Launches/LeftArrow.png'
import RightArrow from '../../../assets/Launches/RightArrow.png'

const Launches = () => {
    return ( 
        <div className="launches">
            {/* <div className="container"> */}

                <h1 className="launches_title">New launches</h1>

                <div className="launches_content">

                        <button className='launches_previous'>
                            <img src={LeftArrow} alt="Previous" />
                        </button>

                       
                    <div className="launches_img">

                        <img className='launches_picture' src={Picture1} alt="Picture1" />
                        <img className='launches_picture' src={Picture2} alt="Picture2" />

                    </div>

                    <div className="launches_text">
                        
                        <h2 className="launches_model">Airdrop 500 Anc</h2>

                        <p className="launches_descr">Lorem ipsum is a placeholder text commonly used to <br /> demonstrate the visual form of a product ... Read More</p>

                        <div className="launches_price">Price:  <span>$45.99</span></div>

                        <div className="launches_colors">

                            <button className="launches_black active"></button>

                            <button className="launches_yellow"></button>

                            <button className="launches_blue"></button>

                        </div>

                        <div className="launches_buttons">

                            <button className='launches_add'>Add to cart</button>
                            <a href="#" className="launches_explore">Explore More</a>
                            
                        </div>


                    </div>
                     <button className='launches_next'>
                            <img src={RightArrow} alt="Next" />
                        </button>


                </div>

            </div>
        // </div>
     );
}
 
export default Launches;
import './style.scss';
import FirstAirpods from '../../../assets/Features/FirstAirpods.png'
import SecondAirpods from '../../../assets/Features/SecondAirpods.png'
import ThirdAirpods from '../../../assets/Features/ThirdAirpods.png'

const Features = () => {
    return ( 
        <div className="features">
            <div className="container">
                 <h1 className="features_title">Apple wireless Airpod</h1>
                <div className="features_wrapper">
                      
                    <div className="features_earphones">

                        <div className="features_airpods">
                            <img className='features_airpod' src={FirstAirpods} alt="First Airpods" />
                            <img className='features_airpod'src={SecondAirpods} alt="Second Airpods" />
                            <img className='features_airpod'src={ThirdAirpods} alt="Third Airpods" />
                        </div>
                          <p className="features_price">Price : <span>$45.99</span></p>
                    </div>

                  <div className="features_right">
                    
                    <h2 className="features_secondtitle">Our Featured Products</h2>

                    <p className="features_descr">Lorem ipsum is a placeholder text commonly <br /> used to demonstrate the visual form of a <br /> product</p>

                    <div className="features_action">
                        <button className="features_btn">Add to cart</button>
                        <a href="#" className="features_link">View more</a>
                    </div>

                    </div>  

                </div>

            </div>
        </div>
     );
}
 
export default Features;
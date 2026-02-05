import './style.scss'
import GroupOfPeople from '../../../assets/Hero/GroupofPeople.png'
import Video from '../../../assets/Hero/Video.png'
import Headphones from '../../../assets/Hero/Headphones.png'
import LabelUnderHeadphones from '../../../assets/Hero/Label.png'
const Hero = () => {
    return ( 
        <div className="hero">
            <div className="container">
                <div className="hero_wrapper">
                    <div className="hero_left">

                        <h1 className="hero_title">Discover Our <br /> Latest  Products</h1>
                        <p className="hero_descr">Lorem ipsum is a placeholder text commonly used <br /> to demonstrate the visual form of a product</p>
                        <button className="hero_btn">Buy now</button>

                        <div className="hero_reviews">
                            <img src={GroupOfPeople} alt="Group of People" />
                            <p className="hero_count">15k Well <br />Reviews</p>
                        </div>

                    </div>

                    <div className="hero_video">
                        <img src={Video} alt="People listen music" />
                        <p className='hero_playVideo'>Play Video</p>
                    </div>

                        <div className="hero_beets">
                            <div className="hero_headphones">
                                <img src={Headphones} alt="Headphones" />
                                <p className="hero_price">$50</p>
                            </div>
                              <img src={LabelUnderHeadphones} alt="Hero label" className="hero_label" />
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default Hero;
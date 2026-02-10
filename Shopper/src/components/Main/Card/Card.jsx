import './style.scss'

const Card = ({precent, src, alt,name,stars,price,theme, none}) => {
    return ( 

        <div className="card_product">
        
                            <div className={`card_column ${theme}`}>
        
                            <div className={`card_discount ${theme} ${none}`}>Save <br /> {precent} %</div>
        
                            <img src={src} alt={alt} className="card_img" />
        
                            <div className="card_info">
        
                                <h2 className="card_name">{name}</h2>
        
                                <div className="card_reviews">
        
                                    <img src={stars} alt="Stars" />
                                    <p className="card_review">75 Reviews</p>
                                </div>
        
                                <p className="card_price">{price} $</p>
        
                            </div>
        
                        </div>
                            <button className="card_add">Add to cart</button>
                         </div>
     );
}
 
export default Card;
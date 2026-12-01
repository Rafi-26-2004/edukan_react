
function Productcard({ product, onAddToCart }) {
    return (
        <div className="product-card">

            <img 
                src={product.image}
                alt={product.name}
                className="product-image"/>

            <h3>{product.name}</h3>

            <p className="product-category">
                {product.category}
            </p>

            <p className="product-price">
                Price: ₹{product.price}
            </p>

            <button 
                className="add-cart-btn"
                onClick={() => onAddToCart(product)}
                >
                    Add to Cart
            </button>
        </div>
    )
}

export default Productcard;

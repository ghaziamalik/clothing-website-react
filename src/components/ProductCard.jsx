const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card product-card h-100">
        <img 
          src={product.image} 
          className="card-img-top product-img" 
          alt={product.name}
        />
        <div className="card-body d-flex flex-column p-4">
          <h6 className="card-title product-title">{product.name}</h6>
          <p className="text-muted mb-3">Category: <strong>{product.category}</strong></p>
          <div className="product-price mb-4">${product.price}</div>
          <button 
            className="btn btn-primary w-100 mt-auto"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart ✨
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

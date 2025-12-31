
import './Product.css';

function Product({image,name,price,rating, count, onAdd, onRemove, onDelete}) {
    return (
      <div className="product">
        <img src={image} alt={name} />
        <h3>{name}</h3>
        <div className="desc">
          <p className="price">${price}</p>
          <p className="rating">★ {rating}/7</p>
        </div>

        <div className="inCart">
        <button onClick={onRemove} disabled={count === 0}>-</button>  
        <p>{count}</p>
        <button onClick={onAdd}>+</button>
        <button className="delete-btn" onClick={onDelete}>Delete</button>
        </div>
        

      </div>
    )
  }

  
export default Product;
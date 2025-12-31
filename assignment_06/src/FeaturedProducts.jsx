import './FeaturedProducts.css';
import React, {useState} from "react";
import Product from "./Product.jsx";
import basicstussywhite from './assets/basicstussywhite.png';
import dragonteeblack from './assets/dragonteeblack.png';
import paristee1 from './assets/paristee1.png';
import longsleeve from './assets/longsleevepigment.png';
import stussycrew from './assets/stussycrew.png';
import fadedfleece from './assets/fadedfleece.png';
import whitefleece from './assets/whitefleece.png';
import establishedblack from './assets/establishedblack.png';
import classicjeans from './assets/classicjeans.png';
import relaxedjeans from './assets/relaxedjeansdenim.png';
import AddProductForm from "./AddProductForm.jsx";

function FeaturedProducts() {
    const [cart, setCart] = useState({});
    
    const [products, setProducts] = useState([
      {
        id: 1,
        image: basicstussywhite,
        name: "Basic Stussy Hoodie",
        price: 130,
        rating: 6,
      },
      {
        id: 2,
        image: dragonteeblack,
        name: "Dragon Tee Black",
        price: 45,
        rating: 6,
      },
      {
        id: 3,
        image: paristee1,
        name: "Paris Tee",
        price: 45,
        rating: 6,
      },
      {
        id: 4,
        image: longsleeve,
        name: "Long Sleeve Pigment",
        price: 90,
        rating: 6,
      },
      {
        id: 5,
        image: stussycrew,
        name: "Stussy Crewneck",
        price: 110,
        rating: 6,
      },
      {
        id: 6,
        image: fadedfleece,
        name: "Faded Fleece Sweats",
        price: 80,
        rating: 6,
      },
      {
        id: 7,
        image: whitefleece,
        name: "White Fleece Sweats",
        price: 80,
        rating: 6,
      },
      {
        id: 8,
        image: establishedblack,
        name: "Established Black Sweats",
        price: 80,
        rating: 6,
      },
      {
        id: 9,
        image: classicjeans,
        name: "Classic Denim Jeans",
        price: 130,
        rating: 6,
      },
      {
        id: 10,
        image: relaxedjeans,
        name: "Relaxed Denim Jeans",
        price: 130,
        rating: 6,
      },
    ]);
    
    const handleAdd = (id) => {
        setCart((prev) => ({
            ...prev,
            [id]: (prev[id] || 0) + 1
        }));
    };

    const handleAddProduct = (newProduct) => {
      setProducts([...products, newProduct]);
    }

    const handleRemove = (id) => {
        setCart((prev) => {
            const newCart = {...prev};
            if ((newCart[id] || 0) > 1) {
                newCart[id] = newCart[id] - 1;
            } else {
                delete newCart[id];
            }
            return newCart;
        });
    }

    const handleDelete = (id) => {
      setProducts(products.filter(p => p.id !== id));
      const newCart = { ...cart };
      delete newCart[id];
      setCart(newCart);
    }

    let totalCount = 0;
    for(const quantity of Object.values(cart)) {
        totalCount += quantity;
    }

    let totalPrice = 0;
    for(const product of products) {
        const quantity = cart[product.id] || 0;
        totalPrice += (quantity * product.price);
    }

    return (
      <section id="featured" className="featured">
        <h2>Featured Products</h2>
        <AddProductForm onAddProduct={handleAddProduct} />
        <div className="cartsummary floating">
            <p>Item Count: {totalCount}</p>
            <p>Total Price: ${totalPrice}</p>
        </div>

        <div className="productgrid">
          {products.map((p) => (
            <Product 
            key={p.id} {...p}
            count = {cart[p.id] || 0}
            onAdd = {() => handleAdd(p.id)}
            onRemove = {() => handleRemove(p.id)}
            onDelete={() => handleDelete(p.id)} />
          ))}
        </div>
      </section>
    )
  }
  
export default FeaturedProducts;
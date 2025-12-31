import React, {useState} from "react";
import './AddProductForm.css';

function AddProductForm({ onAddProduct}) {
    const [name, setName] = useState("");
    const [image, setImage] = useState("");
    const [price, setPrice] = useState("");
    const [rating, setRating] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newProduct = {
            id: Date.now(),
            name,
            image,
            price: parseFloat(price),
            rating: parseInt(rating),
        };

        onAddProduct(newProduct);
        setName("");
        setImage("");
        setPrice("");
        setRating("");
    };

    return (
        <form onSubmit={handleSubmit} className="productForm">
            <input type="text" placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input type="text" placeholder="Image Path" value={image} onChange={(e) => setImage(e.target.value)} required />
            <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
            <input type="number" placeholder="Rating (1-7)" value={rating} onChange={(e) => setRating(e.target.value)} required />
            <button type="submit">Add Product</button>
        </form>
    );
}

export default AddProductForm;
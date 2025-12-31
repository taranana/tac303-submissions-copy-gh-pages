import './App.css';
import NavBar from './navBar.jsx';
import headerimg from './assets/headerimg.png';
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



function Header() {
  return(
    <header className="headerClass" id="home">
      
      <div className = "image">
        <img src={headerimg} />
      </div>
      <div className = "break"><p></p></div>
      <div className = "text"><h1>six/seven</h1>
      <p>Premium Fabrics Sourced Ethically</p>
      </div>

    </header>

  )
}

function BreakDiv() {
  return (
    <div className="break2"></div>
  )
}

function Product({image,name,price,rating}) {
  return (
    <div className="product">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <div className="desc">
        <p className="price">${price}</p>
        <p className="rating">★ {rating}/7</p>
      </div>
    </div>
  )
}

function FeaturedProducts() {
  const products = [
    {
      image: basicstussywhite,
      name: "Basic Stussy Hoodie",
      price: 130,
      rating: 6,
    },
    {
      image: dragonteeblack,
      name: "Dragon Tee Black",
      price: 45,
      rating: 6,
    },
    {
      image: paristee1,
      name: "Paris Tee",
      price: 45,
      rating: 6,
    },
    {
      image: longsleeve,
      name: "Long Sleeve Pigment",
      price: 90,
      rating: 6,
    },
    {
      image: stussycrew,
      name: "Stussy Crewneck",
      price: 110,
      rating: 6,
    },
    {
      image: fadedfleece,
      name: "Faded Fleece Sweats",
      price: 80,
      rating: 6,
    },
    {
      image: whitefleece,
      name: "White Fleece Sweats",
      price: 80,
      rating: 6,
    },
    {
      image: establishedblack,
      name: "Established Black Sweats",
      price: 80,
      rating: 6,
    },
    {
      image: classicjeans,
      name: "Classic Denim Jeans",
      price: 130,
      rating: 6,
    },
    {
      image: relaxedjeans,
      name: "Relaxed Denim Jeans",
      price: 130,
      rating: 6,
    },
  ];

  return (
    <section id="featured" className="featured">
      <h2>Featured Products</h2>
      <div className="productgrid">
        {products.map((p, i) => (
          <Product key={i} {...p} />
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return(
    <footer className="footerClass">
      <p>University of Southern California - Sep 2025</p>
    </footer>
  )
}


function App() {

  return (
    <>

      <NavBar/>
      <Header/>
      <BreakDiv/>
      <FeaturedProducts/>
      <Footer/>
    </>
  )
}

export default App

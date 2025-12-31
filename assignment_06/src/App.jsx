import './App.css';
import Header from './Header.jsx';
import NavBar from './navBar.jsx';
import FeaturedProducts from './FeaturedProducts.jsx';
import Footer from './Footer';


function BreakDiv() {
  return (
    <div className="break2"></div>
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

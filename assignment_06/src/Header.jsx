import './Header.css';
import headerimg from './assets/headerimg.png';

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

export default Header;
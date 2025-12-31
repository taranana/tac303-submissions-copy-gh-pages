import './NavBar.css';


function NavBar() {
    return (
        <>

            <nav className="navBar">
                <a href="#home" className="logo">six/seven</a>
                <ul className="navLinks">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#featured">Featured Products</a></li>
                </ul>
            </nav>
        
        </>
    )
}

export default NavBar;
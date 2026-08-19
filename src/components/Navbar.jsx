function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        AI<span>Learn</span>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#webinar">Webinar</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a href="#register" className="nav-button">
        Register Now
      </a>
    </nav>
  );
}

export default Navbar;
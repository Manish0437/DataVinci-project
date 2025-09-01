import './Header.css';
const Header = () => {
  return (
    <>
      <nav className="sm-nav-bar">
        <ul className="nav-links">
          <li>
            <img src="/hamburger-icon.png" alt="hamburger-icon" className="hamburger-icon" />
          </li>
          <li>
            <img src="/website-logo.png" alt="website-logo" className="website-logo" />
          </li>
          <ul className="icon-container">
            <li>
              <img src="/profile-icon.png" alt="profile-icon" className="profile-icon" />
            </li>
            <li>
              <img src="/search-icon.png" alt="search-icon" className="search-icon" />
            </li>
            <li style={{ position: 'relative' }}>
              <div className='cart-icon'></div>
              <p className='cart-count'>0</p>
            </li>
          </ul>
        </ul>
      </nav>
      <nav className="lg-nav-bar">
        <ul className="nav-links">
          <li>
            <p className='nav-text'>WHICH MANUKA IS FOR ME?</p>
          </li>
          <li>
            <p className='nav-link-item'>Shop</p>
          </li>
          <li>
            <p className='nav-link-item'>Explore</p>
          </li>
          <li>
            <img src="/website-logo.png" alt="website-logo" className="website-logo" />
          </li>
          <li>
            <p className='nav-link-item'>About</p>
          </li>
          <li>
            <p className='nav-link-item'>Rewards</p>
          </li>
          <li>
            <p className='nav-link-item'>Contact</p>
          </li>
          <ul className="icon-container">
            <li>
              <img src="/profile-icon.png" alt="profile-icon" className="profile-icon" />
            </li>
            <li>
              <img src="/search-icon.png" alt="search-icon" className="search-icon" />
            </li>
            <li style={{ position: 'relative' }}>
              <div className='cart-icon'></div>
              <p className='cart-count'>0</p>
            </li>
          </ul>
        </ul>
      </nav>
    </>
  );
};

export default Header;

import { useState } from "react";

//Title component for title section: Logo
const Title = () => {
  return (
    <a href="/">
      <img
        className="logo"
        src="https://img.magnific.com/premium-vector/online-food-order-logo-icon_61778-45.jpg"
        alt="Food Fire Logo"
      />
    </a>
  );
};
//Header component for header section: Logo, Nav Items
const Header = () => {
  // use useState for user logged in or logged out
  const [isLoggedin, setIsLoggedin] = useState(true);

  return (
    <div className="header">
      <div className="logo-container">
        <Title />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>
            <i className="fa-solid fa-cart-shopping"></i>
          </li>
          <li>
            {/* use conditional rendering for login and logout */}
            {isLoggedin ? (
              <button
                className="logout-btn"
                onClick={() => setIsLoggedin(false)}>
                Logout
              </button>
            ) : (
              <button
                className="login-btn"
                onClick={() => setIsLoggedin(true)}>
                Login
              </button>
            )}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;

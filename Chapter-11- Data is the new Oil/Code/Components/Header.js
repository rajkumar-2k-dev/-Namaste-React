import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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

  //   1. if no dependency array:
  //    useEffect runs on every render.

  // 2. if dependency with empty array ([]):
  //    useEffect runs only once after initial render.

  // 3. if dependency with state var array ([isLoggedin]):
  //    useEffect runs on initial render and whenever isLoggedin changes.

  useEffect(() => {
    //console.log("useEffect rendered...");
  }, []);

  //console.log("heared component rendered...");

  return (
    <div className="header">
      <div className="logo-container">
        <Title />
      </div>
      <div className="nav-items">
        <ul>
          <Link to={"/"}>
            <li>Home</li>
          </Link>
          <Link to={"/about"}>
            <li>About</li>
          </Link>
          <Link to={"/contact"}>
            <li>Contact</li>
          </Link>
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
              <button className="login-btn" onClick={() => setIsLoggedin(true)}>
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

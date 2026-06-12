// Footer component for footer section
const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="footer">
      Created By
      <i className="fa-solid fa-heart"></i>
      <a
        href="https://www.linkedin.com/in/rajkumar-v/"
        target="_blank">
        Rajkumar
      </a>
      <i className="fa-solid fa-copyright"></i>
      {"2026"}
      <strong>
        Food<span>Order</span>
      </strong>
    </div>
  );
};

export default Footer;

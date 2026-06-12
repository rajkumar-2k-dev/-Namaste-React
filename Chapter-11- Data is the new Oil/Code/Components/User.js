import { useEffect } from "react";

const User = (props) => {
  const { name, location } = props;

  useEffect(() => {
    // const timer = setInterval(() => {
    //   console.log("NAMASTE REACT!!!");
    // }, 1000);

    //API call

    return () => {
      //clearInterval(timer);
      console.log("useEffect Return");
    };
  }, []);

  return (
    <div className="user-card">
      <img src={avatar_url} alt="profile" className="user-image" />

      <h2>{name}</h2>

      <h3>📍 {location}</h3>

      <p>{bio}</p>
    </div>
  );
};

export default User;

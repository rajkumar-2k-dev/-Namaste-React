import { IMG_CDN_URL } from "../../../public/Common/constants";

// Restaurant card component: Image, name, cuisine, rating
const RestaurantCard = ({
  cloudinaryImageId,
  name,
  cuisines,
  areaName,
  sla,
  costForTwo,
  avgRatingString,
}) => {
  return (
    <div className="card-container">
      <img src={IMG_CDN_URL + cloudinaryImageId} />
      <h2>{name}</h2>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{areaName}</h4>
      <span>
        <h4>
          <i className="fa-solid fa-star"></i>
          {avgRatingString}
        </h4>
        <h4>{sla?.lastMileTravelString}</h4>
        <h4>{costForTwo}</h4>
      </span>
    </div>
  );
};

export const withPromotedLable = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="promoted-card">
        <label className="promoted-label">Promoted</label>
        <RestaurantCard {...props.restInfo} />
      </div>
    );
  };
};

export default RestaurantCard;

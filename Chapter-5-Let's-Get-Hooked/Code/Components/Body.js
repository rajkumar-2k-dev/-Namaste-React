import { restaurantList as restaurantData } from "../Utils/constants/";
import { useState } from "react";
import Restaurant from "./Restaurant";

// Body Component for body section: It contain all restaurant cards
// We are mapping restaurantList array and passing data to RestaurantCard component as props with unique key as index
const Body = () => {
  const [restaurantList, setRestaurantList] =
    useState(restaurantData);
  return (
    <>
      <div className="filter-container">
        <button
          className="filter-btn filter-btn--top-rated"
          onClick={() => {
            const filteredResList = restaurantList.filter(
              (res) => res.data.avgRating > 4,
            );
            setRestaurantList(filteredResList);
          }}>
          Top Rated Restaurants
        </button>
      </div>
      <div className="restaurant-list">
        {restaurantList.map((restaurant) => {
          return (
            <Restaurant
              key={restaurant.data.id}
              {...restaurant.data}
            />
          );
        })}
      </div>
    </>
  );
};

export default Body;

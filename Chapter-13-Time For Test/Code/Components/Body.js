import { restaurantList as restaurantData } from "../Utils/constants/";
import { useState, useEffect } from "react";
import RestaurantCard, { withPromotedLable } from "./RestaurantCard";
import { FOODFIRE_API_URL } from "../../../public/Common/constants";
import Shimmer from "./Shimmer";

// Body Component for body section: It contain all restaurant cards
// We are mapping restaurantList array and passing data to RestaurantCard component as props with unique key as index
const Body = () => {
  const [restaurantList, setRestaurantList] = useState([]);
  const [filteredResList, setFilteredResList] = useState([]);
  const [searchTxt, setSearchTxt] = useState("");
  const RestaurantCardPromoted = withPromotedLable(RestaurantCard);

  const getRestaurant = async () => {
    try {
      const res = await fetch(FOODFIRE_API_URL);
      const json = await res.json();

      const checkJsonData = (jsonData) => {
        for (let i = 0; i < jsonData?.data?.cards?.length; i++) {
          const checkData =
            jsonData?.data?.cards[i]?.card?.card?.gridElements?.infoWithStyle
              ?.restaurants;

          if (checkData !== undefined) {
            return checkData;
          }
        }

        return [];
      };

      const resData = checkJsonData(json);

      setRestaurantList(resData);
      setFilteredResList(resData);
    } catch (error) {
      console.log("API Error:", error);
    }
  };
  useEffect(() => {
    getRestaurant();
  }, []);
  return (
    <>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search restaurant ..."
          value={searchTxt}
          onChange={(e) => {
            setSearchTxt(e.target.value);
          }}
        />

        <button
          className="search-btn"
          onClick={() => {
            if (!searchTxt.trim()) {
              setFilteredResList(restaurantList);
              return;
            }

            const filteredData = restaurantList.filter((res) =>
              res.info.name.toLowerCase().includes(searchTxt.toLowerCase()),
            );

            setFilteredResList(filteredData);
          }}>
          Search
        </button>
      </div>

      {restaurantList.length === 0 ? (
        <Shimmer />
      ) : (
        <div className="restaurant-list">
          {filteredResList.map((restaurant) => {
            {
              console.log(restaurant);
            }
            return restaurant.info.promoted ? (
              <RestaurantCardPromoted restInfo={restaurant.info} />
            ) : (
              <RestaurantCard key={restaurant.info.id} {...restaurant.info} />
            );
          })}
        </div>
      )}
    </>
  );
};

export default Body;

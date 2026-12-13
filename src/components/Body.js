import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {
  //Local State Variable -Super Powerful variable
  const [listOfRestaurants, setListOfRestaurant] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);

  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.925483&lng=77.5500071&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING ",
    );

    const json = await data.json();
    // console.log(
    //   json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants,
    // );

    // console.log(json);

    const restaurants =
      json?.data?.cards?.[4]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants || [];

    const ids = restaurants.map((res) => res.info.id);

    setListOfRestaurant(restaurants);
    setFilteredRestaurant(restaurants);
  };

  //Conditional Rendering
  // if (listOfRestaurants.length === 0) {
  //   return <Shimmer />;
  // }

  //Normal JS variable
  //   let listOfRestaurants = [
  //     {
  //       data: {
  //         id: "3455",
  //         name: "Dominos",
  //         cuisine: ["Burger", "Indian", "Veg"],
  //         rating: "4.5",
  //       },
  //     },
  //     {
  //       data: {
  //         id: "3457",
  //         name: "KFC",
  //         cuisine: ["Burger", "Indian", "Veg"],
  //         rating: "3.7",
  //       },
  //     },
  //     {
  //       data: {
  //         id: "3458",
  //         name: "MCD",
  //         cuisine: ["Burger", "Indian", "Veg"],
  //         rating: "4.1",
  //       },
  //     },
  //   ];

  const onlineStatus = useOnlineStatus();
  if (onlineStatus === false) {
    return <h1>Looks Like your offline Check your internet Connection</h1>;
  }

  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            onClick={() => {
              //Filter the RestaurantCard and update the UI
              console.log(searchText);
              const filteredlist = listOfRestaurants.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase()),
              );
              setFilteredRestaurant(filteredlist);
            }}
          >
            Search
          </button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            //Filter Logic Here
            const filteredlist = listOfRestaurants.filter(
              (res) => res.info.avgRating > 4.3,
            );
            setFilteredRestaurant(filteredlist);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>
      <div className="res-container">
        {filteredRestaurant.map((restaurant, index) => (
          <Link
            key={restaurant.info.id + "-" + index}
            to={"/restaurants/" + restaurant.info.id}
          >
            {" "}
            <RestaurantCard resData={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;

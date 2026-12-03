import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";

const Body = () => {
  //Local State Variable -Super Powerful variable
  const [listOfRestaurants, setListOfRestaurant] = useState([
    {
      data: {
        id: "3455",
        name: "Dominos",
        cuisine: ["Burger", "Indian", "Veg"],
        rating: "4.5",
      },
    },
    {
      data: {
        id: "3456",
        name: "Pizzahut",
        cuisine: ["Burger", "Indian", "Veg"],
        rating: "3.8",
      },
    },
    {
      data: {
        id: "3457",
        name: "KFC",
        cuisine: ["Burger", "Indian", "Veg"],
        rating: "4.1",
      },
    },
  ]);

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

  return (
    <div className="body">
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            //Filter Logic Here
            const filteredlist = listOfRestaurants.filter(
              (res) => res.data.rating > 4,
            );
            setListOfRestaurant(filteredlist);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>
      <div className="res-container">
        {listOfRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.data.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;

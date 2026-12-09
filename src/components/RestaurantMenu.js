import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { MENU_API_URL } from "../utils/constant";

const RestaurantMenu = () => {
  const [resInfo, setResInfo] = useState(null);

  const { resId } = useParams();

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const data = await fetch(MENU_API_URL + resId);

    const json = await data.json();
    console.log(json);
    setResInfo(json.data);
  };

  if (resInfo === null) {
    return <Shimmer />;
  }

  const { name, cuisines, avgRating, costForTwo, sla, cloudinaryImageId } =
    json?.data?.cards?.[2]?.card?.card?.info;

  const menuCards = json?.data?.cards?.find((card) => card?.groupedCard)
    ?.groupedCard?.cardGroupMap?.REGULAR?.cards;

  return (
    <div className="menu">
      <img
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          cloudinaryImageId
        }
        alt={name}
      />

      <h1>{name}</h1>
      <h3>{cuisines?.join(", ")}</h3>
      <h3>{sla?.deliveryTime} minutes</h3>
      <h3>{costForTwo}</h3>
      <h3>Menu</h3>
      <ul>
        {menuCards.map((category) =>
          category.card.card.itemCards?.map((item) => (
            <li key={item.card.info.id}>{item.card.info.name}</li>
          )),
        )}
      </ul>
    </div>
  );
};

export default RestaurantMenu;

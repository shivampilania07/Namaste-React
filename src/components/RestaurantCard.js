import { CDN_URL } from "../utils/constant";

const RestaurantCard = (props) => {
  const { resData } = props;

  const { cloudinaryImageId, name, rating, cuisine, costForTwo, deliveryTime } =
    resData.data;

  return (
    <div className="res-card">
      <img className="res-logo" src={CDN_URL} />
      <h4>{name}</h4>
      <h4>{cuisine.join(", ")}</h4>
      <h4>{rating}</h4>
    </div>
  );
};

export default RestaurantCard;

import { CDN_URL } from "../utils/constant";

const RestaurantCard = (props) => {
  const { resData } = props;

  const { name, cuisines, avgRating, cloudinaryImageId } = resData.info;

  const imageUrl =
    "https://media-assets.swiggy.com/swiggy/image/upload/" + cloudinaryImageId;

  return (
    <div className="res-card">
      <img src={imageUrl} alt={name} />

      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
    </div>
  );
};

export default RestaurantCard;

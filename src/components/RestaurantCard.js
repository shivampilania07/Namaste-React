import { CDN_URL } from "../utils/constant";

const RestaurantCard = (props) => {
  const { resData } = props;

  // console.log(resData);

  const { name, cuisines, avgRating, cloudinaryImageId } = resData.info;

  const imageUrl =
    "https://media-assets.swiggy.com/swiggy/image/upload/" + cloudinaryImageId;

  return (
    <div className="m-4 p-4 w-[250px] rounded-lg bg-green-400 hover:bg-amber-300">
      <img className="border rounded-lg" src={imageUrl} alt={name} />

      <h3 className="font-bold py-2 text-lg">{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
    </div>
  );
};

export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black  text-white m-2 p-2 rounded-lg">
          Promoted
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;

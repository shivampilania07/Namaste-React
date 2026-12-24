import { render, screen } from "@testing-library/react";
import RestaurantCard from "../RestaurantCard";
import MOCK_DATA from "../mocks/resData.json";

it("Should render Restaurant Card Component With props data ", () => {
  render(<RestaurantCard resData={MOCK_DATA} />);

  const name = screen.getByAltText("McDonald's");
  expect(name).toBeInTheDocument();
});

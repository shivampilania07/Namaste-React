import { fireEvent, render, screen } from "@testing-library/react";
import Header from "../Header";
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import { BrowserRouter } from "react-router-dom";

it("Should Render my header component with a login button", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );

  //Assertion

  const loginButton = screen.getByRole("button", { name: "Login" });

  //   const loginButton = screen.getByText("Login");
  expect(loginButton).toBeInTheDocument();
});

it("Should Render my header component with a cart items count", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );

  //Assertion

  const cartItems = screen.getByText("Cart (0 items)");

  //   const loginButton = screen.getByRole("button", { name: "Login" });

  //   const loginButton = screen.getByText("Login");
  expect(cartItems).toBeInTheDocument();
});

it("Should Render my header component with a cart items", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );

  //Assertion

  const cartItems = screen.getByText(/Cart/);

  //   const loginButton = screen.getByRole("button", { name: "Login" });

  //   const loginButton = screen.getByText("Login");
  expect(cartItems).toBeInTheDocument();
});

it("Should Change login to Logout on Click", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );

  //Assertion

  const loginButton = screen.getByRole("button", { name: "Login" });

  fireEvent.click(loginButton);

  const logoutButton = screen.getByRole("button", { name: "Logout" });

  expect(logoutButton).toBeInTheDocument();
});

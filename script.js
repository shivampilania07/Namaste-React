import React from "react";
import ReactDOM from "react-dom/client";

//React.createElement => Object => HTMLElement(render)

// const heading = React.createElement("h1", { id: "heading" }, "Namaste react");

//JSX -- JSX is not HTML in JS.(HTML like syntax)--More like XML
//JSX -- transpiled before it reaches the JS Engine. -- PARCEL -- Babel

//JSX => Babel Transpiles it to -> React.createElement => ReactElement -> Object => HTMLElement(render)
// const jsxHeading = <h1 id="heading">Welcome to Namaste React!!</h1>;

//React Component
//Class Based Component -- OLD WAY
//Functional Component -- NEW WAY

//React Functional Component -- A JS Function return React Element.
// const HeadingComponent = () => {
//   return <h1 className="heading">Namaste React Functional Component</h1>;
// };

//Component Composition

// const elem = <span>React Element</span>;

// const Title = () => (
//   <h1 id="heading" className="heading">
//     Welcome to Namaste React!!
//   </h1>
// );

// const data = api.getData();

// {Javascript code} --- i can run js code inside react component

//JSX automatically sanitize my data if i call it in React Functional Component. no one can attack on my jsx

//react is readable because we use JSX

// const HeadingComponent = () => (
//   <div id="container">
//     {Title()}
//     <Title />
//     <Title></Title>
//     <h1 className="heading">Namaste React Functional Component</h1>
//   </div>
// );

//HeadingComponent === HeadingComponent2 (Both are same)

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(jsxHeading); //This is the way react element rendered ...

// root.render(<HeadingComponent />); //This is how the react functional component is rendered...

//How Make an App (Food Ordering App)

/*

-- Layout Of Our Application 

Header
  - Logo 
  - Nav Items
Body 
  - Search 
  - RestraurantContainer 
   - Restraurant Card 
Footer 
  - Copyright 
  - Links 
  - Address 
  - Contact
*/

const Header = () => {
  return (
    <div className="header">
      <div>
        <img
          className="logo"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnvKboyK6kwh2UpsMVzEmOpyXesifm51BYoD8mVaSf91U6trXxP3rpVuQo&s=10"
          alt="Logo"
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const RestaurantCard = (props) => {
  const { resName, cuisine } = props;
  return (
    <div className="res-card">
      <img
        className="res-logo"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW499AHfXwCzKchY7SSG6aD2rPf_aYcgc4rdRhG-lfxrkM3kSfF04oZxM&s=10"
        alt="Biryani"
      />
      <h3>{resName}</h3>
      <h4>{cuisine}</h4>
      <h4>4.4 stars</h4>
      <h4>38 minutes</h4>
    </div>
  );
};

const resList = [];

const Body = () => {
  return (
    <div className="body">
      <div className="search">Search</div>
      <div className="res-container">
        <RestaurantCard
          resName="Meghna Foods"
          cuisine="Biryani,North Indian,Asian"
        />
        <RestaurantCard resName="KFC" cuisine="Burger, Fast Food" />

        {/* {resList.map((restaurant) => (
          <RestaurantCard key={restaurant.data.id} resData={restaurant} />
        ))} */}
      </div>
    </div>
  );
};

//Not using keys is not acceptable <<< indexes(last option if id is not present) <<< unique id

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);

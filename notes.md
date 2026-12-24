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
// return <h1 className="heading">Namaste React Functional Component</h1>;
// };

//Component Composition

// const elem = <span>React Element</span>;

// const Title = () => (
// <h1 id="heading" className="heading">
// Welcome to Namaste React!!
// </h1>
// );

// const data = api.getData();

// {Javascript code} --- i can run js code inside react component

//JSX automatically sanitize my data if i call it in React Functional Component. no one can attack on my jsx

//react is readable because we use JSX

// const HeadingComponent = () => (
// <div id="container">
// {Title()}
// <Title />
// <Title></Title>
// <h1 className="heading">Namaste React Functional Component</h1>
// </div>
// );

//HeadingComponent === HeadingComponent2 (Both are same)

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(jsxHeading); //This is the way react element rendered ...

// root.render(<HeadingComponent />); //This is how the react functional component is rendered...

//How Make an App (Food Ordering App)

/\*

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
  \*/

# React Hooks

(Normal JS Utility Function)
-- useState() - superpowerful state variables in react
-- useEffect() -

# React ToolKit

- Install Libraries (@reduxjs/toolkit and @react-redux)
- Build our Store
- Connect Store to app
- Create a cartSlice
- Dispatch an action
- Selector

# Testing Setting in our app

- Install React Testing Library
- Install Jest
- Install Babel Dependencies
- Configure Babel
- Configure Parcel Config file to disable Bable default transpilation
- Jest Configuration
- Jest npx jest --init
- Install jsdom library
- Install @babel/preset-react - to make JSX work in test case
- Include @babel/preset-react inside my babel config
- npm i -D @testing-library/jest-dom

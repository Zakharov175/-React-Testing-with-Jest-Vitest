//import { SimplePost } from "./components/1Simple/SimplePost";
//import { useNumber, useToggle } from "./components/2Hooks/UserArray";
//import UseArrayExample from "./components/2Hooks/UseArrayExample";
//import { PostWithComment } from "./components/3UserInteraction/PostWithComments";
//import ShoppingList1 from "./components/4Errors/ShoppingList1";
//import ShoppingList2 from "./components/4Errors/ShoppingList2";
//import Post from "./components/5Doubles/2SimpleMocks/Post";
//import { Post } from "./components/5Doubles/4Axios/Post";
import { AppWithRoutes } from "./components/6Router/AppWithRoutes";

function App() {
  //const { value, inc, dec, reset } = useNumber(5);
  //const { value: toggleValue, toggle } = useToggle(true);

  //const ingredients = ["Apples", "Bananas", "Ham", "Bread", "Bread"];
  //const ingredients2 = ["Apples", "Bananas", "Ham", "Bread"];
  // const someFunction = (selectedItem: string) => {
  //   console.log(`Selected ${selectedItem}`);
  // };

  return (
    <>
      {/* <SimplePost
        content="The sky is blue!"
        user="Alex"
        likesBy={["John", "Mary"]}
      /> */}
      {/* <div>
        <h1>{value}</h1>
        <button onClick={inc}>Increment</button>
        <button onClick={dec}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
      <div>
        <button onClick={toggle}>
          {toggleValue ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div> */}
      {/* <UseArrayExample /> */}
      {/* <PostWithComment content="The sky is blue" user="Alex" /> */}

      {/* <h2>Shopping list 1:</h2>
      <ShoppingList1 groceries={ingredients2} selectItem={someFunction} /> */}

      {/* <h2>Shopping list 2:</h2>
      <ShoppingList2 groceries={ingredients} selectItem={someFunction} /> */}
      {/* <Post content="The sun is bright" id="123" user="Alex" /> */}

      {/* <Post content="The sun is bright" id="123" user="Alex" /> */}
      <AppWithRoutes />
    </>
  );
}

export default App;

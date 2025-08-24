import WelcomeMessage from "./components/WelcomeMessage";
import Greeting from "./components/exercises2/Greeting";
import ProductInfo from "./components/exercises2/ProductInfo";
import Lists from "./components/exercises2/Lists";
import UserLists from "./components/exercises2/userLists";
import ProductList from "./components/exercises2/ProductList";
// import bgImage from './bg.png';
import Person from "./components/props/Person";
import Product from "./components/props/Product";
import Card from "./components/cards/Card";
import React from 'react'
import Weather from "./components/exercises3-conditionals/Weather";
import UserStatus from "./components/exercises3-conditionals/&&-operators/UserStatus";
import Greetings from "./components/exercises3-conditionals/ternary-operatory/Greetings";
// import './index.css';
import { FaCartArrowDown } from "react-icons/fa";
import { FaComputer } from "react-icons/fa6";
import StyledCard from "./components/styles/StyledCard";
import ProfileCard from "./components/styles/ProfileCard";
import IconComponent from "./components/styles/IconComponent";
// import { useState } from "react";
import { FcRatings } from "react-icons/fc";
import ComponentOne from "./components/State-Hooks/ComponentOne";
import ComponentTwo from "./components/State-Hooks/ComponentTwo";
import ExampleOne from "./components/State-Hooks/ExampleOne";
import ExampleTwo from "./components/State-Hooks/ExampleTwo";
import ExampleThree from "./components/State-Hooks/ExampleThree";
import Counter from "./components/State-Hooks/Mastering-useState/Counter";
import TodoList from "./components/State-Hooks/Mastering-useState/TodoList";
import Profile from "./components/State-Hooks/Mastering-useState/Profile"


// const Cart = () => {

//   const items = ["Power Bank","Wireless Earbuds","New SSD","Hoddie"];

//   return (
//     <div>
//       <h1> Cart </h1>
//       { items.length > 0 && <h2>You have  {items.length} items in your Cart.</h2> }


//       <ul>
//         <h4>Products</h4>
//         { items.map(item => (
//           <li key={Math.random()}>{item}</li>
//         )) }
//       </ul>
//     </div>
//   )
// }


// const ValidPassword = () =><h1>Password Is Valid</h1>
// const InvalidPassword = () =><h1>Password Is Invalid</h1>

// const Password = ({isValid}) => 
//   // if(isValid) {
//   //   return <ValidPassword />;
//   // }
//   // return <InvalidPassword />;

//  isValid ? <ValidPassword /> : < InvalidPassword/>

// const styles = { 
//   color:"white",
//   // backgroundColor:"teal",
//   backgroundColor:"crimson", 
//   padding:"2rem" 
// }


// const Move = () => {
//   function moveHandler(){
//     alert('Mouse move event fired');
//     console.log('Mouse move event fired');
//   }
//   return (
//     <p onMouseMove={moveHandler}>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
//     Possimus rem facilis tempore vitae doloremque laboriosam qui, distinctio optio autem praesentium.</p>
      
//   );
// }

// const Copy =() =>{
//   const copyHandler= () => {
//     console.log("Stop stealing me!")
//   } 
//   return (
//     <p onCopy={copyHandler}>
//       Lorem ipsum dolor sit amet 
//       consectetur adipisicing elit. Natus, blanditiis!</p>
//   );
// }

// const Button = () =>{
//   const handlerClick = () => console.log(Math.round(Math.random() * 10))
//   return <button onClick={handlerClick}>Onclick</button>
// }
const App = () => {




  // const [movies, setMovies] = useState([
  //   {id:1, title: 'Inception', ratings: 8.8},
  //   {id:2, title: 'Interstellar', ratings: 8.6},
  // ]);

  // const handlerClick = () => {
  //   setMovies(
  //     movies.map((m) => (m.id === 1 ? {...movies, title:"John Wick 5"} : m))
  // );
  // };


  //  ## Another approach
  // const [movies, setMovies] = useState({
  //   title: 'Inception',
  //   ratings: 8.2,
  // })

  //  const handlerChangeRatings = () => setMovies({...movies, ratings: 9.1});
  // // const handlerChangeRatings = () => {
  // //   // const copyMovies = {
  // //   //   ...movies,
  // //   //   ratings: 9.0,
  // //   // }
  // //   // setMovies(copyMovies);
  // //   setMovies({...movies, ratings: 9.1});
  // // } 


  // const [friends, setFriends] = useState(['Logger', 'Dante', 'Ronnie']);
  // const addNewFriend = () => setFriends([...friends, 'Loogger Dev web'])
  // const removeOneFriend = () => setFriends(friends.filter((fri) => fri !== 'Logger'));
  // const updateOneFriend = () => {
  //   setFriends(friends.map((fri) => fri === 'Ronnie' ? 'Ronnie footballer' : fri));
  // }

  // const [count, setCount] = useState(0);

  // const increment = () => setCount(count + 1); 
  // const decrement = () => setCount(count - 1); 

  return <section>
    {/* <ExampleOne /> */}
    {/* <ExampleTwo /> */}
    {/* <ExampleThree /> */}
    {/* <Counter /> */}
    <TodoList />
    <Profile />



    {/* <ComponentOne count={count} onClickHandler={() => setCount(count + 1)} />
    <ComponentTwo count={count} onClickHandler={() => setCount(count - 1)} /> */}





    {/* {movies.map(m => (
      <li key={Math.random()}>{m.title}</li>
    ))}

    <button onClick={handlerClick}>Change Name</button>
 */}

    {/* <h1>Title: {movies.title}</h1>
    <p>Ratings: {movies.ratings}</p> */}
    {/* <button onClick={handlerChangeRatings}>Change Ratings</button> */}

    {/* {friends.map((f) =>(
      <li key={Math.random()}>{f}</li>
    ))}

    <button onClick={addNewFriend}> Add new Friend</button>
    <button onClick={removeOneFriend}> Remove Friend</button>
    <button onClick={updateOneFriend}> Update Friend</button> */}

    {/* <h1>{count}</h1>
    <button onClick={increment}>+</button>
    <button onClick={decrement}>-</button> */}
  </section>
  // return (
  //  <div style={{ gap: "20px", padding: "20px" }}>
  //   < StyledCard />
  //   <br />
  //   < ProfileCard />
  //   < IconComponent />
  //   < Move />
  //   {/* < Copy /> */}
  //   {/* < Button /> */}
  // </div>
  // );

  // return (
  // <section>
  //   < FaCartArrowDown />
  //   <FaComputer />
  //   {/* <h1>Separate file for styling</h1> */}
  // </section>
  // );
  // return(
  //   <section>
  //     <h1 style={styles}>Inline style</h1>
  //   </section>
  // )

  // return (
  //   // < Cart />
  //   <div>
  //   < Weather />
  //   < UserStatus isLoggedIn={true}  isAdmin={true} />
  //   < Greetings timeOfDay = "afternoon" />

  //   </div>
  // );

  // const myName = "Logger";
  // const multiply = ( a, b ) => a * b;
  // const specialClass = "Simple-class";

  // return (
  //   <section>

  //     {/* < Password isValid={true} /> */}
  //   {/* <Card>
  //       <h2>My Card 1</h2>
  //       <p>This is some content for card 1</p>
  //   </Card>
  //   <Card>
  //       <h2>My Card 2</h2>
  //       <p>This is some content for card 2</p>
  //   </Card>
  //   <Card>
  //       <h2>My Card 3</h2>
  //       <p>This is some content for card 3</p>
  //   </Card> */}


  //     {/* <Greeting />
  //     <ProductInfo />
  //     <Lists />
  //     <UserLists /> */}
      
  //     {/* < Person name="Logger" age={19}/>
  //     < Product name = "SugarCane" price = "1500" /> */}
      
  //     {/* <ProductList /> */}


  //       {/* <User 
  //       image={bgImage}
  //       name="Logger"
  //       age={22} 
  //       isMarried={false} 
  //       hobbies = {
  //         [ 'Coding', 
  //           'Reading',
  //           'Sleeping']
  //       }
  //        /> */}

         

  //     {/* <p>2 + 2 = {2+2}</p>
  //     <h1>{myName}</h1>
  //     <p>My friends Lists: { ['Alex', 'Ronnie', 'Dante'] }</p>
  //     <p>2*3 = {multiply(2,3)}</p>
  //     <p className={specialClass}>This is my single sentence</p> */}
  //   </section>
  // );
}

// const User = ({image, name, age, isMarried, hobbies}) => {
//   return <section>
//       <img src= {image} alt= {name} width={200} />
//       <h1>Name: { name } </h1>
//       <h2>Age: {age}</h2>
//       <h3>Is Married: {isMarried?"True":"False"} </h3>
//        <h4>Hobbies: {hobbies}</h4>
//   </section>
// }

export default App;
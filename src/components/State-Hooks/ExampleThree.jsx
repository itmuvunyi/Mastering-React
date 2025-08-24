import { useState } from 'react';
import React, { useEffect } from 'react'

const ExampleThree = () => {
   const [name, setName] = useState(()=> {
    const savedName = localStorage.getItem("name");

    return savedName ? JSON.parse(savedName) : "";
   });

   useEffect(() => {
    localStorage.setItem('name', JSON.stringify(name));
   }, [name]);

   const handlerChange = (event) => {
    setName(event.target.value)
   };

   const handlerClear = () => setName("");

  return (
    <div>
        <h1>Your name: {name} </h1>
        <input 
        type="text" 
        value={name} 
        onChange={handlerChange} 
        placeholder='Enter your name here...' />
        <button onClick={handlerClear}>Clear Name</button>
    </div>
  );
}




    // const [name, setName] = useState(() => {
    //     const savedName = localStorage.getItem("name")
        
    //     return savedName ? JSON.parse(savedName) : "";
    // });

    // useEffect(() => {
    //     localStorage.setItem('name', JSON.stringify(name))
    // }, [name]);

    // const handleChange = (event) => {
    //     setName(event.target.value);
    // };

    // const handlerClear = () => setName("");


        {/* <h1>Your name: {name} </h1>
        <input type="text"
        value={name} 
        onChange={haandleChange} 
        placeholder='enter your name...' 
        />
        <button onClick={handlerClear}>Clear Name</button> */}


export default ExampleThree
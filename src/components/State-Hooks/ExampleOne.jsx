import React from 'react'
import {useState} from 'react';

const ExampleOne = () => {
  const [count, setCount] = useState(() => {
    const initialCount = 10;
    return initialCount;
  });

  const increement = () => {
    setCount((prevCount) => prevCount + 1);
  }
  return (
    <div>
        <p>Count: {count}</p>
        <button onClick={increement}>Increement</button>
    </div>
  )
}

export default ExampleOne
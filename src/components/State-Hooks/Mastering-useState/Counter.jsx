import React from 'react'
import { useState } from 'react';

const Counter = () => {
    const [count, setcount] = useState(0);


  return (
    <div>
        <p>You clicked{count} times</p>
        <button onClick={() => setcount(count + 1)}>Increement</button>
        <button onClick={() => setcount(count - 1)}>Decrement</button>
    </div>
  )
}

export default Counter
import React from 'react'

const Greeting = () => {
    const name = "Logger";
    const date = new Date();
  return (
    <div>
        <h1>Hello: {name}</h1>
        <p>The date of today is: {date.toLocaleString()}</p>
    </div>
  )
}

export default Greeting
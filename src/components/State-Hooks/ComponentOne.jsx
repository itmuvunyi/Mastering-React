import React from 'react'

const ComponentOne = ({count, onClickHandler}) => {

    const clickHandler = ()=> onClickHandler();

  return (
    <div> ComponentOne
        <p>{count}</p>
        <button onClick={clickHandler}>Increment</button>
    </div>
  )
}

export default ComponentOne
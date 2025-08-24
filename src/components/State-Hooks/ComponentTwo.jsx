import React from 'react'

const ComponentTwo = ({count, onClickHandler}) => {

    const clickHandler = ()=> onClickHandler();

  return (
    <div> Component Two
        <p>{count}</p>
        <button onClick={clickHandler}>Decrement</button>
    </div>
  )
}

export default ComponentTwo
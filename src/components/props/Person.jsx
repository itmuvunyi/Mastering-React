import React from 'react'

function Person(props) {
  return (
    <section>
    <h2>Name: {props.name} </h2>
    <p>Age: {props.age} </p>
    </section>
  )
}

export default Person
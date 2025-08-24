import React from 'react'

const userLists = () => {
    const users = [
        {
            id: 1,
            name: "Aline",
            age: 15,
        },
        {
            id: 2,
            name: "King",
            age: 19,
        },
        {
            id: 3,
            name: "Prince",
            age: 23,
        },
    ]
  return (
    <div>
        { users.map((user) =>
        <ul key={user.id}>
            {/* <li>Id: {user.id}</li> */}
            <li>Name: {user.name}</li>
            <li>Age: {user.age}</li>
        </ul>
        ) }
    </div>
  )
}

export default userLists
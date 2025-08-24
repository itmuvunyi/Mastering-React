import React from 'react'

const Lists = () => {
    // const numbers = [1, 2, 3, 4, 5];

    const usersInfo = [ 
        {
            username: "Logger1",
            email: "logger@gmail.com",
            location: "Kigali"
        },
        {
            username: "Logger2",
            email: "logger@gmail.com",
            location: "Kigali"
        },
        {
            username: "Logger3",
            email: "logger@gmail.com",
            location: "Kigali"
        },
        {
            username: "Logger4",
            email: "logger@gmail.com",
            location: "Kigali"
        },
    ];

  return <main>
        {/* { numbers.map((number) => (
            <ul key={number}>
                <li>{number}</li>
            </ul>
        )) } */}

        {usersInfo.map((user) => 
        <ul key={Math.random(user)}>
            <li>{user.username}</li>
            <li>{user.email}</li>
            <li>{user.location}</li>
        </ul>
        )}

    </main>
}

export default Lists
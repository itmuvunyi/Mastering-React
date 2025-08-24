import React from 'react'

const ProfileCard = () => {
    const MyStyles = {
        backgroundColor: "lightgray",
        padding: "15px",
        borderRadius: "8px",
        color: "black"
    };
  return (
    <div style={MyStyles}>
        <h2>Profile Card</h2>
        <p>Name: S. Parfait</p>
        <p>Email: / </p>
    </div>
  )
}

export default ProfileCard
import React from 'react'

const ProductList = () => {
    const products = [
        {
            id: 1,
            name: "Phone",
            price: 800
        },
        {
            id: 2,
            name: "Laptop",
            price: 1000
        },
        {
            id: 3,
            name: "Headphones",
            price: 200
        },
    ];
  return (
    <div>
        { products.map((p) =>
        <ul key={p.id}>
            <li>Product Name: {p.name}</li>
            <li>Price: ${p.price}</li>
        </ul>
        ) }

        {/* { products.filter((p) => p.price < 500).map((p) =>
        <ul key={p.id}>
            <li>Product Name: {p.name}</li>
            <li>Price: ${p.price}</li>
        </ul>
        ) } */}
    </div>
  )
}

export default ProductList
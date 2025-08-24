import React from 'react'

const ProductInfo = () => {
    const product = {
          name: "Laptop",
          price: 1200,
          availability: "In stock"
        };
  return (
    <div>
        <h3>Product Name: {product.name}</h3>
        <h3>Product Price: ${product.price}</h3>
        <h3>Product Availability: {product.availability}</h3>
    </div>
  )
}

export default ProductInfo
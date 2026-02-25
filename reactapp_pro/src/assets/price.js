import React from 'react';
import product from '../product';

const Price = () => {
  return (
    <p className="product-price text-primary fw-bold fs-4">{product.price}</p>
  );
};

export default Price;
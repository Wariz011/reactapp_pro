import React from 'react';
import product from '../product';

const Image = () => {
  return (
    <div className="product-image-container">
      <img 
        src={product.image} 
        alt={product.name}
        style={{ width: '100%', height: '300px', objectFit: 'cover' }}
      />
    </div>
  );
};

export default Image;
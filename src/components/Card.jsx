import React from 'react';

const Card = ({ children, className = '', onClick }) => (
  <div onClick={onClick} className={`bg-white p-5 rounded-3xl shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] border border-gray-100 ${className} ${onClick ? 'cursor-pointer active:scale-[0.98] transition-transform' : ''}`}>
    {children}
  </div>
);

export default Card;
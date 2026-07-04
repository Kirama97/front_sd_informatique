import React from 'react';
import { motion } from 'framer-motion';

const CarteProduit = ({ produit }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
    >
      <div className="h-48 overflow-hidden bg-gray-50 flex items-center justify-center p-4">
        <img 
          src={produit.images[0] || 'https://via.placeholder.com/150'} 
          alt={produit.nom} 
          className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5">
        <div className="text-sm text-primary font-medium mb-1">{produit.marque}</div>
        <h3 className="font-semibold text-lg text-gray-900 mb-2 truncate">{produit.nom}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{produit.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-xl text-gray-900">{produit.prix.toFixed(2)} €</span>
          <button className="bg-primary text-white p-2 rounded-full hover:bg-opacity-90 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CarteProduit;

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client';
import CarteProduit from '../components/CarteProduit';

const Produits = () => {
  const [categorieSelectionnee, setCategorieSelectionnee] = useState('');

  // Récupérer les catégories
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => apiClient.get('/categories').then((res) => res.data),
  });

  // Récupérer les produits
  const { data: donneesProduits, isLoading, error } = useQuery({
    queryKey: ['produits', categorieSelectionnee],
    queryFn: () => 
      apiClient.get(`/produits${categorieSelectionnee ? `?categorie=${categorieSelectionnee}` : ''}`)
               .then((res) => res.data),
  });

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">Nos Produits</h1>
        
        {/* Filtres */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button 
            onClick={() => setCategorieSelectionnee('')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              categorieSelectionnee === '' ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Tous
          </button>
          {categories?.map((cat) => (
            <button 
              key={cat._id}
              onClick={() => setCategorieSelectionnee(cat._id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                categorieSelectionnee === cat._id ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {cat.nom}
            </button>
          ))}
        </div>

        {/* Grille de produits */}
        {isLoading ? (
          <div className="text-center py-20">Chargement des produits...</div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">Erreur lors du chargement des produits.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {donneesProduits?.produits?.map((produit) => (
              <CarteProduit key={produit._id} produit={produit} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Produits;

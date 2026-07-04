import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6"
        >
          L'Excellence Informatique <br/> à Votre Portée
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto"
        >
          Découvrez notre gamme premium d'équipements informatiques et nos services de réparation experts.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex justify-center gap-4"
        >
          <a href="/products" className="bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition flex items-center gap-2">
            Voir les produits <ArrowRight size={20} />
          </a>
          <a href="/appointments" className="bg-white text-primary border border-primary px-8 py-3 rounded-full font-medium hover:bg-gray-50 transition">
            Prendre Rendez-vous
          </a>
        </motion.div>
      </section>
      
      {/* Categories Placeholder */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Catégories Populaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {['Téléphones', 'Ordinateurs', 'Accessoires', 'Caméras', 'Audio'].map((category) => (
                    <div key={category} className="bg-background p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition cursor-pointer">
                        <div className="w-16 h-16 mx-auto bg-gray-200 rounded-full mb-4"></div>
                        <h3 className="font-medium">{category}</h3>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

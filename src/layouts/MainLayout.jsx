import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-primary font-bold text-xl">SD Informatique</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="/" className="text-gray-700 hover:text-primary">Accueil</a>
              <a href="/produits" className="text-gray-700 hover:text-primary">Produits</a>
              <a href="/services" className="text-gray-700 hover:text-primary">Services</a>
              <a href="/contact" className="text-gray-700 hover:text-primary">Contact</a>
            </nav>
            <div className="flex items-center space-x-4">
               {/* Cart / User Icons placeholder */}
               <a href="/login" className="text-gray-700 hover:text-primary">Connexion</a>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; {new Date().getFullYear()} SD Informatique. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;

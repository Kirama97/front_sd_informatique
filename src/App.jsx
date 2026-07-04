import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Produits from './pages/Produits';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="produits" element={<Produits />} />
          {/* Autres routes seront ajoutées ici */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

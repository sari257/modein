import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Contexto
import { ShopProvider } from './context/ShopContext';

// Componentes y Páginas
import Navbar from './components/Navbar';
import Home from './pages/Home';       // <--- Importamos la nueva Home
import Catalog from './pages/Catalog';
import Cart from './pages/Cart';
import Admin from './pages/Admin';
import './index.css';

function App() {
  return (
    <ShopProvider>
      <Router>
        <Navbar />
        {/* Quitamos el padding top solo en el home para que la imagen cubra todo */}
        <Routes>
          <Route path="/" element={<Home />} />           {/* Inicio va al Home */}
          <Route path="/catalogo" element={
            <div className="pt-24"> {/* Padding para que no se oculte tras el navbar */}
              <Catalog />
            </div>
          } />
          <Route path="/cart" element={
            <div className="pt-24">
              <Cart />
            </div>
          } />
          <Route path="/admin" element={
            <div className="pt-24">
              <Admin />
            </div>
          } />
        </Routes>
      </Router>
    </ShopProvider>
  );
}

export default App;
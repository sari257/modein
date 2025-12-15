import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* IMAGEN DE FONDO */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')" 
        }}
      >
        {/* Capa oscura para que el texto resalte */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* CONTENIDO CENTRADO */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg tracking-tight">
          Bienvenido a Modein
        </h1>
        <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-2xl drop-shadow-md font-light">
          Tu estilo, tu esencia. Descubre la colección exclusiva de esta temporada.
        </p>
        
        {/* BOTÓN AL CATÁLOGO */}
        <Link 
          to="/catalogo" 
          className="bg-white text-black text-lg font-bold px-10 py-4 rounded-full hover:bg-pink-500 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-transparent hover:border-white"
        >
          Ver Catálogo
        </Link>
      </div>
    </div>
  );
};

export default Home;
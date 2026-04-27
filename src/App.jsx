import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./componentes/Navbar";
import Banner from "./componentes/menu/Home";
import Home from "./componentes/Secciones/Home";
import About from "./componentes/Secciones/About";
import Cursos from "./componentes/Secciones/Cursos";
import Carrito from "./componentes/Secciones/Carrito";
import Auth from "./componentes/Auth";
import Perfil from "./componentes/Perfil"; // <--- 1. IMPORTAMOS EL PERFIL

// Este componente decide si mostrar el Banner o no
const LayoutDescision = () => {
  const location = useLocation();
  // El Banner SOLO se verá si la ruta es exactamente "/" (Inicio)
  const mostrarBanner = location.pathname === "/";

  return (
    <>
      {mostrarBanner && <Banner />}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/registro" element={<Auth />} />
          {/* 2. AGREGAMOS LA RUTA PARA EL PERFIL */}
          <Route path="/perfil" element={<Perfil />} />
        </Routes>
      </div>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <div className="overflow-x-hidden min-h-screen flex flex-col bg-white">
        <Navbar />
        <LayoutDescision />
        <footer className="bg-gray-100 py-6 text-center border-t">
          <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">
            © 2026 La Casa del Baguette de Leños
          </p>
        </footer>
      </div>
    </Router>
  );
};

export default App;

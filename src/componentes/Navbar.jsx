import React, { useState } from "react";
import { Link } from "react-router-dom";
import { navbarLinks } from "../data/data";
import { MdMenu } from "react-icons/md";
import { PiShoppingCartLight } from "react-icons/pi";
import MenuResponsivo from "./MenuResponsivo";

const Navbar = () => {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container flex justify-between items-center py-4 md:py-6">
          {/* 1. IZQUIERDA: TÍTULO PRINCIPAL */}
          <Link to="/" className="flex flex-col group">
            <h1 className="text-xl md:text-3xl font-black tracking-tighter text-gray-900 uppercase leading-none">
              La Casa del{" "}
              <span className="text-primary">Baguette de Leños</span>
            </h1>
            <p className="text-[9px] md:text-xs font-bold text-secondary uppercase tracking-[0.2em] mt-1">
              "El sabor que nace del fuego y la tradición"
            </p>
          </Link>

          {/* 2. DERECHA: CARRITO, NAV E INGRESAR */}
          <div className="flex items-center gap-4 md:gap-8">
            {/* Contenedor PC: Carrito + Enlaces */}
            <div className="hidden lg:flex items-center gap-6">
              {/* CARRITO: A la izquierda de la palabra Inicio */}
              <Link
                to="/carrito"
                className="text-2xl hover:text-primary p-2 transition-colors"
              >
                <PiShoppingCartLight />
              </Link>

              {/* ENLACES DE NAVEGACIÓN */}
              <ul className="flex items-center gap-6 text-[11px] font-black uppercase tracking-widest text-gray-600">
                {navbarLinks.slice(0, 3).map(
                  (
                    item // Tomamos solo Inicio, Acerca de y Cursos
                  ) => (
                    <li key={item.id}>
                      <Link
                        to={item.url}
                        className="hover:text-primary transition-all duration-300"
                      >
                        {item.title}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Carrito para Móvil (Solo visible en pantallas pequeñas) */}
            <Link
              to="/carrito"
              className="lg:hidden text-2xl hover:text-primary p-2"
            >
              <PiShoppingCartLight />
            </Link>

            {/* 3. EXTREMA DERECHA: BOTÓN INGRESAR */}
            <Link
              to="/registro"
              className="hidden md:block bg-secondary hover:bg-primary text-white font-black py-2.5 px-6 rounded-lg transition-all duration-300 uppercase text-[10px] tracking-widest shadow-sm"
            >
              Ingresar
            </Link>

            {/* Icono Menú Móvil */}
            <div
              className="md:hidden text-3xl p-2 cursor-pointer text-gray-800"
              onClick={() => setAbierto(!abierto)}
            >
              <MdMenu />
            </div>
          </div>
        </div>
      </nav>

      {/* Menú que sale en celulares */}
      <MenuResponsivo open={abierto} setAbierto={setAbierto} />
    </>
  );
};

export default Navbar;

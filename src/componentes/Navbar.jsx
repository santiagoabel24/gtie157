import React, { useState } from "react";
import { navbarLinks } from "../data/data";
import { CiSearch } from "react-icons/ci";
import { MdMenu } from "react-icons/md";
import { PiShoppingCartLight } from "react-icons/pi";
import { GiSlicedBread } from "react-icons/gi";
// Importamos el nuevo componente
import MenuResponsivo from "./MenuResponsivo";

const Navbar = () => {
  // Estado para abrir/cerrar el menú en móvil
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <nav>
        <div className="container flex justify-between font-bold items-center py-8">
          {/* SECCIÓN DE LOGO */}
          <div className="text-2xl flex items-center gap-2 uppercase">
            <GiSlicedBread />
            <p>El sitio de BARG</p>
            <p className="text-secondary">Cursos</p>
          </div>

          {/* SECCIÓN DE MENÚ (PC) */}
          <div className="hidden md:block">
            <ul className="flex items-center gap-7 text-gray-600">
              {navbarLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    className="inline-block py-1 px-3 hover:text-primary transition-all duration-300"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SECCIÓN DE ICONOS Y BOTONES */}
          <div className="flex items-center gap-4">
            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
              <CiSearch />
            </button>

            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
              <PiShoppingCartLight />
            </button>

            <button className="hover:bg-primary font-semibold rounded-md text-white bg-secondary px-4 py-2 duration-300 border-primary hidden md:block">
              Ingresar
            </button>

            {/* ICONO MENÚ MÓVIL (Click para abrir) */}
            <div className="md:hidden" onClick={() => setAbierto(!abierto)}>
              <MdMenu className="text-4xl cursor-pointer" />
            </div>
          </div>
        </div>
      </nav>

      {/* COMPONENTE DE MENÚ RESPONSIVO (Invocación) */}
      <MenuResponsivo open={abierto} setAbierto={setAbierto} />
    </>
  );
};

export default Navbar;

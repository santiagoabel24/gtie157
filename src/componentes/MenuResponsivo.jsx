import React from "react";
import { Link } from "react-router-dom"; // Importamos Link para una mejor navegación
import { navbarLinks } from "../data/data";
import { AnimatePresence, motion } from "motion/react";

const MenuResponsivo = ({ open, setAbierto }) => {
  const animacion = {
    initial: { opacity: 0, y: -100 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -100 },
    transition: { duration: 0.3 },
  };

  return (
    <AnimatePresence mode="await">
      {open && (
        <motion.div
          {...animacion}
          className="absolute top-20 left-0 w-full h-screen z-20 md:hidden"
        >
          <div className="text-xl font-semibold uppercase bg-primary text-white rounded-b-md py-7 m-6 shadow-xl">
            <ul className="flex flex-col justify-center items-center gap-10">
              {/* 1. Usamos slice(0,3) para ocultar "Arma tu pedido" */}
              {navbarLinks.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.url}
                    onClick={() => setAbierto(false)}
                    className="hover:text-secondary transition-colors duration-200 block w-full text-center"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}

              {/* 2. Añadimos la opción de INGRESAR al final */}
              <li>
                <Link
                  to="/registro"
                  onClick={() => setAbierto(false)}
                  // Le puse un fondo diferente para que destaque como botón de acción
                  className="bg-secondary hover:bg-gray-900 text-white font-black py-3 px-8 rounded-lg transition-all duration-300 block w-full text-center shadow-sm"
                >
                  INGRESAR
                </Link>
              </li>
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuResponsivo;

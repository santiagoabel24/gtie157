import React from "react";
import { navbarLinks } from "../data/data"; // Asegúrate que el nombre sea data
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
              {navbarLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    onClick={() => setAbierto(false)}
                    className="hover:text-secondary transition-colors duration-200 block w-full text-center"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuResponsivo;

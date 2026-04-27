import React from "react";

const Cursos = () => {
  const listaCursos = [
    {
      id: 1,
      titulo: "Masa Madre desde Cero",
      descripcion:
        "Aprende a crear y mantener tu propia levadura natural para panes con sabor único.",
      precio: "$450",
      imagen:
        "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=500",
      nivel: "Principiante",
    },
    {
      id: 2,
      titulo: "Baguette Tradicional",
      descripcion:
        "Domina la técnica del formado y el greñado perfecto para baguettes de corteza crujiente.",
      precio: "$600",
      imagen:
        "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=500",
      nivel: "Intermedio",
    },
    {
      id: 3,
      titulo: "Secretos del Horno de Leña",
      descripcion:
        "Control de temperatura y manejo de brasas para obtener ese aroma ahumado artesanal.",
      precio: "$850",
      imagen:
        "https://images.unsplash.com/photo-1573510521404-36873b88939c?auto=format&fit=crop&q=80&w=500",
      nivel: "Avanzado",
    },
    {
      id: 4,
      titulo: "Panes Rústicos Integrales",
      descripcion:
        "Uso de granos antiguos y harinas de piedra para panes nutritivos y con mucha personalidad.",
      precio: "$550",
      imagen:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=500",
      nivel: "Principiante",
    },
  ];

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* ENCABEZADO LIMPIO */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter leading-none">
            Escuela de <span className="text-primary">Panadería</span>
          </h2>
          <p className="mt-4 text-gray-500 font-bold italic uppercase tracking-[0.3em] text-xs">
            Convierte tu cocina en un obrador artesanal
          </p>
        </div>

        {/* GRID DE CURSOS NIVELADO */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {listaCursos.map((curso) => (
            <div
              key={curso.id}
              className="bg-white rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              {/* Contenedor de Imagen con altura fija */}
              <div className="h-56 overflow-hidden relative">
                <img
                  src={curso.imagen}
                  alt={curso.titulo}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-lg">
                  <span className="text-[9px] font-black uppercase text-secondary tracking-widest">
                    {curso.nivel}
                  </span>
                </div>
              </div>

              {/* Contenido con Flex-Grow para nivelar cuadros */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight mb-2 min-h-[3.5rem] flex items-center">
                  {curso.titulo}
                </h3>

                <p className="text-gray-500 text-sm italic mb-6 flex-grow">
                  {curso.descripcion}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                  <span className="text-xl font-black text-primary">
                    {curso.precio}
                  </span>
                  <button className="bg-gray-900 hover:bg-primary text-white font-black py-2.5 px-4 rounded-lg transition-all text-[9px] uppercase tracking-widest">
                    Inscribirme
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CONTACTO SIMPLE */}
        <div className="mt-20 text-center">
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
            ¿Buscas algo más personalizado?
          </p>
          <button className="mt-4 text-primary font-black uppercase text-sm hover:text-secondary transition-colors underline underline-offset-8">
            Hablemos por WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cursos;

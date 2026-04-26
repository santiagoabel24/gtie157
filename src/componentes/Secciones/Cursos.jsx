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
        "https://images.pexels.com/photos/4623574/pexels-photo-4623574.jpeg",
      nivel: "Principiante",
    },
    {
      id: 2,
      titulo: "Baguette Tradicional",
      descripcion:
        "Domina la técnica del formado y el greñado perfecto para baguettes de corteza crujiente.",
      precio: "$600",
      imagen:
        "https://images.pexels.com/photos/5941566/pexels-photo-5941566.jpeg",
      nivel: "Intermedio",
    },
    {
      id: 3,
      titulo: "Secretos del Horno de Leña",
      descripcion:
        "Control de temperatura y manejo de brasas para obtener ese aroma ahumado artesanal.",
      precio: "$850",
      imagen:
        "https://images.pexels.com/photos/5846050/pexels-photo-5846050.jpeg",
      nivel: "Avanzado",
    },
    {
      id: 4,
      titulo: "Panes Rústicos Integrales",
      descripcion:
        "Uso de granos antiguos y harinas de piedra para panes nutritivos y con mucha personalidad.",
      precio: "$550",
      imagen:
        "https://images.pexels.com/photos/6608542/pexels-photo-6608542.jpeg",
      nivel: "Principiante",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* ENCABEZADO DE LA SECCIÓN */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter leading-none">
            Escuela de <span className="text-primary">Panadería</span>
          </h2>
          <div className="w-24 h-1.5 bg-secondary mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-gray-600 font-bold italic uppercase tracking-widest text-sm">
            Convierte tu cocina en un obrador artesanal
          </p>
        </div>

        {/* GRID DE CURSOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {listaCursos.map((curso) => (
            <div
              key={curso.id}
              className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-100"
            >
              {/* Contenedor de Imagen */}
              <div className="h-48 overflow-hidden relative">
                <img
                  src={curso.imagen}
                  alt={curso.titulo}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                  <span className="text-[10px] font-black uppercase text-secondary">
                    {curso.nivel}
                  </span>
                </div>
              </div>

              {/* Contenido de la Tarjeta */}
              <div className="p-6">
                <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-3 leading-tight">
                  {curso.titulo}
                </h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 italic">
                  {curso.descripcion}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-black text-primary">
                    {curso.precio}
                  </span>
                  <button className="bg-gray-900 hover:bg-primary text-white font-black py-2 px-5 rounded-xl transition-all text-[10px] uppercase tracking-widest shadow-md">
                    Inscribirme
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PIE DE CURSOS */}
        <div className="mt-20 text-center bg-secondary/10 p-10 rounded-[3rem] border-2 border-dashed border-secondary/30">
          <h4 className="text-2xl font-black text-gray-800 uppercase italic">
            ¿Necesitas un curso personalizado?
          </h4>
          <p className="text-gray-600 mt-2 font-medium">
            Ofrecemos talleres privados para grupos y eventos especiales.
          </p>
          <button className="mt-6 text-primary font-black uppercase tracking-tighter hover:underline">
            Contáctanos vía WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cursos;

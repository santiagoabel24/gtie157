import React, { useState } from "react";

const Cursos = () => {
  // 1. ESTADO PARA CONTROLAR EL RECIBO
  const [cursoSeleccionado, setCursoSeleccionado] = useState(null);

  const listaCursos = [
    {
      id: 1,
      titulo: "Baguette Tradicional",
      descripcion:
        "Domina el formado y greñado perfecto para baguettes de corteza crujiente.",
      precio: "$450",
      imagen:
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhewi0X63qTvyGRPqyK8EGxrBOyShr4kKtTJhOHhEoNtvZFCuVZ13NJ5Fjcnz2n3q99BPbePtMJVzreat8vfr7hhLmga144v0LKXeG_0nsXn2jOBqDyZWwHAXnfn_mr-6cSIb4cnADjIg/s1600/baguette+francesa.jpg",
      nivel: "Intermedio",
    },
    {
      id: 2,
      titulo: "Secretos del Horno de Leña",
      descripcion:
        "Control de temperatura y manejo de brasas para obtener aroma ahumado.",
      precio: "$650",
      imagen:
        "https://www.alfareriaduero.es/img/cms/Blog/hornos-a-lena-funcionamiento.jpg",
      nivel: "Avanzado",
    },
    {
      id: 3,
      titulo: "Panes Rústicos Integrales",
      descripcion:
        "Uso de granos antiguos y harinas de piedra para panes nutritivos y con personalidad.",
      precio: "$400",
      imagen:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop",
      nivel: "Principiante",
    },
  ];

  // 2. FUNCIÓN PARA GENERAR EL LINK DE WHATSAPP
  const generarLinkWhatsApp = () => {
    if (!cursoSeleccionado) return "#";

    // 👇 PON TU NÚMERO DE WHATSAPP AQUÍ (Con código de país, ej: 52 para México)
    const numeroWhatsApp = "524181994091";

    const mensaje = `¡Hola! Me gustaría inscribirme al curso: *${cursoSeleccionado.titulo}*. Vi que el precio es de ${cursoSeleccionado.precio}. ¿Me pueden compartir los métodos de pago?`;

    return `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
      mensaje
    )}`;
  };

  return (
    <div className="bg-white min-h-screen py-16 relative">
      <div className="container mx-auto px-4">
        {/* ENCABEZADO */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter leading-none">
            Escuela de <span className="text-primary">Panadería</span>
          </h2>
          <p className="mt-4 text-gray-500 font-bold italic uppercase tracking-[0.3em] text-xs">
            Convierte tu cocina en un obrador artesanal
          </p>
        </div>

        {/* GRID DE CURSOS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {listaCursos.map((curso) => (
            <div
              key={curso.id}
              className="bg-white rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              {/* Imagen */}
              <div className="h-64 overflow-hidden relative bg-gray-50">
                <img
                  src={curso.imagen}
                  alt={curso.titulo}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-lg shadow-sm">
                  <span className="text-[9px] font-black uppercase text-secondary tracking-widest">
                    {curso.nivel}
                  </span>
                </div>
              </div>

              {/* Contenido */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-3 min-h-[3rem] flex items-center">
                  {curso.titulo}
                </h3>

                <p className="text-gray-500 text-sm italic mb-8 flex-grow">
                  {curso.descripcion}
                </p>

                <div className="flex items-center justify-between pt-5 border-t border-gray-50 mt-auto">
                  <span className="text-2xl font-semibold text-primary">
                    {curso.precio}
                  </span>
                  {/* AL HACER CLIC, ABRIMOS EL RECIBO CON ESTE CURSO */}
                  <button
                    onClick={() => setCursoSeleccionado(curso)}
                    className="bg-gray-900 hover:bg-primary text-white font-black py-3 px-6 rounded-lg transition-all text-[10px] uppercase tracking-widest"
                  >
                    Inscribirme
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. MODAL / RECIBO FLOTANTE */}
      {/* Solo se muestra si "cursoSeleccionado" tiene datos */}
      {cursoSeleccionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all">
            {/* Cabecera del recibo */}
            <div className="bg-gray-900 text-white p-5 text-center relative">
              <h3 className="text-xl font-black uppercase tracking-widest">
                Tu Recibo
              </h3>
              <p className="text-[9px] text-gray-400 mt-1 uppercase tracking-widest">
                La Casa del Baguette de Leños
              </p>
            </div>

            {/* Cuerpo del recibo (Detalles) */}
            <div className="p-6 border-b-2 border-dashed border-gray-200">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                Detalle de Inscripción
              </p>

              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-gray-800 text-sm">
                  {cursoSeleccionado.titulo}
                </span>
                <span className="font-semibold text-gray-600">
                  {cursoSeleccionado.precio}
                </span>
              </div>

              <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                <span>Nivel: {cursoSeleccionado.nivel}</span>
                <span>Cant: 1</span>
              </div>
            </div>

            {/* Pie del recibo (Total y Botones) */}
            <div className="p-6 bg-gray-50">
              <div className="flex justify-between items-center text-lg font-black text-gray-900 mb-6">
                <span>TOTAL A PAGAR</span>
                <span className="text-primary">{cursoSeleccionado.precio}</span>
              </div>

              <div className="flex flex-col gap-3">
                {/* Botón WhatsApp */}
                <a
                  href={generarLinkWhatsApp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-green-600 text-white font-black py-3.5 rounded-lg uppercase tracking-widest text-[11px] flex justify-center items-center transition-colors shadow-md text-center"
                >
                  Confirmar por WhatsApp
                </a>

                {/* Botón Cancelar */}
                <button
                  onClick={() => setCursoSeleccionado(null)} // Esto cierra el recibo
                  className="w-full bg-white border-2 border-gray-200 hover:bg-gray-100 text-gray-600 font-bold py-3 rounded-lg uppercase tracking-widest text-[11px] transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cursos;

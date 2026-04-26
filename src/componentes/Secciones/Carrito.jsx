import React, { useState } from "react";
import { motion } from "motion/react";

const Carrito = () => {
  const [pedido, setPedido] = useState({
    base: "Baguette Tradicional",
    ingredientes: {},
  });

  const bases = [
    { id: 1, nombre: "Baguette Tradicional", precio: 35, img: "🥖" },
    { id: 2, nombre: "Baguette Integral", precio: 40, img: "🌾" },
    { id: 3, nombre: "Baguette Especial", precio: 50, img: "✨" },
  ];

  const ingredientes = [
    {
      id: "jamon",
      nombre: "Jamón",
      precio: 10,
      img: "https://images.pexels.com/photos/533352/pexels-photo-533352.jpeg",
    },
    {
      id: "queso",
      nombre: "Queso",
      precio: 8,
      img: "https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg",
    },
    {
      id: "aguacate",
      nombre: "Aguacate",
      precio: 12,
      img: "https://images.pexels.com/photos/557659/pexels-photo-557659.jpeg",
    },
    {
      id: "lechuga",
      nombre: "Lechuga",
      precio: 5,
      img: "https://images.pexels.com/photos/1352199/pexels-photo-1352199.jpeg",
    },
    {
      id: "tocino",
      nombre: "Tocino",
      precio: 15,
      img: "https://images.pexels.com/photos/1927383/pexels-photo-1927383.jpeg",
    },
    {
      id: "peperoni",
      nombre: "Peperoni",
      precio: 12,
      img: "https://images.pexels.com/photos/4109078/pexels-photo-4109078.jpeg",
    },
  ];

  // --- LÓGICA DE WHATSAPP ---
  const enviarWhatsApp = () => {
    const telefono = "524181994091"; // Tu número configurado

    // Formatear los ingredientes seleccionados
    const listaIngredientes = Object.keys(pedido.ingredientes)
      .map((id) => {
        const ing = ingredientes.find((i) => i.id === id);
        const cant = pedido.ingredientes[id];
        return cant > 0
          ? `• ${ing.nombre} (x${cant}) - $${ing.precio * cant}`
          : null;
      })
      .filter((item) => item !== null)
      .join("%0A");

    // Construir el ticket para el mensaje
    const mensaje =
      `*🥖 NUEVO PEDIDO - BARG CURSOS*%0A` +
      `----------------------------------%0A` +
      `*Tipo de Pan:* ${pedido.base}%0A` +
      `*Ingredientes Extra:*%0A${
        listaIngredientes || "_Sin ingredientes extra_"
      }%0A` +
      `----------------------------------%0A` +
      `*TOTAL:* $${total} MXN%0A%0A` +
      `_Por favor, confirma mi pedido. ¡Gracias!_`;

    // Abrir WhatsApp
    window.open(`https://wa.me/${telefono}?text=${mensaje}`, "_blank");
  };

  const actualizarCantidad = (id, delta) => {
    setPedido((prev) => {
      const actual = prev.ingredientes[id] || 0;
      const nueva = Math.max(0, actual + delta);
      return { ...prev, ingredientes: { ...prev.ingredientes, [id]: nueva } };
    });
  };

  const baseSeleccionada =
    bases.find((b) => b.nombre === pedido.base) || bases[0];
  const precioIngredientes = ingredientes.reduce(
    (acc, ing) => acc + ing.precio * (pedido.ingredientes[ing.id] || 0),
    0
  );
  const total = baseSeleccionada.precio + precioIngredientes;

  return (
    <section className="py-12 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        {/* Título Estilo BARG */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold uppercase">
            Personaliza tu <span className="text-primary">Pedido</span>
          </h2>
          <p className="text-gray-500">
            Arma tu baguette artesanal a tu gusto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* COLUMNA IZQUIERDA: PERSONALIZACIÓN */}
          <div className="lg:col-span-2 space-y-12">
            {/* 1. Selección de Base */}
            <div>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
                  1
                </span>
                Elige tu Pan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {bases.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setPedido({ ...pedido, base: b.nombre })}
                    className={`p-6 rounded-2xl border-2 text-left transition-all ${
                      pedido.base === b.nombre
                        ? "border-primary bg-orange-50 ring-2 ring-orange-100"
                        : "border-gray-100 hover:border-orange-200"
                    }`}
                  >
                    <span className="text-3xl mb-2 block">{b.img}</span>
                    <p className="font-bold text-gray-800">{b.nombre}</p>
                    <p className="text-primary font-bold">${b.precio} MXN</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Ingredientes */}
            <div>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
                  2
                </span>
                Agrega Ingredientes
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {ingredientes.map((ing) => (
                  <div
                    key={ing.id}
                    className="border border-gray-100 rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-shadow"
                  >
                    <img
                      src={ing.img}
                      alt={ing.nombre}
                      className="w-full h-24 object-cover rounded-xl mb-3"
                    />
                    <h4 className="font-bold text-sm text-gray-700">
                      {ing.nombre}
                    </h4>
                    <p className="text-xs text-gray-400 mb-4">+${ing.precio}</p>
                    <div className="flex items-center justify-center gap-4">
                      <button
                        onClick={() => actualizarCantidad(ing.id, -1)}
                        className="w-8 h-8 bg-gray-100 rounded-lg font-bold text-gray-500 hover:bg-primary hover:text-white transition-colors"
                      >
                        -
                      </button>
                      <span className="font-bold text-gray-800">
                        {pedido.ingredientes[ing.id] || 0}
                      </span>
                      <button
                        onClick={() => actualizarCantidad(ing.id, 1)}
                        className="w-8 h-8 bg-gray-100 rounded-lg font-bold text-gray-500 hover:bg-primary hover:text-white transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: RECIBO (Ticket Unificado) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border-2 border-gray-100 rounded-3xl p-8 shadow-sm">
              <h3 className="text-xl font-bold mb-6 border-b pb-4 uppercase tracking-wider">
                Tu Resumen
              </h3>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">
                    Base {pedido.base}
                  </span>
                  <span className="font-bold">${baseSeleccionada.precio}</span>
                </div>

                {/* Lista de ingredientes agregados */}
                {Object.keys(pedido.ingredientes).map((id) => {
                  const ing = ingredientes.find((i) => i.id === id);
                  const cant = pedido.ingredientes[id];
                  if (cant === 0) return null;
                  return (
                    <div key={id} className="flex justify-between text-sm">
                      <span className="text-gray-400">
                        {ing.nombre} (x{cant})
                      </span>
                      <span className="text-gray-600 font-semibold">
                        +${ing.precio * cant}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t-2 border-dashed pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-gray-400 uppercase text-xs">
                    Total a pagar
                  </span>
                  <span className="text-4xl font-bold text-primary">
                    ${total}
                  </span>
                </div>
              </div>

              {/* BOTÓN CON ACCIÓN DE WHATSAPP */}
              <button
                onClick={enviarWhatsApp}
                className="w-full bg-secondary hover:bg-primary text-white font-bold py-4 rounded-xl transition-all shadow-md active:scale-95 uppercase tracking-widest text-sm"
              >
                Confirmar por WhatsApp
              </button>

              <p className="text-[10px] text-gray-400 text-center mt-4 italic">
                El pedido se enviará al WhatsApp de la sucursal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carrito;

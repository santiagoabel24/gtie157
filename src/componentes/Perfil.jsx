import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

const Perfil = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true); // <-- Estado de carga para evitar parpadeos

  const [pedidos, setPedidos] = useState([
    {
      id: "PED-001",
      fecha: "24 Abr 2026",
      total: "$120",
      detalle: "2x Baguette Clásico",
    },
    {
      id: "PED-002",
      fecha: "20 Abr 2026",
      total: "$350",
      detalle: "1x Curso Masa Madre",
    },
    {
      id: "PED-003",
      fecha: "15 Abr 2026",
      total: "$80",
      detalle: "1x Pan Rústico Integral",
    },
  ]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usuarioActual) => {
      if (usuarioActual) {
        setUsuario({
          nombre: usuarioActual.displayName || "Usuario Artesanal",
          correo: usuarioActual.email,
        });
        setCargando(false); // Ya cargó, mostramos el perfil
      } else {
        navigate("/registro"); // No hay usuario, lo sacamos
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const cerrarSesion = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  const eliminarPedido = (idPedido) => {
    const nuevosPedidos = pedidos.filter((pedido) => pedido.id !== idPedido);
    setPedidos(nuevosPedidos);
  };

  // MIENTRAS FIREBASE REVISA LA SESIÓN, MOSTRAMOS ESTO PARA QUE NO PARPADEE
  if (cargando) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gray-50">
        <p className="text-primary font-black uppercase tracking-widest animate-pulse">
          Calentando el horno...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-3xl">
        {/* ENCABEZADO */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8 mb-8 flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-gray-900">
              Mi Perfil
            </h2>
            <p className="text-gray-500 mt-2 font-medium">
              <span className="font-bold text-gray-800 uppercase text-xs tracking-widest">
                Nombre:
              </span>{" "}
              {usuario?.nombre}
            </p>
            <p className="text-gray-500 font-medium mt-1">
              <span className="font-bold text-gray-800 uppercase text-xs tracking-widest">
                Correo:
              </span>{" "}
              {usuario?.correo}
            </p>
          </div>

          <button
            onClick={cerrarSesion}
            className="mt-6 md:mt-0 bg-red-50 hover:bg-red-500 text-red-500 hover:text-white border border-red-200 font-black py-3 px-6 rounded-xl uppercase tracking-widest text-[10px] transition-all shadow-sm"
          >
            Cerrar Sesión
          </button>
        </div>

        {/* PEDIDOS */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8">
          <div className="border-b border-gray-100 pb-4 mb-6">
            <h3 className="text-xl font-black uppercase tracking-widest text-primary">
              Historial de Pedidos
            </h3>
          </div>

          {pedidos.length === 0 ? (
            <p className="text-gray-400 italic text-center py-8">
              No tienes pedidos en tu historial.
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {pedidos.map((pedido) => (
                <div
                  key={pedido.id}
                  className="flex flex-col md:flex-row justify-between items-start md:items-center p-5 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="mb-4 md:mb-0">
                    <span className="text-[10px] bg-gray-900 text-white font-black px-2 py-1 rounded tracking-widest uppercase">
                      {pedido.id}
                    </span>
                    <h4 className="font-bold text-gray-800 mt-2">
                      {pedido.detalle}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      Realizado el: {pedido.fecha}
                    </p>
                  </div>
                  <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                    <span className="text-xl font-black text-primary">
                      {pedido.total}
                    </span>
                    <button
                      onClick={() => eliminarPedido(pedido.id)}
                      className="text-xs font-bold text-gray-400 hover:text-red-500 underline underline-offset-4 transition-colors uppercase tracking-wider"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Perfil;

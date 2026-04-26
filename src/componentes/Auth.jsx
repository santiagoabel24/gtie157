import React, { useState } from "react";

const Auth = () => {
  const [esRegistro, setEsRegistro] = useState(true);

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-[2rem] shadow-2xl p-8 border border-gray-100">
        {/* Encabezado */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">
            {esRegistro ? "Crear Cuenta" : "Bienvenido"}
          </h2>
          <p className="text-secondary font-bold text-xs uppercase tracking-widest mt-2">
            La Casa del Baguette de Leños
          </p>
        </div>

        {/* Formulario */}
        <form className="space-y-4">
          {esRegistro && (
            <div>
              <label className="block text-[10px] font-black uppercase text-gray-500 ml-1 mb-1">
                Nombre de Usuario
              </label>
              <input
                type="text"
                placeholder="Ej. PanaderoArtesanal"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary outline-none transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-[10px] font-black uppercase text-gray-500 ml-1 mb-1">
              Correo Electrónico
            </label>
            <input
              type="email"
              placeholder="tu@email.com"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-gray-500 ml-1 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-secondary text-white font-black py-4 rounded-xl transition-all duration-300 uppercase tracking-widest text-sm shadow-lg mt-4"
          >
            {esRegistro ? "Crear Cuenta" : "Iniciar Sesión"}
          </button>
        </form>

        {/* Cambio de modo */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-xs font-bold italic">
            {esRegistro
              ? "¿Ya tienes una cuenta?"
              : "¿Aún no eres parte de la casa?"}
          </p>
          <button
            onClick={() => setEsRegistro(!esRegistro)}
            className="text-primary font-black uppercase text-[10px] tracking-widest mt-2 hover:underline"
          >
            {esRegistro ? "Inicia Sesión Aquí" : "Regístrate Aquí"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;

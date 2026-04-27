import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut, // <-- Importamos signOut
} from "firebase/auth";

const Auth = () => {
  const [esRegistro, setEsRegistro] = useState(true);
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Este "candado" evita que el sistema te mande al perfil mientras creas la cuenta
  const registroEnProceso = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usuarioActual) => {
      // Solo lo manda al perfil si NO estamos a mitad de un registro
      if (usuarioActual && !registroEnProceso.current) {
        navigate("/perfil");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const manejarSubmit = async (e) => {
    e.preventDefault();

    try {
      if (esRegistro) {
        // 1. Ponemos el candado
        registroEnProceso.current = true;

        // 2. Creamos la cuenta en Firebase
        const credencialUsuario = await createUserWithEmailAndPassword(
          auth,
          correo,
          password
        );

        // 3. Le asignamos su nombre
        await updateProfile(credencialUsuario.user, {
          displayName: nombre,
        });

        // 4. ¡Lo deslogueamos a la fuerza para que inicie sesión él mismo!
        await signOut(auth);

        alert("¡Cuenta creada con éxito! Ahora por favor inicia sesión.");

        // 5. Lo pasamos a la pestaña de "Iniciar Sesión" y quitamos el candado
        setEsRegistro(false);
        setPassword("");
        registroEnProceso.current = false;
      } else {
        // LÓGICA DE INICIAR SESIÓN NORMAL
        await signInWithEmailAndPassword(auth, correo, password);
        // Al iniciar sesión exitosamente, el useEffect de arriba lo detecta y lo manda al Perfil
      }
    } catch (error) {
      console.error(error.code);
      registroEnProceso.current = false; // Quitamos el candado si hay error

      if (error.code === "auth/email-already-in-use")
        alert("Este correo ya está registrado.");
      else if (error.code === "auth/invalid-credential")
        alert("Correo o contraseña incorrectos.");
      else if (error.code === "auth/weak-password")
        alert("La contraseña debe tener al menos 6 caracteres.");
      else alert("Ocurrió un error. Intenta de nuevo.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-[2rem] shadow-2xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">
            {esRegistro ? "Crear Cuenta" : "Bienvenido"}
          </h2>
          <p className="text-secondary font-bold text-xs uppercase tracking-widest mt-2">
            La Casa del Baguette de Leños
          </p>
        </div>

        <form onSubmit={manejarSubmit} className="space-y-4">
          {esRegistro && (
            <div>
              <label className="block text-[10px] font-black uppercase text-gray-500 ml-1 mb-1">
                Nombre de Usuario
              </label>
              <input
                type="text"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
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
              required
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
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
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-xs font-bold italic">
            {esRegistro
              ? "¿Ya tienes una cuenta?"
              : "¿Aún no eres parte de la casa?"}
          </p>
          <button
            onClick={() => {
              setEsRegistro(!esRegistro);
              setPassword("");
            }}
            type="button"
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

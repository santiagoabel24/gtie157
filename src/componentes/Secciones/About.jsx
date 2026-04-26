import React from "react";
import { Link } from "react-router-dom"; // IMPORTANTE: Importamos Link

const About = () => {
  return (
    <div className="bg-white">
      {/* SECCIÓN HERO - HISTORIA */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Imagen con Estilo */}
          <div className="relative">
            <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-secondary rounded-[2rem] -z-10"></div>
            <img
              src="https://images.pexels.com/photos/6294399/pexels-photo-6294399.jpeg"
              alt="Panadero trabajando"
              className="rounded-[2rem] shadow-2xl w-full h-[400px] object-cover"
            />
          </div>

          {/* Texto de Información */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter leading-none">
              Nuestra <span className="text-primary">Esencia</span>
            </h2>
            <div className="w-20 h-1.5 bg-secondary rounded-full"></div>
            <p className="text-gray-600 text-lg leading-relaxed font-medium italic">
              "No solo hacemos pan, rescatamos el susurro del fuego y el aroma
              del trigo auténtico."
            </p>
            <p className="text-gray-700 leading-loose">
              En{" "}
              <span className="font-black">La Casa del Baguette de Leños</span>,
              cada pieza es una obra maestra de paciencia. Utilizamos técnicas
              ancestrales de fermentación natural y horneado exclusivo a la
              leña, lo que otorga a nuestras baguettes esa corteza crujiente y
              aroma ahumado que no encontrarás en ningún otro lugar.
            </p>
          </div>
        </div>
      </section>

      {/* SECCIÓN CURSOS - DISEÑO DESTACADO */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-inner border border-gray-100 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 order-2 md:order-1">
              <h3 className="text-3xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter mb-6">
                Aprende de los <span className="text-secondary">Maestros</span>
              </h3>
              <p className="text-gray-700 mb-8 text-lg">
                Nuestra pasión es tan grande que decidimos compartirla.
                Ofrecemos
                <span className="font-bold"> cursos especializados</span> donde
                aprenderás desde el manejo de la masa madre hasta el control
                perfecto del calor en horno de leña. Queremos que el arte del
                pan artesanal viva en tu cocina.
              </p>

              {/* --- BOTÓN ACTUALIZADO A LINK --- */}
              <Link
                to="/cursos"
                className="inline-block bg-primary hover:bg-secondary text-white font-black py-4 px-10 rounded-2xl transition-all duration-300 uppercase tracking-widest text-sm shadow-xl shadow-primary/20"
              >
                Explorar Cursos
              </Link>
            </div>

            <div className="flex-1 order-1 md:order-2">
              <img
                src="https://images.pexels.com/photos/6294254/pexels-photo-6294254.jpeg"
                alt="Curso de panadería"
                className="rounded-[2rem] shadow-lg rotate-3 hover:rotate-0 transition-transform duration-500 w-full h-[300px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN VALORES RÁPIDOS */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { t: "100% Leña", d: "El sabor auténtico del humo y el fuego." },
            {
              t: "Masa Madre",
              d: "Fermentaciones largas para una mejor digestión.",
            },
            { t: "Tradición", d: "Recetas heredadas, mejoradas con amor." },
          ].map((item, idx) => (
            <div
              key={idx}
              className="text-center p-8 rounded-[2rem] hover:bg-gray-50 transition-colors group"
            >
              <h4 className="text-xl font-black uppercase mb-3 text-primary group-hover:scale-110 transition-transform">
                {item.t}
              </h4>
              <p className="text-gray-600 text-sm font-bold uppercase tracking-widest">
                {item.d}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Banner = () => {
  const imagenes = [
    {
      id: 1,
      url: "https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg",
      titulo: "Sabor de Antaño",
      subtitulo: "Trigo seleccionado y horneado artesanal.",
    },
    {
      id: 2,
      url: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
      titulo: "Crujiente de Autor",
      subtitulo: "Harina orgánica y sal de mar.",
    },
    {
      id: 3,
      url: "https://images.pexels.com/photos/1387070/pexels-photo-1387070.jpeg",
      titulo: "Pasión Artesanal",
      subtitulo: "Receta secreta fermentada con paciencia.",
    },
  ];

  return (
    // SECCIÓN CON PADDING PARA QUE NO TOQUE LOS BORDES
    <section className="py-8 bg-white">
      <div className="container mx-auto px-4">
        {/* CAJA DETERMINADA CON BORDES REDONDEADOS Y SOMBRA */}
        <div className="overflow-hidden rounded-[2rem] shadow-2xl border border-gray-100">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            className="mySwiper h-[350px] md:h-[500px]"
          >
            {imagenes.map((img) => (
              <SwiperSlide key={img.id}>
                <div
                  className="relative w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${img.url})`,
                  }}
                >
                  <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-center px-6">
                    <h2 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter italic drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)] leading-none">
                      {img.titulo}
                    </h2>

                    <div className="w-16 md:w-24 h-1.5 bg-primary my-4 md:my-6 rounded-full shadow-lg"></div>

                    <p className="text-white text-lg md:text-xl font-bold italic tracking-wide max-w-2xl drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">
                      {img.subtitulo}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Banner;

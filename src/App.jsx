import Navbar from "./componentes/Navbar";

const App = () => {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      {/* Aquí irá el resto de tu contenido escolar */}
      <div className="container mt-10">
        <h2 className="text-primary text-3xl font-bold">
          Bienvenido al Frontend
        </h2>
      </div>
    </div>
  );
};

export default App;

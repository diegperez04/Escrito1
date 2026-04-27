import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import Tarjeta from "./Componentes/Tarjeta";

import "./App.css";

function App() {
  const Personas = [
    {
      id: "01",
      nombre: "Mateo",
      descripcion: "Pelo Rubio",
      profesion: "Peluquero",
    },
    {
      id: "02",
      nombre: "Martín",
      descripcion: "Pelo Morocho",
      profesion: "Programador",
    },
    {
      id: "03",
      nombre: "Paula",
      descripcion: "Pelo Castaño",
      profesion: "Farmaceutica",
    },
    {
      id: "04",
      nombre: "Mica",
      descripcion: "Pelo Violeta",
      profesion: "Músico",
    },
  ];

  const [mostrar, setMostrar] = useState(false);

  return (
    <div>
      <Tarjeta
        titulo="Tan Biónica"
        descripcion="Es una banda Argentina de pop/rock formada en 2002"
        categoria="Música"
      />
      <div className="mx-auto">
        <button className="boton" onClick={() => setMostrar(!mostrar)}>
          {mostrar ? "Ocultar Lista" : "Mostrar Lista"}
        </button>

        {mostrar &&
          Personas.map((Persona, index) => (
            <div className="card text-center mx-auto tarjetados" key={index}>
              <h1 className="titulo">Nombre: {Persona.nombre}</h1>
              <h2>ID:{Persona.id}</h2>
              <p>Descripción: {Persona.descripcion}</p>
              <p>Profesión: {Persona.profesion}</p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;

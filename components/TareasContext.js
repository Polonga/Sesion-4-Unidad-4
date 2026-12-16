import { createContext, useContext, useState } from "react";

const TareasContext = createContext(null);

const INICIALES = [
  { id: 1, titulo: "Comprar pan", fecha: "2026-12-10", urgente: false, hecha: false },
  { id: 2, titulo: "Llamar al médico", fecha: "2026-12-11", urgente: true, hecha: false },
  { id: 3, titulo: "Entregar el informe", fecha: "2026-12-14", urgente: true, hecha: false },
  { id: 4, titulo: "Regar las plantas", fecha: "2026-12-15", urgente: false, hecha: true },
];

export function TareasProvider({ children }) {
  const [tareas, setTareas] = useState(INICIALES);

  function añadir(titulo, fecha, urgente) {
    const nueva = { id: Date.now(), titulo, fecha, urgente, hecha: false };
    setTareas([...tareas, nueva]);
  }

  function alternar(id) {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  }

  function borrar(id) {
    setTareas(tareas.filter((t) => t.id !== id));
  }

  function borrarTodas() {
    setTareas([]);
  }

  return (
    <TareasContext.Provider value={{ tareas, añadir, alternar, borrar, borrarTodas }}>
      {children}
    </TareasContext.Provider>
  );
}

export function useTareas() {
  return useContext(TareasContext);
}

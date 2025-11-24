import Card, { CardBody } from "./components/Card";
import List from "./components/List";
import Button from "./components/Button";
import { useState } from "react";

function App() {
  const [isLoading] = useState(false);

  const jugadoresIniciales = [
    "Fatu Brown",
    "Enzo Gimenez",
    "Ignacio Ovando",
    "Juan Cruz Komar",
    "Agustín Sández",
    "Federico Navarro",
    "Tomás O'Connor",
    "Gaspar Duarte",
    "Angel Di Maria",
    "Jáminton Campaz",
    "Alejo Veliz",
  ];

  const [list, setList] = useState(jugadoresIniciales);

  const handleSelect = (elemento: string) => {
    console.log("Seleccionaste:", elemento);
  };

  const handleDelete = (elemento: string) => {
    setList((listaActual) => listaActual.filter((x) => x !== elemento));
  };

  const handleReiniciar = () => {
    setList(jugadoresIniciales);
  };

  return (
    <Card>
      <CardBody
        title="Rosario Central"
        text={`Total Jugadores: ${list.length}`}
      />

      {list.length ? (
        <List data={list} onSelect={handleSelect} onDelete={handleDelete} />
      ) : (
        "Sin jugadores para mostrar"
      )}

      <Button className="mt-3" isLoading={isLoading} onClick={handleReiniciar}>
        Reiniciar
      </Button>
    </Card>
  );
}

export default App;

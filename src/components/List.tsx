import React, { useState } from "react";
import Button from "./Button";
import { IoClose } from "react-icons/io5";

type Props = {
  data: string[];
  onSelect?: (elemento: string) => void;
  onDelete?: (elemento: string) => void;
};

function List({ data, onSelect, onDelete }: Props) {
  const [index, setIndex] = useState<number>(1);

  const handleSelect = (i: number, elemento: string) => {
    setIndex(i);
    onSelect?.(elemento);
  };

  const handleDelete = (
    e: React.MouseEvent<HTMLButtonElement>,
    elemento: string
  ) => {
    e.stopPropagation(); // evita activar el click del <li>
    onDelete?.(elemento); // llama al padre
  };

  return (
    <ul className="list-group">
      {data.map((elemento, i) => (
        <li
          onClick={() => handleSelect(i, elemento)}
          key={elemento}
          className={`list-group-item d-flex align-items-center ${
            index === i ? "active" : ""
          }`}
        >
          <span>{elemento}</span>

          <Button
            onClick={(e) => handleDelete(e, elemento)}
            className="btn-sm btn-danger ms-auto d-flex align-items-center gap-1"
          >
            <IoClose size={16} />
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default List;

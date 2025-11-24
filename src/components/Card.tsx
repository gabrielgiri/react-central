import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface CardBodyProps {
  title: string;
  text?: string;
}

function Card(props: Props) {
  const { children } = props;
  const width = {
    width: "350px",
  };

  return (
    <div className="card p-3" style={width}>
      {children}
    </div>
  );
}

export function CardBody(props: CardBodyProps) {
  const { title, text } = props;
  return (
    <div className="card-body">
      <h3 className="card-title">{title}</h3>
      <p className="card-text">{text}</p>
    </div>
  );
}

export default Card;

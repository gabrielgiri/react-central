// components/Button.tsx
import React, { ReactNode } from "react";

type OwnProps = {
  children: ReactNode;
  isLoading?: boolean;
};

// Extendemos los props nativos de un button para aceptar onClick(e), className, style, etc.
type Props = OwnProps & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
  children,
  isLoading = false,
  className = "",
  ...rest
}: Props) => {
  return (
    <button
      {...rest} // reenvía onClick, type, aria-*, etc.
      disabled={isLoading || rest.disabled}
      type={rest.type ?? "button"}
      className={`btn ${
        isLoading ? "btn-secondary" : "btn-primary"
      } ${className}`.trim()}
    >
      {isLoading ? "Cargando" : children}
    </button>
  );
};

export default Button;

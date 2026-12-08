"use client";

import { useState } from "react";

type DatosRegaloProps = { entidad: string; titular: string; cuenta: string };

export default function DatosRegalo({ entidad, titular, cuenta }: DatosRegaloProps) {
  const [aviso, setAviso] = useState("");
  const numero = cuenta.replace(/\s/g, "");

  async function copiarCuenta() {
    try {
      await navigator.clipboard.writeText(numero);
      setAviso("Número de cuenta copiado.");
    } catch {
      setAviso("Puedes seleccionar el número y copiarlo manualmente.");
    }
  }

  return (
    <div className="regalo-datos">
      <dl>
        <div><dt>Entidad</dt><dd>{entidad || "Por indicar"}</dd></div>
        <div><dt>Titular</dt><dd>{titular || "Por indicar"}</dd></div>
      </dl>
      {numero && (
        <div>
          <p className="regalo-cuenta-titulo">Número de cuenta</p>
          <div className="regalo-cuenta">
            <span className="regalo-numero">{cuenta}</span>
            <button type="button" onClick={copiarCuenta} aria-label="Copiar número de cuenta">Copiar</button>
          </div>
        </div>
      )}
      <div role="status">{aviso}</div>
    </div>
  );
}

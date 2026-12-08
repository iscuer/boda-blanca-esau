"use client";

import { useRef, useState } from "react";

type DatosRegaloProps = { entidad: string; titular: string; cuenta: string };

export default function DatosRegalo({ entidad, titular, cuenta }: DatosRegaloProps) {
  const campoCuenta = useRef<HTMLInputElement>(null);
  const [aviso, setAviso] = useState("");
  const numero = cuenta.replace(/\s/g, "");

  async function copiarCuenta() {
    try {
      await navigator.clipboard.writeText(numero);
      setAviso("Número de cuenta copiado.");
    } catch {
      campoCuenta.current?.focus();
      campoCuenta.current?.select();
      setAviso("Seleccionamos el número para que puedas copiarlo manualmente.");
    }
  }

  return (
    <div className="regalo-datos">
      <h3>Datos para el regalo</h3>
      <dl>
        <div><dt>Entidad</dt><dd>{entidad || "Por indicar"}</dd></div>
        <div><dt>Titular</dt><dd>{titular || "Por indicar"}</dd></div>
      </dl>
      <label htmlFor="regalo-cuenta">Número de cuenta</label>
      <div className="regalo-cuenta">
        <input id="regalo-cuenta" ref={campoCuenta} value={cuenta} readOnly placeholder="Por indicar" />
        <button type="button" onClick={copiarCuenta} disabled={!numero} aria-label="Copiar número de cuenta">Copiar</button>
      </div>
      <div role="status">{aviso}</div>
    </div>
  );
}

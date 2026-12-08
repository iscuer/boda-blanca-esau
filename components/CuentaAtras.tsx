"use client";

import { useEffect, useState } from "react";

export default function CuentaAtras({ hasta }: { hasta: string }) {
  const [restante, setRestante] = useState<number | null>(null);

  useEffect(() => {
    const destino = Date.parse(hasta);
    const segundos = () => Math.max(0, Math.ceil((destino - Date.now()) / 1000));
    setRestante(segundos());
    if (Date.now() >= destino) return;

    const intervalo = window.setInterval(() => {
      const actual = segundos();
      setRestante(actual);
      if (actual === 0) window.clearInterval(intervalo);
    }, 1000);
    return () => window.clearInterval(intervalo);
  }, [hasta]);

  const unidades = [
    { nombre: "Días", divisor: 86400, ciclo: Infinity },
    { nombre: "Horas", divisor: 3600, ciclo: 24 },
    { nombre: "Minutos", divisor: 60, ciclo: 60 },
    { nombre: "Segundos", divisor: 1, ciclo: 60 },
  ];

  return (
    <div className="cuenta-atras">
      <h3>{restante === 0 ? "¡Llegó el día!" : "Cuenta atrás para la boda"}</h3>
      {restante !== 0 && (
        <dl role="timer" aria-label="Tiempo hasta la boda">
          {unidades.map(({ nombre, divisor, ciclo }) => (
            <div key={nombre}>
              <dt>{nombre}</dt>
              <dd>{restante === null ? "—" : String(Math.floor(restante / divisor) % ciclo).padStart(2, "0")}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

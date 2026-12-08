import Image from "next/image";
import Triptico from "@/components/Triptico";
import RsvpForm from "@/components/RsvpForm";
import DatosRegalo from "@/components/DatosRegalo";
import CuentaAtras from "@/components/CuentaAtras";
import { boda, fechaBoda } from "./boda";
import panorama from "@/public/invitacion/panorama.webp";
import colegial from "@/public/invitacion/colegial.webp";

export default function Home() {
  return (
    <main id="inicio">
      <Triptico
        portada={<>
          <p className="invitacion-lema">Nos casamos</p>
          <div className="invitacion-adorno" aria-hidden="true">✦</div>
          <h1>Esaú García Villalba <span>y</span> Blanca González Romo</h1>
          <Image src={panorama} alt="" preload sizes="(max-width: 72rem) 95vw, 70rem" />
        </>}
        izquierda={
          <div className="invitacion-panel invitacion-historia">
            <Image src={colegial} alt="" sizes="(max-width: 48rem) 80vw, 22rem" />
            <p>Entre la brisa de Cádiz, el azahar de Sevilla y la solera de Talavera, hemos decidido unir nuestros caminos.</p>
          </div>
        }
        derecha={
          <section className="invitacion-panel invitacion-asistencia" aria-labelledby="titulo-asistencia">
            <h2 id="titulo-asistencia">Confirma tu asistencia</h2>
            <div className="invitacion-adorno" aria-hidden="true">✦</div>
            <p>El comienzo de nuestra historia más bonita juntos.</p>
            <a className="invitacion-boton" href="#confirmacion">Confirmar asistencia</a>
            <div className="invitacion-enlaces">
              <a href="#regalo">Regalo de boda</a>
            </div>
          </section>
        }
      >
          <section id="enlace" tabIndex={-1} className="boda-section invitacion-enlace" aria-labelledby="titulo-enlace">
            <h2 id="titulo-enlace">El enlace</h2>
            <p>Tenemos el placer de invitarte a celebrar nuestro enlace.</p>
            <time dateTime={fechaBoda.iso}>
              <strong>{fechaBoda.fecha}</strong>
              <span>{fechaBoda.hora}</span>
            </time>
            <div className="invitacion-adorno" aria-hidden="true">✦</div>
            <p><strong>Iglesia Santa María la Mayor</strong><br />(La Colegial)<br />Talavera de la Reina</p>
            <p>Después celebraremos el banquete en <strong>Finca La Hacienda</strong>.</p>
            <div className="invitacion-enlaces">
              <a href="#hoteles">Dónde alojarse</a>
            </div>
          </section>
      <section id="mensajes" tabIndex={-1} className="boda-section" aria-labelledby="titulo-mensajes">
        <h2 id="titulo-mensajes">Para vosotros</h2>
        <p>{boda.mensaje}</p>
        <CuentaAtras hasta={fechaBoda.iso} />
      </section>
      <section id="talavera" tabIndex={-1} className="boda-section" aria-labelledby="titulo-talavera">
        <h2 id="titulo-talavera">Lugares en Talavera</h2>
        {boda.lugares.map(({ titulo, sitios }) => (
          <div key={titulo} className="mt-6">
            <h3 className="font-serif text-2xl">{titulo}</h3>
            <ul className="hoteles-lista mt-2">
              {sitios.map(({ nombre, detalle, url }) => (
                <li key={nombre}><a href={url}>{nombre}</a><p className="mx-auto">{detalle}</p></li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section id="hoteles" tabIndex={-1} className="boda-section" aria-labelledby="titulo-hoteles">
        <h2 id="titulo-hoteles">Dónde alojarse</h2>
        {boda.hoteles.length ? (
          <ul className="hoteles-lista">
            {boda.hoteles.map(({ nombre, zona, url }) => (
              <li key={url}>
                <a href={url}>{nombre}</a>
                <p>{zona}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>Las recomendaciones de alojamiento están pendientes.</p>
        )}
      </section>
      <section id="regalo" tabIndex={-1} className="boda-section regalo" aria-labelledby="titulo-regalo">
        <h2 id="titulo-regalo">Regalo de boda</h2>
        <p>{boda.regalo.texto || "El detalle del regalo está pendiente."}</p>
        <DatosRegalo entidad={boda.regalo.entidad} titular={boda.regalo.titular} cuenta={boda.regalo.cuenta} />
        {boda.regalo.enlace && <a href={boda.regalo.enlace}>Ver información del regalo</a>}
      </section>
      <section id="confirmacion" tabIndex={-1} className="boda-section triptico-confirmacion">
        <h2 className="text-center font-serif text-5xl">¿Nos acompañas?</h2>
        <RsvpForm />
      </section>
      </Triptico>
      <footer className="px-6 py-8 text-center text-sm">
        <a href="/novios" className="underline underline-offset-4">Zona privada</a>
      </footer>
    </main>
  );
}

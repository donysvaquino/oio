import { useEffect, useRef, useState } from "react";
import caio from "../assets/equipe-caio-laurini.webp";
import dony from "../assets/equipe-dony-silva.webp";
import enzo from "../assets/equipe-enzo-yuri.webp";
import esther from "../assets/equipe-esther-vicente.webp";
import julia from "../assets/equipe-julia-alves.webp";

const members = [
  { name: "Caio Laurini", role: "Documentador", photo: caio, bio: "Quero seguir no Direito e acredito que a tecnologia também deve ser justa e acessível.", instagram: "laurini_03" },
  { name: "Dony Silva", role: "Programador", photo: dony, bio: "Gosto de tecnologia e quero usá-la para tornar o dia a dia mais acessível.", instagram: "donyaquino" },
  { name: "Enzo Yuri", role: "Designer", photo: enzo, bio: "Quero usar o design para criar experiências digitais mais claras e inclusivas.", instagram: "enzoyuuri" },
  { name: "Esther Vicente", role: "Modeladora 3D", photo: esther, bio: "Gosto de tecnologia e de criar soluções que facilitem a vida de mais pessoas.", instagram: "xsvicente_" },
  { name: "Julia Alves", role: "Pesquisadora", photo: julia, bio: "Gosto de ajudar pessoas e quero que a tecnologia seja útil e acessível no dia a dia.", instagram: "julialvessb" },
];

function Portrait({ member, large = false }) {
  return member.photo ? (
    <img loading="lazy" decoding="async" className={`team__portrait${large ? " team__portrait--large" : ""}`} src={member.photo} alt={`Foto de ${member.name}`} />
  ) : (
    <div className={`team__portrait team__portrait--empty${large ? " team__portrait--large" : ""}`} aria-hidden="true">
      {member.name.split(" ").map((part) => part[0]).join("")}
    </div>
  );
}

export default function Team() {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (selected && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [selected]);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <div className="team__grid">
        {members.map((member) => (
          <button
            className="team__card"
            type="button"
            key={member.name}
            aria-haspopup="dialog"
            aria-label={`Conhecer ${member.name}, ${member.role}`}
            onClick={(event) => { triggerRef.current = event.currentTarget; setSelected(member); }}
          >
            <Portrait member={member} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </button>
        ))}
      </div>

      <dialog
        className="team__dialog"
        ref={dialogRef}
        aria-labelledby="team-dialog-name"
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        onClose={() => { setSelected(null); triggerRef.current?.focus(); }}
      >
        {selected && (
          <div className="team__dialog-content">
            <button className="team__dialog-close" type="button" aria-label="Fechar perfil" onClick={close}>×</button>
            <Portrait member={selected} large />
            <div className="team__dialog-copy">
              <h2 id="team-dialog-name">{selected.name}</h2>
              <p className="team__dialog-role">{selected.role}</p>
              {selected.bio && <p className="team__dialog-bio">{selected.bio}</p>}
              {selected.instagram && (
                <a href={`https://www.instagram.com/${selected.instagram.replace(/^@/, "")}/`} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                    <circle cx="12" cy="12" r="4.2" />
                    <circle cx="17.6" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  <span>@{selected.instagram.replace(/^@/, "")}</span>
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

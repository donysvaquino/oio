import { useEffect, useRef, useState } from "react";

const members = [
  { name: "Caio Laurini", role: "Documentador", photo: "", bio: "Caio tem interesse em seguir na área do Direito. Para ele, soluções acessíveis ajudam a tornar a tecnologia mais justa e presente na vida de todos.", instagram: "laurini_03" },
  { name: "Dony Silva", role: "Programador", photo: "", bio: "Dony gosta de tecnologia e de descobrir como ela pode resolver problemas do dia a dia. No OIO, vê uma oportunidade de usar esse interesse para ampliar a acessibilidade.", instagram: "donyaquino" },
  { name: "Enzo Yuri", role: "Designer", photo: "", bio: "Enzo se interessa por design e por formas de tornar a experiência digital mais inclusiva. Acredita que um bom projeto deve ser claro, acessível e útil para diferentes pessoas.", instagram: "enzoyuuri" },
  { name: "Esther Vicente", role: "Modeladora 3D", photo: "", bio: "Esther gosta da área de tecnologia e acredita que ela pode abrir caminhos para mais pessoas. Seu interesse é criar soluções que unam funcionalidade, acessibilidade e uso no cotidiano.", instagram: "xsvicente_" },
  { name: "Julia Alves", role: "Pesquisadora", photo: "", bio: "Julia gosta de ajudar outras pessoas e valoriza ideias que fazem diferença na rotina. Para ela, a tecnologia é mais útil quando pode ser acessível e atender necessidades reais.", instagram: "julialvessb" },
];

function Portrait({ member, large = false }) {
  return member.photo ? (
    <img className={`team__portrait${large ? " team__portrait--large" : ""}`} src={member.photo} alt={`Foto de ${member.name}`} />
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

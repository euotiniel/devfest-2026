import React from "react";
import { Frame, GDG } from "../components/Branding";

export default function Speaker() {
  return (
    <>
      <Frame variant="content" />
      <GDG />

      <div className="content">
        <div className="eyebrow">01 / Apresentação</div>

        <h2>Otoniel Emanuel</h2>

        <div className="diagram">
          <div className="grid2 stretch-row speaker-grid">
            <div className="card speaker-symbol">
              <img
                src="./assets/euotiniel.jpg"
                className="speaker-photo"
                alt="Otoniel Emanuel"
              />
            </div>

            <div className="speaker-details">
              <div className="card">
                <h3>Analista Programador</h3>
                <p>Banco BIR</p>
              </div>

              <div className="card">
                <h3>Coordenador da Faculdade de Engenharia</h3>
                <p>Associação dos Estudantes da UCAN</p>
              </div>

              <div className="card">
                <h3>4º ano de Engenharia Informática</h3>
                <p>Harvard University</p>
              </div>

              
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
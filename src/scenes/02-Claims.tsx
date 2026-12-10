import React from "react";
import { Frame, GDG } from "../components/Branding";
const initialState = () => ({ n: 0 });
export default class Claims extends React.Component<
  {},
  ReturnType<typeof initialState>
> {
  state = initialState();
  render() {
    const { n } = this.state;
    const claims = [
      ["01", "Ser centralizada.", "blue"],
      ["02", "Ter o seu histórico alterado.", "yellow"],
      ["03", "Armazenar informações falsas.", "red"],
    ];
    return (
      <>
        <Frame variant="content" />
        <GDG />
        <div className="content">
          <div className="eyebrow">01 / Antes de começarmos</div>
          <h2>Uma blockchain pode…</h2>
          <div className="diagram">
            <div className="grid3" id="claims">
              {claims.map(([num, t, c], i) => (
                <div
                  key={num}
                  className={`card ${i < n ? c : "white"} ${i === n - 1 ? "reveal" : ""} claim-card`}
                >
                  <span className="eyebrow">{num}</span>
                  <div className="claim-text">{i < n ? t : "?"}</div>
                </div>
              ))}
            </div>
            <div className="row between">
              <button
                className="action"
                id="reveal"
                disabled={n === 3}
                onClick={() => this.setState({ n: n + 1 })}
              >
                Revelar afirmação →
              </button>
              <span className="caption" id="claimCount">
                {n} / 3
              </span>
            </div>
            <div className="lead opening-question" id="question">
              {n === 3
                ? "Então, por que razão associamos blockchain à confiança?"
                : ""}
            </div>
          </div>
        </div>
      </>
    );
  }
}

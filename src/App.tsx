import React from "react";
import { scenes } from "./data/scenes";
import { notes } from "./data/notes";
import { sceneComponents } from "./scenes";
import { pad } from "./lib/blockchain";

interface PlayerState {
  index: number;
  revision: number;
  showNotes: boolean;
  scale: number;
  fallback: boolean;
}
export default class App extends React.Component<{}, PlayerState> {
  state: PlayerState = {
    index: 0,
    revision: 0,
    showNotes: false,
    scale: 1,
    fallback: false,
  };
  private viewport = { current: null as HTMLDivElement | null };
  private nav = { current: null as HTMLElement | null };
  private observer: ResizeObserver | null = null;
  componentDidMount() {
    this.observer = new ResizeObserver(this.measure);
    if (this.viewport.current) this.observer.observe(this.viewport.current);
    document.addEventListener("fullscreenchange", this.measure);
    document.addEventListener("keydown", this.keydown);
    this.measure();
  }
  componentWillUnmount() {
    this.observer?.disconnect();
    document.removeEventListener("fullscreenchange", this.measure);
    document.removeEventListener("keydown", this.keydown);
  }
  private measure = () => {
    const v = this.viewport.current;
    if (!v) return;
    const scale = Math.min(v.clientWidth / 1440, v.clientHeight / 810);
    if (scale !== this.state.scale) this.setState({ scale });
  };
  private go = (index: number) => {
    this.setState(
      (s) => ({
        index: Math.max(0, Math.min(scenes.length - 1, index)),
        revision: s.revision + 1,
      }),
      () => {
        this.nav.current?.children[this.state.index]?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
      },
    );
  };
  private reset = () => this.setState((s) => ({ revision: s.revision + 1 }));
  private toggleNotes = () =>
    this.setState((s) => ({ showNotes: !s.showNotes }));
  private full = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (this.state.fallback)
        this.setState({ fallback: false }, this.measure);
      else if (this.viewport.current)
        await this.viewport.current.requestFullscreen();
    } catch {
      this.setState((s) => ({ fallback: !s.fallback }), this.measure);
    }
  };
  private keydown = (e: KeyboardEvent) => {
    if (
      e.target instanceof HTMLElement &&
      e.target.matches("input,textarea,select,[contenteditable]")
    ) {
      if (e.key === "Escape") e.target.blur();
      return;
    }
    switch (e.key.toLowerCase()) {
      case "arrowright":
      case "pagedown":
        e.preventDefault();
        this.go(this.state.index + 1);
        break;
      case "arrowleft":
      case "pageup":
        e.preventDefault();
        this.go(this.state.index - 1);
        break;
      case "f":
        e.preventDefault();
        void this.full();
        break;
      case "r":
        e.preventDefault();
        this.reset();
        break;
      case "n":
        if (!document.fullscreenElement && !this.state.fallback)
          this.toggleNotes();
        break;
      case "escape":
        this.setState({ fallback: false }, this.measure);
        break;
    }
  };
  render() {
    const { index, revision, showNotes, scale, fallback } = this.state;
    const s = scenes[index],
      Scene = sceneComponents[index];
    return (
      <>
        <header className="toolbar">
          <div className="brand">
            <b>{"{ }"}</b>
            <div>
              <strong>DevFest Luanda</strong>
              <small>2026 / Apresentação interactiva</small>
            </div>
          </div>
          <div className="tools">
            <button id="notesToggle" onClick={this.toggleNotes}>
              Notas · N
            </button>
            <button id="reset" onClick={this.reset}>
              Repor · R
            </button>
            <button id="present" onClick={this.full}>
              Apresentar · F
            </button>
          </div>
        </header>
        <main>
          <aside>
            <div className="navlabel">
              ROTEIRO <span id="total">{scenes.length}</span>
            </div>
            <nav
              id="nav"
              ref={(el) => {
                this.nav.current = el;
              }}
            >
              {scenes.map((item, i) => (
                <button
                  key={i}
                  className={i === index ? "active" : ""}
                  aria-current={i === index ? "step" : undefined}
                  onClick={() => this.go(i)}
                >
                  <span>{pad(i + 1)}</span>
                  {item.title}
                </button>
              ))}
            </nav>
          </aside>
          <section className="workspace">
            <div className="meta">
              <div>
                <small id="chapter">CAPÍTULO {pad(s.ch)} / 10</small>
                <h1 id="sceneTitle">{s.title}</h1>
              </div>
              <span id="time">{s.time}</span>
            </div>
            <div
              className={`viewport${fallback ? " fullscreen-fallback" : ""}`}
              id="viewport"
              ref={(el) => {
                this.viewport.current = el;
              }}
            >
              <div
                className="stage"
                id="stage"
                data-scene={index + 1}
                style={{ "--scale": scale } as React.CSSProperties}
              >
                <Scene key={`${index}-${revision}`} />
              </div>
            </div>
            <div className="bottom">
              <button
                id="prev"
                disabled={index === 0}
                onClick={() => this.go(index - 1)}
              >
                ← Anterior
              </button>
              <div className="progress">
                <div
                  id="progress"
                  style={{ width: `${((index + 1) / scenes.length) * 100}%` }}
                />
              </div>
              <span id="position">
                {pad(index + 1)} / {pad(scenes.length)}
              </span>
              <button
                id="next"
                disabled={index === scenes.length - 1}
                onClick={() => this.go(index + 1)}
              >
                Próximo →
              </button>
            </div>
            <section id="notes" hidden={!showNotes}>
              <div className="notesHead">
                <b>Notas do apresentador</b>
                <small>Não aparecem no ecrã inteiro</small>
              </div>
              <div id="cue">{s.cue}</div>
              <div id="script">{notes[s.ch]?.text || ""}</div>
            </section>
            <p className="keyboard">
              ← → navegar · F apresentar · R repor demonstração · N notas · Esc
              sair
            </p>
          </section>
        </main>
      </>
    );
  }
}

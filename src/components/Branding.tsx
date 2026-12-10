import React from "react";
export function Frame({
  variant = "content",
}: {
  variant?: "cover" | "content" | "conclusao";
}) {
  return (
    <img
      className="frame"
      src={`./assets/svg/frame-${variant}.svg`}
      alt=""
      aria-hidden="true"
    />
  );
}
export function GDG() {
  return (
    <img
      className="gdg"
      src="./assets/gdg-5.png"
      alt="Google Developer Groups"
    />
  );
}
export function DevFest({ closing = false }: { closing?: boolean }) {
  return (
    <div className={`devbrand${closing ? " closing-brand" : ""}`}>
      <img src="./assets/devfest-5.png" alt="DevFest" />
      <div className="location">Luanda</div>
    </div>
  );
}

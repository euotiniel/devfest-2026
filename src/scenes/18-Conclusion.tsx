import React from "react";
import { Frame, DevFest } from "../components/Branding";

export default function Conclusion() {
  return (
    <>
      <Frame variant="conclusao" />
      <DevFest closing />

      <div
        className="quote closing-quote"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          minHeight: "420px",
        }}
      >
        <div
          className="reveal"
          lang="ja"
          style={{
            fontSize: "76px",
            fontWeight: 700,
            letterSpacing: "-2px",
            lineHeight: 1.2,
            marginBottom: "24px",
          }}
        >
          ありがとうございました
        </div>

        <div
          className="reveal"
          style={{
            fontSize: "38px",
            fontWeight: 400,
            letterSpacing: "-1px",
            animationDelay: "200ms",
          }}
        >
          Arigatou gozaimashita.
        </div>
      </div>
    </>
  );
}
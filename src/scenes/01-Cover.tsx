import React from "react";
import { Frame, GDG, DevFest } from "../components/Branding";
export default function Cover() {
  return (
    <>
      <Frame variant="cover" />
      <GDG />
      <DevFest />
      <div className="year">2026</div>
      <h1 className="coverTitle">
        <span>Blockchain:</span>
        <span>A Engenharia da</span>
        <span>Confiança Digital</span>
      </h1>
      <div className="coverAuthor">
        Otoniel Emanuel
        <br />
        <small>DevFest Luanda · Google Developer Groups</small>
      </div>
    </>
  );
}

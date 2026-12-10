import React from "react";
import { BlockData, pad, short } from "../lib/blockchain";
export function Block({ block: b }: { block: BlockData }) {
  return (
    <div
      className={`block ${b.i === 0 ? "genesis" : ""} ${b.bad ? "invalid" : ""}`}
    >
      <div className="top">
        <span>{b.i === 0 ? "Génesis" : "Bloco " + pad(b.i + 1)}</span>
        <span>#{pad(b.i + 1)}</span>
      </div>
      <div className="details">
        <span className="label">DADOS</span>
        <b>{b.data}</b>
        <span className="label">HASH ANTERIOR</span>
        <code>{b.i === 0 ? "00000000…" : short(b.prev)}</code>
        <span className="label">HASH DO BLOCO</span>
        <code>{short(b.hash)}</code>
      </div>
    </div>
  );
}
export function Chain({ blocks }: { blocks: BlockData[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <React.Fragment key={b.i}>
          {i > 0 && (
            <div className={`arrow ${b.bad ? "linkbroken" : ""}`}>
              {b.bad ? "↛" : "→"}
            </div>
          )}
          <Block block={b} />
        </React.Fragment>
      ))}
    </>
  );
}

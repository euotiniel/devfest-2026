import React from 'react';
import {Frame,GDG} from '../components/Branding';
export default function PowPos(){return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">07 / PoW × PoS</div><h2>Duas abordagens para o consenso.</h2><div className="diagram"><div className="grid2"><div className="card blue consensus-card"><span className="label">BITCOIN</span><h3 className="consensus-title">Proof of Work</h3><img src="./assets/svg/proof-of-work.svg" width="100%" height="135" alt="" aria-hidden="true"/><p>Recurso: poder computacional e energia.</p></div><div className="card green consensus-card"><span className="label">ETHEREUM</span><h3 className="consensus-title">Proof of Stake</h3><img src="./assets/svg/proof-of-stake.svg" width="100%" height="135" alt="" aria-hidden="true"/><p>Recurso: capital comprometido como garantia.</p></div></div><div className="caption">Em ambos os modelos, a concentração do recurso pode concentrar poder.</div></div></div>
</>;}

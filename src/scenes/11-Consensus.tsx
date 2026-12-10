import React from 'react';
import {Frame,GDG} from '../components/Branding';
const initialState=()=>({selected:0});
export default class Consensus extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
render(){const {selected}=this.state;const types=[['Pública','blue','Bitcoin · Ethereum','Participação aberta segundo as regras do protocolo.'],['Privada','yellow','Kinexys Digital Payments','Participação reservada a entidades autorizadas.'],['Consórcio','green','Várias organizações','Administração e validação podem ser partilhadas.']];
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">07 / Regras de participação</div><h2>Consenso: a engenharia do acordo.</h2><div className="diagram"><div className="grid3" id="networkTypes">{types.map(([t,c,ex],i)=><button key={t} className={`card ${c} network-type-card ${i===selected?'type-selected':''}`} data-type={i} onClick={()=>this.setState({selected:i})}><span className="eyebrow">0{i+1}</span><div className="network-type-title">{t}</div><div className="network-type-example">{ex}</div></button>)}</div><div className="card network-type-info" id="typeInfo"><b className="network-type-label">{types[selected][0]}</b><p className="network-type-description">{types[selected][3]}</p></div><p className="caption">Pública / privada / consórcio não determinam, por si só, o grau de descentralização.</p></div></div>
</>;}
}

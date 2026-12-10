import React from 'react';
import {Frame,GDG} from '../components/Branding';
const initialState=()=>({fail:false});
export default class Architecture extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
render(){const {fail}=this.state;
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">05 / Arquitectura</div><h2>Onde está a autoridade?</h2><div className="diagram"><div className="grid2"><div className="card yellow network-card"><div className="row between"><h3>Centralizada</h3><span className="pill">1 autoridade</span></div><div id="centralNet"><img className="net" src={`./assets/svg/network-central-${fail?'offline':'online'}.svg`} alt="Diagrama de rede centralizada"/></div><p id="centralState" className="network-state">{fail?'Servidor indisponível · comunicação interrompida.':'Participantes dependem do servidor.'}</p></div><div className="card green network-card"><div className="row between"><h3>Descentralizada</h3><span className="pill">N nós</span></div><div id="peerNet"><img className="net" src={`./assets/svg/network-peer-${fail?'offline':'online'}.svg`} alt="Diagrama de rede descentralizada"/></div><p id="peerState" className="network-state">{fail?'Um nó falhou · os demais ainda comunicam.':'Participantes podem verificar localmente.'}</p></div></div><div className="row between"><button className="action" id="nodeFail" onClick={()=>this.setState({fail:!fail})}>{fail?'Restaurar nó':'Simular falha de um nó'}</button><span className="caption">Trustless ≠ ausência total de confiança</span></div></div></div>
</>;}
}

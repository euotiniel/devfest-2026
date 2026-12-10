import React from 'react';
import {Frame,GDG} from '../components/Branding';
const initialState=()=>({traitor:false,sent:false});
export default class Byzantine extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
render(){const {traitor,sent}=this.state;
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">06 / Generais bizantinos · 1982</div><h2>Como chegar a um acordo?</h2><div className="diagram"><div className="grid2 generals-grid"><div id="generals" className="card generals-panel"><img className="generals-graphic" src={`./assets/svg/generals-${traitor?'traitor':'loyal'}-${sent?'sent':'idle'}.svg`} alt="Diagrama dos generais"/></div><div className="generals-controls"><div id="genResult" className={`card ${traitor&&sent?'red':sent?'green':''}`}><h3>{!sent?'Mensagem por enviar':traitor?'Mensagens contraditórias.':'Mensagens iguais.'}</h3><p>{!sent?'O que acontece quando não sabemos em quem confiar?':traitor?'G2 recebe ATACAR; G3 recebe RETIRAR. Como decidir?':'G2 e G3 recebem ATACAR.'}</p></div><button className="action" id="traitor" onClick={()=>this.setState({traitor:!traitor,sent:false})}>{traitor?'Desactivar traidor':'Activar general traidor'}</button><button className="action secondary" id="sendMsg" onClick={()=>this.setState({sent:true})}>Enviar mensagem</button></div></div><div className="caption">Generais → nós · Mensageiros → rede de comunicação</div></div></div>
</>;}
}

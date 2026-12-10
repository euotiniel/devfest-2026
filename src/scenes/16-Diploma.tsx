import React from 'react';
import {Frame,GDG} from '../components/Branding';
const initialState=()=>({revealed:false});
export default class Diploma extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
render(){const {revealed}=this.state;
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">10 / A confiança não desapareceu</div><h2>Tudo certo. Excepto a verdade.</h2><div className="diagram"><div className="grid2 diploma-grid"><div className="card diploma-paper"><span className="eyebrow">UNIVERSIDADE FICTÍCIA</span><div className="diploma-title">Diploma</div><p>Conferido a</p><h3 className="diploma-name">Otoniel Emanuel</h3><div className="caption">Documento ilustrativo · sem validade</div></div><div className="card diploma-checklist"><div className="checkrow">Assinatura digital <b>VÁLIDA</b></div><div className="checkrow">Integridade dos hashes <b>VÁLIDA</b></div><div className="checkrow">Consenso da rede <b>ACEITE</b></div><div className="checkrow" id="truthRow">Frequentou a universidade? <b className={revealed?'fail':'pending-check'}>{revealed?'NÃO':'?'}</b></div></div></div><div className="row between"><button className="action" id="revealTruth" disabled={revealed} onClick={()=>this.setState({revealed:true})}>Verificar a realidade</button><b id="truthResult" className="truth-result">{revealed?'A blockchain funcionou. A informação é falsa.':''}</b></div><span className="caption">Cenário hipotético · verificável não é necessariamente verdadeiro.</span></div></div>
</>;}
}

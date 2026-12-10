import React from 'react';
import {Frame,GDG,DevFest} from '../components/Branding';
import {sha256} from '../lib/sha256.js';
const initialState=()=>({nonce:0,count:0,latest:'',running:false,sol:false,status:'À procura de um hash que comece com 000.',tone:'neutral'});
export default class Mining extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
private timer:ReturnType<typeof setTimeout>|undefined; private base='DevFest Luanda | Bloco 07 | nonce=';
componentWillUnmount(){clearTimeout(this.timer);}
private tick=()=>{if(!this.state.running)return;let {nonce,count,latest}=this.state;let sol=false;for(let i=0;i<85;i++){latest=sha256(this.base+nonce);count++;if(latest.startsWith('000')){sol=true;break;}nonce++;}this.setState({nonce,count,latest,sol,running:!sol,status:sol?'Solução encontrada · '+count+' tentativas.':'A calcular hashes…',tone:sol?'':'neutral'},()=>{if(this.state.running)this.timer=setTimeout(this.tick,22);});};
private start=()=>{clearTimeout(this.timer);this.setState({running:true,status:'A calcular hashes…',tone:'neutral'},this.tick);};
private stop=()=>{clearTimeout(this.timer);this.setState({running:false,status:'Mineração em pausa.',tone:'neutral'});};
private check=()=>{const h=sha256(this.base+this.state.nonce);const valid=h===this.state.latest&&h.startsWith('000');this.setState({status:valid?'Válido · verificado com um único cálculo SHA-256.':'Inválido.',tone:valid?'':'bad'});};
render(){const s=this.state;
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">07 / Proof of Work</div><h2>Encontrar um hash válido.</h2><div className="diagram"><div className="row between"><span className="pill yellow">ALVO · 000…</span><span className="caption">Bloco demo · SHA-256</span></div><div className="grid2"><div className="card"><span className="label">NONCE</span><div className="big mono" id="nonce">{s.nonce.toLocaleString('pt-PT')}</div></div><div className="card blue"><span className="label">TENTATIVAS</span><div className="big mono" id="tries">{s.count.toLocaleString('pt-PT')}</div></div></div><div className="hashbox"><span className="label">HASH ACTUAL</span><div id="mineHash" className="hashtext">{s.sol?<><span className="changed">000</span>{s.latest.slice(3)}</>:s.latest||'—'}</div></div><div className="row"><button className="action" id="mine" disabled={s.running||s.sol} onClick={this.start}>Iniciar mineração</button><button className="action secondary" id="stopMine" disabled={!s.running} onClick={this.stop}>Parar</button><button className="action secondary" id="checkMine" disabled={!s.sol} onClick={this.check}>Verificar solução</button></div><div className={`status ${s.tone}`} id="mineStatus" role="status">{s.status}</div></div></div>
</>;}
}

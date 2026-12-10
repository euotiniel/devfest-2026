import React from 'react';
import {Frame,GDG} from '../components/Branding';
import {pad} from '../lib/blockchain';
const initialState=()=>({h:3,a:1,run:false,steps:0,power:35});
export default class Majority extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
private timer:ReturnType<typeof setTimeout>|undefined;
componentWillUnmount(){clearTimeout(this.timer);}
private step=()=>{this.setState(s=>{const attacker=Math.random()*100<s.power;return {a:s.a+(attacker?1:0),h:s.h+(attacker?0:1),steps:s.steps+1};});};
private tick=()=>{if(!this.state.run)return;const attacker=Math.random()*100<this.state.power;this.setState(s=>({a:s.a+(attacker?1:0),h:s.h+(attacker?0:1),steps:s.steps+1,run:s.steps+1<36}),()=>{if(this.state.run)this.timer=setTimeout(this.tick,210);});};
private toggle=()=>{clearTimeout(this.timer);if(this.state.run)this.setState({run:false});else this.setState(s=>({run:true,h:s.steps>=36?3:s.h,a:s.steps>=36?1:s.a,steps:s.steps>=36?0:s.steps}),this.tick);};
private reset=()=>{clearTimeout(this.timer);this.setState({h:3,a:1,run:false,steps:0});};
render(){const s=this.state;const bars=(n:number,c:string)=>Array.from({length:Math.min(n,14)},(_,i)=><span key={i} className={`race-block ${c}`}>{pad(Math.max(1,n-13)+i)}</span>);
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">08 / A corrida pelo histórico</div><h2>Reconstruir o passado. Construir o futuro.</h2><div className="diagram"><div className="row between"><span className="caption">Poder computacional do atacante</span><b id="powerValue" className="power-value">{s.power}%</b></div><input className="slider" type="range" min="10" max="90" step="5" id="power" aria-label="Poder computacional do atacante" value={s.power} onChange={e=>this.setState({power:Number(e.target.value)})}/><div className="row between"><span className="label">REDE HONESTA</span><b id="honestCount">{s.h} blocos</b></div><div className="racebar" id="honestRace">{bars(s.h,'green')}</div><div className="row between"><span className="label">HISTÓRICO ALTERNATIVO</span><b id="attackCount">{s.a} blocos</b></div><div className="racebar" id="attackRace">{bars(s.a,'red')}</div><div className="row"><button className="action" id="startRace" onClick={this.toggle}>{s.run?'Pausar':'Simular corrida'}</button><button className="action secondary" id="stepRace" disabled={s.run} onClick={this.step}>+ 1 bloco</button><button className="action secondary small" id="resetRace" onClick={this.reset}>Repor</button><span className="caption" id="raceHint">{s.a>s.h?'Alternativa à frente (modelo)':s.a===s.h?'Empate':'Rede à frente'}</span></div><div className="caption">Modelo probabilístico · até 14 blocos visíveis por cadeia · não pode falsificar assinaturas.</div></div></div>
</>;}
}

import React from 'react';
import {Frame,GDG} from '../components/Branding';
const initialState=()=>({choice:0});
export default class Incentives extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
render(){const {choice}=this.state;
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">09 / Incentivos e teoria dos jogos</div><h2>E se ser honesto compensar?</h2><div className="diagram"><div className="grid2"><div className="card green"><span className="label">ESCOLHA A</span><h3>Produzir bloco válido</h3><p>Custo: 20 · Recompensa: 50 (se aceite)</p><div className="big incentive-value">+30</div><button className="action secondary" id="validChoice" onClick={()=>this.setState({choice:1})}>Escolher A</button></div><div className="card red"><span className="label">ESCOLHA B</span><h3>Produzir bloco inválido</h3><p>Custo: 20 · Recompensa: 0</p><div className="big incentive-value">−20</div><button className="action secondary" id="invalidChoice" onClick={()=>this.setState({choice:2})}>Escolher B</button></div></div><div className={`status ${choice===0?'neutral':choice===2?'bad':''}`} id="incentiveResult" role="status">{['Escolhe uma estratégia.','Bloco aceite · saldo líquido +30 unidades.','Bloco rejeitado · custo de 20 unidades, sem recompensa.'][choice]}</div><span className="caption">Exemplo ilustrativo · em PoS, certas violações podem provocar perda de stake.</span></div></div>
</>;}
}

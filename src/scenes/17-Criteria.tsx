import React from 'react';
import {Frame,GDG} from '../components/Branding';
const initialState=()=>({selected:[] as number[]});
export default class Criteria extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
render(){const {selected}=this.state;const items=[['Histórico partilhado','Várias entidades precisam do mesmo histórico.'],['Verificação independente','Os participantes precisam de verificar por si.'],['Menos intermediários','Reduzir dependência de uma entidade específica.']];
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">10 / Escolha de arquitectura</div><h2>Nem tudo precisa de uma blockchain.</h2><div className="diagram"><div className="grid3" id="criteria">{items.map(([a,b],i)=><button key={a} data-crit={i} className={`card ${selected.includes(i)?'green':''} criteria-card`} onClick={()=>this.setState({selected:selected.includes(i)?selected.filter(x=>x!==i):[...selected,i]})}><span className="pill">{selected.includes(i)?'✓':'+'} 0{i+1}</span><h3 className="criteria-title">{a}</h3><p>{b}</p></button>)}</div><div className="row between"><button className="action secondary small" id="criteriaReset" onClick={()=>this.setState({selected:[]})}>Limpar selecção</button><span className="caption">Critérios para justificar complexidade</span></div><div className="status neutral" id="criteriaResult" role="status">{selected.length?'Avalia se os benefícios justificam os custos e as condições de segurança.':'Uma base de dados convencional pode ser suficiente.'}</div></div></div>
</>;}
}

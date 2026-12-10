import React from 'react';
import {Frame,GDG} from '../components/Branding';
import {Chain} from '../components/Block';
import {chainOf,digestBlock} from '../lib/blockchain';
const initialState=()=>({blocks:chainOf(['Registo inicial','100 mil Kz','Pagamento OK']),phase:0});
export default class Integrity extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
tamper=()=>{const blocks=[...this.state.blocks];blocks[1]={...blocks[1],data:'900 mil Kz',hash:digestBlock(1,'900 mil Kz',blocks[1].prev)};this.setState({blocks,phase:1});};
render(){const {blocks,phase}=this.state;
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">04 / Integridade</div><h2>E se alterarmos o passado?</h2><div className="diagram"><div className="blockline" id="tamperChain"><Chain blocks={blocks.map((b,i)=>({...b,bad:i>0&&b.prev!==blocks[i-1].hash}))}/></div><div className="row"><button className="action" id="tamper" disabled={phase!==0} onClick={this.tamper}>Adulterar bloco 02</button><button className="action secondary" id="repair" disabled={phase!==1} onClick={()=>this.setState({blocks:chainOf(blocks.map(b=>b.data)),phase:2})}>Recalcular hashes</button><button className="action secondary small" id="restoreChain" onClick={()=>this.setState({blocks:chainOf(['Registo inicial','100 mil Kz','Pagamento OK']),phase:0})}>Repor</button></div><div className={`status ${phase===1?'bad':phase===2?'neutral':''}`} id="tamperStatus" role="status">{['Cadeia consistente · as referências correspondem','Ligação quebrada · bloco 03 guarda o hash antigo','Cadeia consistente novamente · o histórico foi alterado'][phase]}</div></div></div>
</>;}
}

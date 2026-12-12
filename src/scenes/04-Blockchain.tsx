import React from 'react';
import {Frame,GDG} from '../components/Branding';
import {Chain} from '../components/Block';
import {chainOf} from '../lib/blockchain';
const initialState=()=>({n:2});
export default class Blockchain extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
render(){const {n}=this.state; const blocks=chainOf(['Registo inicial','Ana → João','João → Maria','Novo registo']);
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">02 / O que é blockchain?</div><h2>Uma cadeia de blocos.</h2>
<p>Uma blockchain é uma estrutura de registo digital na qual as informações são agrupadas em
blocos, ligados sequencialmente através de referências criptográficas.</p>
  <div className="diagram"><div className="blockline chain-spacing" id="basicChain"><Chain blocks={blocks.slice(0,n)}/></div><div className="row between"><button className="action" id="addBlock" disabled={n===blocks.length} onClick={()=>this.setState({n:n+1})}>+ Acrescentar bloco</button><span className="caption" id="chainCount">{n} blocos no histórico</span></div><div className="caption">Block = bloco · Chain = cadeia · Bitcoin ≠ blockchain</div></div></div>
</>;}
}

import React from 'react';
import {Frame,GDG} from '../components/Branding';
import {sha256} from '../lib/sha256.js';
const initialState=()=>({value:'100 mil kwanzas'});
export default class Hash extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
render(){const base='100 mil kwanzas', ref=sha256(base), h=sha256(this.state.value); let bits=0; for(let i=0;i<64;i++){let v=parseInt(h[i],16)^parseInt(ref[i],16);while(v){bits+=v&1;v>>=1;}}
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">04 / A matemática</div><h2>Uma pequena alteração.</h2><div className="diagram"><div className="hashbox blue"><label className="label" htmlFor="hashInput">ENTRADA · EDITÁVEL</label><input className="field" id="hashInput" value={this.state.value} onChange={e=>this.setState({value:e.target.value})}/></div><div className="row between"><span className="pill">SHA-256 → 256 bits</span><button className="action" id="oneChar" onClick={()=>this.setState({value:this.state.value===base?'100. mil kwanzas':base})}>Alterar um carácter</button><button className="action secondary" id="restoreHash" onClick={()=>this.setState({value:base})}>Repor</button></div><div className="hashbox"><span className="label">HASH · 64 CARACTERES HEXADECIMAIS</span><div className="hashtext" id="hashOutput">{[...h].map((c,i)=><span key={i} className={c!==ref[i]?'changed':undefined}>{c}</span>)}</div></div><div className="row between"><span className="caption" id="diff">{bits} / 256 bits diferentes da entrada original</span><span className="caption">A mesma entrada → o mesmo hash</span></div></div></div>
</>;}
}

import React from 'react';
import {Frame,GDG} from '../components/Branding';
import {chainOf,short} from '../lib/blockchain';
const initialState=()=>({part:0});
export default class Anatomy extends React.Component<{},ReturnType<typeof initialState>> {
state=initialState();
render(){const b=chainOf(['Registo inicial','Ana → João · 100 Kz'])[1]; const info=[['Dados','A informação registada no bloco.'],['Referência criptográfica','Liga este bloco ao seu antecessor.'],['Hash do bloco','Identificador calculado a partir do conteúdo deste bloco.'],['Genesis Block','O primeiro bloco não tem antecessor. Neste modelo, usamos 64 zeros como referência especial.']][this.state.part];
return <>
<Frame variant="content"/>
<GDG/>
<div className="content"><div className="eyebrow">03 / Anatomia</div><h2>O que existe dentro de um bloco?</h2><div className="diagram"><div className="grid2 anatomy-grid"><div className="card blue anatomy-fields"><div className="row between"><b className="anatomy-heading">Bloco #02</b><span className="pill">MODELO</span></div><button className="field selectable-field" id="partData" onClick={()=>this.setState({part:0})}><span className="label">01 · DADOS</span>Ana → João · 100 Kz</button><button className="field selectable-field" id="partPrev" onClick={()=>this.setState({part:1})}><span className="label">02 · HASH ANTERIOR</span><span id="pPrev">{short(b.prev)}</span></button><button className="field selectable-field" id="partHash" onClick={()=>this.setState({part:2})}><span className="label">03 · HASH DO BLOCO</span><span id="pHash">{short(b.hash)}</span></button></div><div className="anatomy-explanation"><div className="card anatomy-info" id="anatomyInfo"><h3>{info[0]}</h3><p className="anatomy-heading">{info[1]}</p></div><button className="action secondary" id="genesis" onClick={()=>this.setState({part:3})}>Ver bloco génesis</button></div></div></div></div>
</>;}
}

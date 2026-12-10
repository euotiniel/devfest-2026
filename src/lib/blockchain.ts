import {sha256} from './sha256.js';
export interface BlockData {i:number;data:string;prev:string;hash:string;bad?:boolean}
export const digestBlock=(i:number,data:string,prev:string)=>sha256(JSON.stringify({i,data,prev}));
export const short=(h:string)=>h.slice(0,8)+'…';
export const pad=(n:number)=>String(n).padStart(2,'0');
export function chainOf(data:string[]):BlockData[]{let prev='0'.repeat(64);return data.map((x,i)=>{const hash=digestBlock(i,x,prev);const b={i,data:x,prev,hash};prev=hash;return b;});}

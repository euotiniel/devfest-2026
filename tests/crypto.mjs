import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {sha256} from '../src/lib/sha256.js';
import {localKeys,localSign,localVerify} from '../src/lib/ecdsa.js';
for(const text of ['', 'abc', '100 mil kwanzas', '100. mil kwanzas', 'Confiança digital']) {
  assert.equal(sha256(text),createHash('sha256').update(text).digest('hex'));
}
const {d,Q}=localKeys();const message='Ana envia 100 Kz';const signature=localSign(message,d);
assert.equal(localVerify(message,signature,Q),true);assert.equal(localVerify('Ana envia 900 Kz',signature,Q),false);
const base='DevFest Luanda | Bloco 07 | nonce=';let nonce=0;while(!sha256(base+nonce).startsWith('000'))nonce++;
assert.equal(nonce+1,5277);
console.log('SHA-256, ECDSA didáctico e mineração: OK. Tentativas:',nonce+1);

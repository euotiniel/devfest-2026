import {sha256} from './sha256.js';
// Local P-256 fallback for environments without SubtleCrypto (educational only).
const EC = { p: 0xffffffff00000001000000000000000000000000ffffffffffffffffffffffffn, n: 0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551n, g: [0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296n, 0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5n] };
const mod = (v, m) => (v % m + m) % m;
function inv(v, m) {
    let a = mod(v, m), b = m, x = 1n, y = 0n;
    while (b) {
        let q = a / b;
        [a, b] = [b, a - q * b];
        [x, y] = [y, x - q * y];
    }
    if (a !== 1n)
        throw Error('inverse');
    return mod(x, m);
}
function pointAdd(a, b) {
    if (!a)
        return b;
    if (!b)
        return a;
    const p = EC.p;
    let [x, y] = a, [u, v] = b;
    if (x === u && mod(y + v, p) === 0n)
        return null;
    const l = x === u ? mod((3n * x * x - 3n) * inv(2n * y, p), p) : mod((v - y) * inv(u - x, p), p);
    const r = mod(l * l - x - u, p);
    return [r, mod(l * (x - r) - y, p)];
}
function pointMul(k, p) {
    let r = null;
    while (k > 0n) {
        if (k & 1n)
            r = pointAdd(r, p);
        p = pointAdd(p, p);
        k >>= 1n;
    }
    return r;
}
export const hex32 = n => n.toString(16).padStart(64, '0');
function randomScalar() {
    if (!globalThis.crypto?.getRandomValues)
        throw Error('RNG indisponível');
    for (;;) {
        const a = crypto.getRandomValues(new Uint8Array(32));
        let n = BigInt('0x' + Array.from(a, b => b.toString(16).padStart(2, '0')).join(''));
        if (n > 0n && n < EC.n)
            return n;
    }
}
export function localKeys() {
    let d = randomScalar();
    return { d, Q: pointMul(d, EC.g) };
}
export function localSign(text, d) {
    const z = BigInt('0x' + sha256(text)), n = EC.n;
    for (;;) {
        const k = randomScalar(), r = mod(pointMul(k, EC.g)[0], n);
        if (!r)
            continue;
        const s = mod(inv(k, n) * (z + r * d), n);
        if (s)
            return hex32(r) + hex32(s);
    }
}
export function localVerify(text, sig, Q) {
    const r = BigInt('0x' + sig.slice(0, 64)), s = BigInt('0x' + sig.slice(64)), n = EC.n;
    if (r <= 0n || r >= n || s <= 0n || s >= n)
        return false;
    const w = inv(s, n), z = BigInt('0x' + sha256(text)), P = pointAdd(pointMul(mod(z * w, n), EC.g), pointMul(mod(r * w, n), Q));
    return !!P && mod(P[0], n) === r;
}


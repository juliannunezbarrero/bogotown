export const medidas = { ancho: 8.5, fondo: 21.1, alto: 12.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MORADO = 0x9582bf, MORADO_OSC = 0x7a69a3, LATERAL = 0x8b7ab2;
  const S = 0.5 / 8.5; // the facade is slightly oblique
  const HOMBRO = 10.5, TOPE = 12.0;

  // ---------- helpers ----------
  // prism with an oblique front (parallel to the lot line) and a flat back at zb
  function obl(x0, x1, y0, y1, d, zb, mat, col, colInt){
    const a = S * x0 + d, b = S * x1 + d, ci = colInt === undefined ? col : colInt;
    cuad([x0,y0,a],[x1,y0,b],[x1,y1,b],[x0,y1,a], mat, col);
    cuad([x0,y0,zb],[x0,y0,a],[x0,y1,a],[x0,y1,zb], mat, ci);
    cuad([x1,y0,b],[x1,y0,zb],[x1,y1,zb],[x1,y1,b], mat, ci);
    cuad([x0,y1,a],[x1,y1,b],[x1,y1,zb],[x0,y1,zb], mat, col);
    if (y0 > 0.01) cuad([x0,y0,zb],[x1,y0,zb],[x1,y0,b],[x0,y0,a], mat, ci);
  }
  function mezcla(c0, c1, t){
    t = Math.max(0, Math.min(1, t));
    let r = 0;
    for (const s of [16, 8, 0]){
      const a = (c0 >> s) & 255, b = (c1 >> s) & 255;
      r += Math.round(a + (b - a) * t) * (1 << s);
    }
    return r;
  }
  // thick polyline with relief; z = s*x + d
  function trazo(pts, w, s, d0, d1, colFn, n){
    for (let i = 0; i < pts.length - 1; i++){
      let [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, e = w * 0.35;
      ax -= ux * e; ay -= uy * e; bx += ux * e; by += uy * e;
      const nx = -uy * w / 2, ny = ux * w / 2;
      for (let k = 0; k < n; k++){
        const t0 = k / n, t1 = (k + 1) / n;
        const x0 = ax + (bx - ax) * t0, y0 = ay + (by - ay) * t0;
        const x1 = ax + (bx - ax) * t1, y1 = ay + (by - ay) * t1;
        const c = colFn((y0 + y1) / 2);
        const p = (x, y, d) => [x, y, s * x + d];
        cuad(p(x0-nx,y0-ny,d0), p(x1-nx,y1-ny,d0), p(x1+nx,y1+ny,d0), p(x0+nx,y0+ny,d0), 'liso', c);
        cuad(p(x0-nx,y0-ny,d0), p(x1-nx,y1-ny,d0), p(x1-nx,y1-ny,d1), p(x0-nx,y0-ny,d1), 'liso', c);
        cuad(p(x0+nx,y0+ny,d0), p(x1+nx,y1+ny,d0), p(x1+nx,y1+ny,d1), p(x0+nx,y0+ny,d1), 'liso', c);
      }
    }
  }
  const G = {
    L: [[[0,1],[0,0],[1,0]]],
    O: [[[0.3,0],[0,0.3],[0,0.7],[0.3,1],[0.7,1],[1,0.7],[1,0.3],[0.7,0],[0.3,0]]],
    C: [[[1,0.78],[0.7,1],[0.3,1],[0,0.7],[0,0.3],[0.3,0],[0.7,0],[1,0.22]]],
    A: [[[0,0],[0.5,1],[1,0]],[[0.22,0.34],[0.78,0.34]]],
    B: [[[0,0],[0,1],[0.75,1],[0.95,0.78],[0.7,0.53],[0,0.53]],[[0.7,0.53],[1,0.28],[0.75,0],[0,0]]],
    Y: [[[0,1],[0.5,0.5],[1,1]],[[0.5,0.5],[0.5,0]]],
    P: [[[0,0],[0,1],[0.8,1],[1,0.75],[0.8,0.45],[0,0.45]]],
    N: [[[0,0],[0,1],[1,0],[1,1]]],
    T: [[[0,1],[1,1]],[[0.5,1],[0.5,0]]],
    E: [[[1,1],[0,1],[0,0],[1,0]],[[0,0.5],[0.8,0.5]]],
    Z: [[[0,1],[1,1],[0,0],[1,0]]]
  };
  function letras(txt, x0, x1, y0, y1, w, s, d0, d1, cArriba, cAbajo, n, caida){
    let u = 0;
    for (const ch of txt) u += ch === ' ' ? 0.5 : 1;
    const paso = (x1 - x0) / u;
    let x = x0;
    for (const ch of txt){
      if (ch === ' '){ x += paso * 0.5; continue; }
      const gx = x + w * 0.6, gw = paso - w * 1.45;
      const dy = -caida * (x - x0) / (x1 - x0);
      const gy = y0 + w / 2 + dy, gh = y1 - y0 - w;
      for (const linea of G[ch])
        trazo(linea.map(q => [gx + q[0] * gw, gy + q[1] * gh]), w, s, d0, d1,
          y => mezcla(cAbajo, cArriba, (y - gy) / gh), n);
      x += paso;
    }
  }
  function disco(cx, cy, rx, ry, z0, z1, n, col){
    const p = (i, z) => [cx + rx * Math.cos(2 * Math.PI * i / n), cy + ry * Math.sin(2 * Math.PI * i / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx,cy,z0], p(i,z0), p(i+1,z0), p(i+2,z0), 'liso', col);
    for (let i = 0; i < n; i += 2) cuad([cx,cy,z1], p(i,z1), p(i+1,z1), p(i+2,z1), 'liso', col);
    for (let i = 0; i < n; i++) cuad(p(i,z0), p(i+1,z0), p(i+1,z1), p(i,z1), 'liso', col);
  }

  // ---------- massing ----------
  caja(0.25, 8.45, 0, 10.2, 1.3, 18.65, 'liso', LATERAL);
  const zBack = x => 18.7 + (x - 0.2) * 2.3 / 8.3;
  cuad([0.02,0,1.2],[0.2,0,18.7],[0.2,HOMBRO,18.7],[0.02,HOMBRO,1.2], 'liso', LATERAL);
  cuad([8.5,0,1.2],[8.5,0,21.0],[8.5,HOMBRO,21.0],[8.5,HOMBRO,1.2], 'liso', LATERAL);
  cuad([0.2,0,18.7],[8.5,0,21.0],[8.5,HOMBRO,21.0],[0.2,HOMBRO,18.7], 'liso', LATERAL);
  cuad([0.02,10.25,1.2],[8.5,10.25,1.2],[8.5,10.25,21.0],[0.2,10.25,18.7], 'concreto', 0x8d8b88);
  // side parapet copings
  caja(0.2, 0.38, 10.2, HOMBRO, 1.3, 18.7, 'liso', LATERAL);
  caja(8.32, 8.5, 10.2, HOMBRO, 1.3, 20.9, 'liso', LATERAL);

  // purple portal: two piers and a deep header
  const PX0 = 1.15, PX1 = 7.6, PY = 8.4;
  obl(0.02, PX0, 0, HOMBRO, 0, 1.3, 'liso', MORADO, MORADO_OSC);
  obl(PX1, 8.5, 0, HOMBRO, 0, 1.3, 'liso', MORADO, MORADO_OSC);
  obl(PX0, PX1, PY, HOMBRO, 0, 1.3, 'liso', MORADO, MORADO_OSC);
  // set-back upper parapet and dark ledge line
  obl(0.02, 8.15, HOMBRO - 0.02, TOPE, 0.3, 1.0, 'liso', 0x8e7cba);
  obl(0.02, 8.5, HOMBRO - 0.03, HOMBRO + 0.03, -0.03, 1.0, 'liso', 0x4a405c);

  // ---------- recessed shopfront ----------
  const ZV = 1.2;
  pano('frente', PX0, PX1, 0, 5.15, ZV + 0.05, 'liso', MORADO_OSC);
  caja(PX0, PX1, 0, 0.12, 0.5, 1.3, 'concreto', 0xa7a39c);
  ventana('frente', PX0, PX1, 5.1, PY, ZV, {vidrio: 0x34504f, marco: 0x2a2b30, nx: 4, ny: 2, grosor: 0.07});
  ventana('frente', 2.2, 6.2, 0.12, 4.95, ZV, {vidrio: 0x2b3833, marco: 0xdb97a6, nx: 4, ny: 1, grosor: 0.12, saliente: 0.08});
  caja(2.4, 6.0, 4.9, 5.04, 1.06, 1.25, 'liso', 0xdb97a6);
  caja(2.2, 6.2, 2.75, 2.83, 1.12, 1.25, 'liso', 0xdb97a6);
  for (const x of [4.02, 4.33]) caja(x, x + 0.05, 1.0, 1.7, 1.06, 1.22, 'metal', 0xc9c9c9);
  // text inside the arch
  caja(3.2, 5.2, 5.04, 5.73, 1.1, 1.25, 'liso', 0x263231);
  aviso('frente', 3.22, 5.18, 5.38, 5.71, 1.09, 'Happy Pride', {fondo: 0x263231, tinta: 0xf2f2f2});
  aviso('frente', 3.7, 4.7, 5.07, 5.36, 1.09, '2024', {fondo: 0x263231, tinta: 0xf2f2f2});

  // ---------- rainbow arch ----------
  const CX = 4.2, CY = 4.0, RE = 2.95, RI = 2.0, ZA = 1.0;
  const iris = [0xd93a35, 0xe98032, 0xf0d048, 0x4b9d55, 0x3568b5, 0x6d479b];
  const an = (RE - RI) / 6, N = 24;
  const pol = (r, i, z) => [CX - r * Math.cos(Math.PI * i / N), CY + r * Math.sin(Math.PI * i / N), z];
  for (let b = 0; b < 6; b++){
    const r1 = RE - b * an, r0 = r1 - an;
    caja(CX - r1, CX - r0, 0.1, CY, ZA, 1.26, 'liso', iris[b]);
    caja(CX + r0, CX + r1, 0.1, CY, ZA, 1.26, 'liso', iris[b]);
    for (let i = 0; i < N; i++)
      cuad(pol(r1,i,ZA), pol(r0,i,ZA), pol(r0,i+1,ZA), pol(r1,i+1,ZA), 'liso', iris[b]);
  }
  for (let i = 0; i < N; i++){
    cuad(pol(RE,i,ZA), pol(RE,i+1,ZA), pol(RE,i+1,1.26), pol(RE,i,1.26), 'liso', iris[0]);
    cuad(pol(RI,i,ZA), pol(RI,i+1,ZA), pol(RI,i+1,1.26), pol(RI,i,1.26), 'liso', iris[5]);
  }

  // ---------- LOCA BY PONTO ----------
  letras('LOCA', 2.4, 6.5, 7.75, 9.1, 0.31, S, -0.2, 0, 0xd14b80, 0xf0a9b4, 3, 0.1);
  letras('BY PONTO', 3.7, 6.5, 7.14, 7.66, 0.11, S, -0.17, -0.04, 0xf6dfa0, 0xeec27c, 1, 0);
  for (const x of [4.0, 5.05, 6.15]) obl(x, x + 0.06, 7.2, 8.6, -0.05, S * x + 0.06, 'metal', 0x3a3540);
  obl(3.8, 6.4, 7.37, 7.43, -0.05, 0.42, 'metal', 0x3a3540);

  // ---------- BELLEZA speech bubble ----------
  disco(1.52, 11.85, 1.36, 0.88, -0.06, 0.06, 28, 0x26242a);
  disco(1.52, 11.85, 1.29, 0.81, -0.09, 0.0, 28, 0xc4c5cb);
  cuad([0.55,11.35,-0.06],[1.1,11.15,-0.06],[0.75,10.75,-0.06],[0.4,10.5,-0.06], 'liso', 0x26242a);
  cuad([0.66,11.35,-0.09],[1.02,11.2,-0.09],[0.72,10.86,-0.09],[0.56,10.72,-0.09], 'liso', 0xc4c5cb);
  caja(0.7, 0.8, 11.1, 11.9, 0, 0.5, 'metal', 0x3a3540);
  caja(2.2, 2.3, 11.2, 11.9, 0, 0.6, 'metal', 0x3a3540);
  letras('BELLEZA', 0.06, 3.12, 11.74, 12.42, 0.14, 0, -0.2, -0.06, 0xc64a86, 0xdf86ae, 2, 0.12);
  aviso('frente', 0.62, 2.45, 11.36, 11.6, -0.11, 'AL ALCANCE DE TODOS', {fondo: 0xc4c5cb, tinta: 0x4a3a52});

  // ---------- woman leaning on the ledge ----------
  const PIEL = 0xe8c793, PELO = 0x2c2527;
  caja(4.2, 4.7, 10.5, 11.7, 0.27, 0.7, 'liso', PELO);
  disco(4.5, 11.7, 0.66, 0.62, 0.2, 0.32, 18, PELO);
  for (const [x, y, r] of [[3.95,11.45,0.36],[3.85,11.15,0.3],[5.05,11.5,0.38],[5.2,11.17,0.33],[4.95,11.95,0.33],[4.05,11.9,0.32]])
    disco(x, y, r, r, 0.21, 0.32, 10, PELO);
  disco(4.45, 10.95, 0.78, 0.24, 0.17, 0.3, 14, PIEL);
  caja(4.28, 4.58, 10.95, 11.35, 0.16, 0.3, 'liso', PIEL);
  disco(4.4, 11.6, 0.31, 0.43, 0.14, 0.25, 16, PIEL);
  for (const x of [4.2, 4.47]){
    pano('frente', x, x + 0.15, 11.64, 11.69, 0.13, 'liso', 0x33262a);
    pano('frente', x - 0.01, x + 0.16, 11.76, 11.79, 0.13, 'liso', 0x33262a);
  }
  pano('frente', 4.38, 4.43, 11.48, 11.6, 0.13, 'liso', 0xcfa674);
  pano('frente', 4.31, 4.51, 11.33, 11.4, 0.13, 'liso', 0xc0404f);
  const piel = () => PIEL;
  trazo([[2.5,10.78],[3.2,10.7],[4.0,10.9]], 0.24, S, -0.08, 0.1, piel, 1);
  trazo([[4.9,10.9],[5.8,10.7],[6.75,10.62]], 0.24, S, -0.08, 0.1, piel, 1);
  trazo([[3.1,10.66],[4.15,10.6]], 0.17, S, -0.1, 0.05, piel, 1);
  trazo([[5.9,10.64],[4.85,10.6]], 0.17, S, -0.1, 0.05, piel, 1);
  for (let i = 0; i < 4; i++){
    trazo([[4.0 + i * 0.08, 10.6],[4.05 + i * 0.1, 10.34 + i * 0.03]], 0.055, S, -0.1, 0, piel, 1);
    trazo([[5.0 - i * 0.08, 10.6],[4.95 - i * 0.1, 10.34 + i * 0.03]], 0.055, S, -0.1, 0, piel, 1);
  }

  // ---------- tall lime planter against the left pier ----------
  caja(0.05, 0.95, 0, 2.9, -0.5, 0.08, 'liso', 0xa5cf52);
  caja(0.12, 0.88, 2.9, 3.05, -0.43, 0.06, 'liso', 0x54723a);
  for (let i = 0; i < 5; i++){
    const x = 0.14 + i * 0.15;
    caja(x, x + 0.1, 3.0, 3.2 + 0.09 * ((i * 2) % 3), -0.35 + 0.06 * (i % 3), -0.1, 'liso', i % 2 ? 0x6b8a45 : 0x4d6b36);
  }

  // ---------- back facade (inferred) ----------
  const B = (x, y, o) => [x, y, zBack(x) + o];
  function vanoFondo(x0, x1, y0, y1, mat, col){
    cuad(B(x0-0.08,y0-0.08,0.02), B(x1+0.08,y0-0.08,0.02), B(x1+0.08,y1+0.08,0.02), B(x0-0.08,y1+0.08,0.02), 'liso', 0x2f2f34);
    const m = (x0 + x1) / 2;
    cuad(B(x0,y0,0.04), B(m-0.03,y0,0.04), B(m-0.03,y1,0.04), B(x0,y1,0.04), mat, col);
    cuad(B(m+0.03,y0,0.04), B(x1,y0,0.04), B(x1,y1,0.04), B(m+0.03,y1,0.04), mat, col);
  }
  for (let i = 0; i < 3; i++){
    const x = 1.1 + i * 2.4;
    vanoFondo(x, x + 1.6, 6.3, 8.0, 'vidrio', 0x3d5356);
    if (i !== 1) vanoFondo(x, x + 1.6, 1.3, 2.9, 'vidrio', 0x3d5356);
  }
  vanoFondo(3.6, 5.0, 0.1, 2.5, 'metal', 0x6b6b70);

  // ---------- roof (inferred) ----------
  caja(2.6, 5.9, 10.2, 10.5, 6.5, 10.5, 'concreto', 0x9a9894);
  for (let i = 0; i < 4; i++)
    techo(2.7 + i * 0.8, 3.4 + i * 0.8, 6.6, 10.4, 10.52, 'vidrio', 0x6d8890);
  caja(1.2, 2.2, 10.2, 11.0, 14.0, 14.8, 'metal', 0xb9bab8);
  caja(2.6, 3.6, 10.2, 11.0, 14.0, 14.8, 'metal', 0xb9bab8);
}

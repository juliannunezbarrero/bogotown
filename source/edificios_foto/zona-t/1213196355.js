export const medidas = { ancho: 9.9, fondo: 22.5, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c32, ORO = 0x9a8148, ORO2 = 0x7d6838, GRIS = 0x8d8a84;
  const VID = 0xaebccb, VOSC = 0x171922, BLANCO = 0xd8d5cc;
  const verdes = [0x4f7a35, 0x6f9a3e, 0x3c6130, 0x86a850];
  const ZF = 5; // upper facade and entrance plane

  // ---------- Main volumes ----------
  caja(0.1, 9.9, 0, 6.0, ZF, 5.3, 'ladrillo', NEGRO);
  caja(0.1, 9.9, 0, 5.75, 5.3, 20.3, 'concreto', GRIS);
  caja(0.1, 4.75, 0, 5.75, 20.3, 22.4, 'concreto', GRIS);
  techo(0.3, 9.7, 5.3, 20.1, 5.77, 'concreto', 0x77736c);
  techo(0.3, 4.55, 20.1, 22.2, 5.77, 'concreto', 0x77736c);
  // side and rear parapets
  caja(0.1, 0.3, 5.75, 6.0, 5.3, 22.4, 'concreto', GRIS);
  caja(9.7, 9.9, 5.75, 6.0, 5.3, 20.3, 'concreto', GRIS);
  caja(4.75, 9.7, 5.75, 6.0, 20.1, 20.3, 'concreto', GRIS);
  caja(4.55, 4.75, 5.75, 6.0, 20.3, 22.4, 'concreto', GRIS);
  caja(0.3, 4.55, 5.75, 6.0, 22.2, 22.4, 'concreto', GRIS);

  // brick volume on the roof terrace
  caja(1.6, 5.6, 5.75, 8.25, 11, 16, 'ladrillo', 0x9b7455);
  caja(1.5, 5.7, 8.25, 8.4, 10.9, 16.1, 'concreto', 0x8a8378);
  ventana('frente', 3.9, 5.1, 6.7, 7.8, 11, {vidrio: VID, marco: ORO, nx: 3, ny: 2});
  pano('frente', 2.1, 3.0, 5.77, 7.8, 10.97, 'metal', 0x55504a);

  // ---------- Cornice and terrace railing ----------
  caja(0.1, 9.9, 5.88, 6.03, 4.88, 5.32, 'liso', 0x1d1e22);
  baranda('frente', 0.15, 9.85, 6.03, 5.05, {alto: 0.9, color: ORO, cada: 0.16});
  for (let i = 0; i < 7; i++) {
    const x = 0.12 + i * 1.56;
    caja(x, x + 0.05, 6.03, 6.95, 5.02, 5.08, 'metal', ORO);
    caja(x + 0.25, x + 0.3, 6.03, 6.95, 5.02, 5.08, 'metal', ORO);
    // white wrought scrollwork between the paired posts
    for (let k = 0; k < 4; k++) {
      const y = 6.08 + k * 0.21, a = x + 0.05, b = x + 0.25;
      const s = k % 2 ? 1 : 0;
      const ya = y + (s ? 0.17 : 0), yb = y + (s ? 0 : 0.17);
      cuad([a, ya, 5.05], [b, yb, 5.05], [b, yb + 0.045, 5.05], [a, ya + 0.045, 5.05], 'metal', BLANCO);
      caja(x + 0.11, x + 0.19, y + 0.05, y + 0.14, 5.03, 5.07, 'metal', BLANCO);
    }
  }

  // ---------- Upper windows: three casements, 2 x 4 panes each ----------
  for (const [a, b] of [[3.1, 5.9], [6.7, 9.5]]) {
    caja(a - 0.1, b + 0.1, 3.9, 4.0, 4.88, ZF, 'liso', ORO);
    caja(a - 0.1, b + 0.1, 5.4, 5.5, 4.9, ZF, 'liso', ORO);
    caja(a - 0.1, a, 4.0, 5.4, 4.9, ZF, 'liso', ORO);
    caja(b, b + 0.1, 4.0, 5.4, 4.9, ZF, 'liso', ORO);
    rejilla(a, b, 4.0, 5.4, 3, 1, (x0, x1, y0, y1) => {
      ventana('frente', x0, x1, y0, y1, ZF, {vidrio: VID, marco: ORO, grosor: 0.06, nx: 2, ny: 4});
    }, {margenX: 0, margenY: 0});
    // planter with hanging foliage
    caja(a, b + 0.15, 3.72, 3.9, 4.7, ZF, 'liso', 0x3a3527);
    for (let i = 0; i < 14; i++) {
      const w = (b + 0.1 - a) / 14, x = a + i * w;
      const h = 0.12 + ((i * 7) % 5) * 0.09, t = 0.05 + ((i * 3) % 4) * 0.05;
      caja(x, x + w * 0.95, 3.85 - h, 3.92 + t, 4.62 - (i % 3) * 0.04, 4.8, 'liso', verdes[i % 4]);
    }
  }
  // plants hanging from the cornice
  [0.2, 0.9, 2.3, 5.2, 6.1, 7.2, 9.2].forEach((x, i) => {
    caja(x, x + 0.4, 5.8, 6.12, 4.74, 4.92, 'liso', verdes[i % 4]);
    caja(x + 0.1, x + 0.3, 5.55 - (i % 3) * 0.08, 5.85, 4.78, 4.92, 'liso', verdes[(i + 1) % 4]);
  });

  // ---------- Raised, slanted lettering "GET DOWN!" ----------
  const L = {
    G: [[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.5],[1,.5,.5,.5]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    T: [[0,1,1,1],[.5,1,.5,0]],
    D: [[0,0,0,1],[0,1,.7,1],[.7,1,1,.75],[1,.75,1,.25],[1,.25,.7,0],[.7,0,0,0]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    W: [[0,1,.2,0],[.2,0,.5,.7],[.5,.7,.8,0],[.8,0,1,1]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    '!': [[.4,1,.4,.35],[.4,.12,.4,0]]
  };
  const letrero = (txt, X, Y, w, h, paso) => {
    const zf = 4.86, g = 0.05;
    for (let n = 0; n < txt.length; n++) {
      for (const s of L[txt[n]]) {
        const P = (u, v) => {
          const xx = n * paso + u * w;
          return [X + xx + v * h * 0.25, Y + v * h + xx * 0.17];
        };
        const A = P(s[0], s[1]), B = P(s[2], s[3]);
        const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.sqrt(dx * dx + dy * dy);
        const ux = dx / d * g, uy = dy / d * g;
        const q = [
          [A[0] - ux - uy, A[1] - uy + ux], [B[0] + ux - uy, B[1] + uy + ux],
          [B[0] + ux + uy, B[1] + uy - ux], [A[0] - ux + uy, A[1] - uy - ux]
        ];
        cuad([q[0][0], q[0][1], zf], [q[1][0], q[1][1], zf], [q[2][0], q[2][1], zf], [q[3][0], q[3][1], zf], 'liso', 0x5b5968);
        for (let k = 0; k < 4; k++) {
          const a = q[k], b = q[(k + 1) % 4];
          cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], ZF], [a[0], a[1], ZF], 'liso', 0x393844);
        }
      }
    }
  };
  letrero('GET', 0.75, 4.75, 0.36, 0.42, 0.5);
  letrero('DOWN!', 0.45, 4.12, 0.32, 0.44, 0.45);

  // ---------- Recessed entrance on the left ----------
  caja(0.66, 0.76, 0, 2.5, 4.88, ZF, 'liso', 0x17171a);
  caja(2.4, 2.5, 0, 2.5, 4.88, ZF, 'liso', 0x17171a);
  caja(0.66, 2.5, 2.4, 2.5, 4.88, ZF, 'liso', 0x17171a);
  for (let i = 0; i < 2; i++) {
    const a = 0.76 + i * 0.82, b = a + 0.82, m = (a + b) / 2;
    caja(a + 0.01, b - 0.01, 0.02, 2.4, 4.94, ZF, 'liso', 0x46544b);
    caja(a + 0.12, b - 0.12, 1.12, 2.28, 4.91, 4.95, 'liso', 0x6b3d2a);
    caja(a + 0.12, b - 0.12, 0.62, 0.98, 4.91, 4.95, 'liso', 0x5a3024);
    caja(a + 0.12, b - 0.12, 0.14, 0.52, 4.91, 4.95, 'liso', 0x5a3024);
    // carved rosette and lower relief
    for (let k = 0; k < 8; k++) {
      const t0 = k * Math.PI / 4, t1 = t0 + Math.PI / 4, r = 0.2;
      cuad([m, 1.97, 4.89], [m + r * Math.cos(t0), 1.97 + r * Math.sin(t0), 4.905],
           [m + r * Math.cos((t0 + t1) / 2), 1.97 + r * Math.sin((t0 + t1) / 2), 4.905],
           [m + r * Math.cos(t1), 1.97 + r * Math.sin(t1), 4.905], 'liso', k % 2 ? 0x8f5e3c : 0x7a4a31);
    }
    caja(m - 0.06, m + 0.06, 1.2, 1.68, 4.88, 4.92, 'liso', 0x8f5e3c);
    caja(m - 0.18, m + 0.18, 1.36, 1.46, 4.88, 4.92, 'liso', 0x4f6a5c);
  }
  caja(1.55, 1.61, 0.95, 1.2, 4.87, 4.95, 'metal', 0x2a2522);
  // address plate, house rules and lamp
  caja(0.16, 0.58, 2.2, 2.42, 4.97, ZF, 'liso', 0xe6e6e0);
  aviso('frente', 0.17, 0.57, 2.21, 2.41, 4.965, '79-46', {fondo: 0xe6e6e0, tinta: 0x20242a});
  caja(0.16, 0.58, 1.35, 2.1, 4.96, ZF, 'liso', 0x25294a);
  for (let i = 0; i < 5; i++) pano('frente', 0.21, 0.53, 1.48 + i * 0.11, 1.51 + i * 0.11, 4.955, 'liso', 0xb9bccb);
  caja(0.28, 0.48, 2.5, 2.62, 4.84, ZF, 'liso', 0xe9e5d6);
  caja(0.2, 0.32, 5.1, 5.45, 4.82, ZF, 'metal', 0x141416);
  // translucent canopy with gold frame
  caja(0.1, 2.6, 3.0, 3.06, 3.5, ZF, 'liso', 0xd9d2bd);
  caja(0.1, 2.6, 2.94, 3.12, 3.42, 3.5, 'metal', ORO);
  caja(0.1, 0.16, 2.94, 3.12, 3.5, ZF, 'metal', ORO);
  for (let i = 1; i < 4; i++) caja(0.1 + i * 0.62, 0.14 + i * 0.62, 2.94, 3.0, 3.5, ZF, 'metal', ORO);

  // ---------- Projecting glazed ground floor ----------
  caja(2.6, 9.9, 0, 3.1, 0.1, ZF, 'liso', ORO2);
  caja(2.52, 9.9, 3.1, 3.2, 0.02, ZF, 'metal', ORO);
  techo(2.6, 9.8, 0.1, 4.95, 3.215, 'concreto', 0x6d675b);
  // front: three bays between gold posts
  const W = 7.3 / 3;
  for (let i = 0; i < 4; i++) {
    const x = Math.min(2.6 + i * W, 9.72);
    caja(x, x + 0.18, 0, 3.1, 0.01, 0.1, 'liso', ORO);
  }
  caja(2.6, 9.9, 2.72, 2.8, 0.03, 0.1, 'liso', ORO);
  for (let i = 0; i < 3; i++) {
    const a = 2.6 + i * W + 0.18, b = i === 2 ? 9.72 : 2.6 + (i + 1) * W;
    ventana('frente', a, b, 0.65, 2.72, 0.1, {vidrio: VOSC, marco: ORO, grosor: 0.08, nx: 3, ny: 4});
    caja(a + 0.1, b - 0.1, 0.12, 0.54, 0.07, 0.1, 'liso', ORO);
  }
  // left flank, facing the entrance: fine grid of small panes
  caja(2.53, 2.6, 0, 3.1, 0.1, 0.25, 'liso', ORO);
  caja(2.53, 2.6, 0, 3.1, 2.5, 2.62, 'liso', ORO);
  caja(2.53, 2.6, 0, 3.1, 4.82, 4.88, 'liso', ORO);
  for (const [a, b] of [[0.25, 2.5], [2.62, 4.82]]) {
    ventana('izq', a, b, 0.6, 2.72, 2.6, {vidrio: VOSC, marco: ORO, grosor: 0.07, nx: 5, ny: 6});
    rejilla(a, b, 0.1, 0.55, 2, 1, (z0, z1, y0, y1) => {
      caja(2.57, 2.6, y0, y1, z0 + 0.06, z1 - 0.06, 'liso', ORO);
    }, {margenX: 0, margenY: 0});
  }
  // greenery along the edge of the lower roof
  for (let i = 0; i < 12; i++) {
    const x = 2.8 + i * 0.58;
    caja(x, x + 0.45, 3.2, 3.32 + (i % 3) * 0.07, 0.2, 0.55 + (i % 2) * 0.15, 'liso', verdes[(i * 3) % 4]);
  }

  // ---------- Rear (inferred) ----------
  for (const y of [0.95, 3.85]) {
    ventana('fondo', 0.8, 2.2, y, y + 1.3, 22.4, {vidrio: VID, marco: 0x5a554c, nx: 2, ny: 1});
    ventana('fondo', 2.8, 4.2, y, y + 1.3, 22.4, {vidrio: VID, marco: 0x5a554c, nx: 2, ny: 1});
    ventana('fondo', 7.6, 9.2, y, y + 1.3, 20.3, {vidrio: VID, marco: 0x5a554c, nx: 2, ny: 1});
  }
  ventana('fondo', 5.4, 6.8, 3.85, 5.15, 20.3, {vidrio: VID, marco: 0x5a554c, nx: 2, ny: 1});
  caja(5.6, 6.5, 0, 2.15, 20.3, 20.34, 'metal', 0x4c4a46);
}

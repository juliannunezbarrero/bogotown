export const medidas = { ancho: 21.6, fondo: 11.1, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa65a3e, YEL = 0xf0ac1c, WHITE = 0xe6e5e0, CONC = 0xa9a49a, INK = 0x1c1c1e;
  const GLASS = 0x36444a, STEEL = 0xd4d6d6, GREY = 0x6d7176, BLUE = 0x2456b0, ROOF = 0xa39389;

  // Prism parallel to the oblique workshop front (z = 0.15x + d)
  const obl = (x0, x1, y0, y1, d0, d1, m, c) => {
    const P = (x, y, d) => [x, y, 0.15 * x + d];
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y1,d0), P(x0,y1,d0), m, c);
    cuad(P(x0,y0,d1), P(x1,y0,d1), P(x1,y1,d1), P(x0,y1,d1), m, c);
    cuad(P(x0,y1,d0), P(x1,y1,d0), P(x1,y1,d1), P(x0,y1,d1), m, c);
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y0,d1), P(x0,y0,d1), m, c);
    cuad(P(x0,y0,d0), P(x0,y0,d1), P(x0,y1,d1), P(x0,y1,d0), m, c);
    cuad(P(x1,y0,d0), P(x1,y0,d1), P(x1,y1,d1), P(x1,y1,d0), m, c);
  };

  // Flat stroke on a mapped plane
  const stroke = (M, a, b, w, c) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad(M(a[0]+nx, a[1]+ny), M(b[0]+nx, b[1]+ny), M(b[0]-nx, b[1]-ny), M(a[0]-nx, a[1]-ny), 'liso', c);
  };
  // Blue swoosh and red dot of the logo
  const swoosh = (M, cx, cy, rx, ry) => {
    let prev = null;
    for (let i = 0; i <= 12; i++) {
      const t = (70 + i * 16) * Math.PI / 180;
      const q = [cx + rx * Math.cos(t), cy + ry * Math.sin(t) + 0.12 * Math.cos(t)];
      if (prev) stroke(M, prev, q, 0.055, BLUE);
      prev = q;
    }
    stroke(M, [cx + rx * 0.62, cy + ry + 0.02], [cx + rx * 0.62 + 0.14, cy + ry + 0.02], 0.13, 0xd22a22);
  };

  // ---------- WORKSHOP (left, open bay, oblique front) ----------
  caja(0, 0.25, 0, 5.0, 0.06, 10.95, 'liso', WHITE);
  caja(0.25, 10, 0, 5.0, 9, 10.9, 'liso', WHITE);
  caja(0, 10, 0, 6.0, 10.7, 10.95, 'liso', 0xd9d7d0);
  cuad([0.25,0.04,0.08], [10,0.04,1.54], [10,0.04,9], [0.25,0.04,9], 'concreto', 0x8d8e8c);

  // Low gabled metal roof
  cuad([0,5.0,0.3], [5,5.6,1.05], [5,5.6,10.8], [0,5.0,10.8], 'metal', 0xb4b5b3);
  cuad([5,5.6,1.05], [10,5.0,1.8], [10,5.0,10.8], [5,5.6,10.8], 'metal', 0xb4b5b3);
  cuad([0,5.0,0.3], [5,5.6,1.05], [10,5.0,1.8], [5,4.9,1.05], 'liso', 0xc9c9c5);

  // Interior visible through the open bay
  pano('frente', 0.25, 10, 0.04, 1.0, 8.98, 'liso', GREY);
  pano('frente', 0.25, 10, 1.0, 1.4, 8.98, 'liso', YEL);
  pano('der', 0.2, 9, 0.04, 1.0, 0.27, 'liso', GREY);
  pano('der', 0.2, 9, 1.0, 1.4, 0.27, 'liso', YEL);
  pano('izq', 3.2, 9, 0.04, 5.0, 9.98, 'liso', WHITE);
  pano('izq', 3.2, 9, 0.04, 1.0, 9.96, 'liso', GREY);
  pano('izq', 3.2, 9, 1.0, 1.4, 9.96, 'liso', YEL);
  ventana('frente', 6.8, 8.6, 0.05, 2.6, 8.96, {vidrio: GLASS, marco: 0x55585a, nx: 2, ny: 2});
  pano('frente', 4.3, 5.2, 0.05, 2.2, 8.95, 'liso', 0x2b2d2f);
  caja(6.2, 6.4, 0, 5.4, 4.2, 4.4, 'metal', WHITE);
  caja(6.17, 6.43, 0, 1.4, 4.17, 4.43, 'liso', YEL);
  caja(0.25, 10, 4.65, 4.85, 5.5, 5.65, 'metal', 0xc4c6c6);
  for (const x of [1.6, 3.6]) {
    caja(x, x + 0.25, 0, 1.6, 5.2, 5.5, 'metal', 0xb5231f);
    caja(x, x + 0.25, 0, 1.6, 7.0, 7.3, 'metal', 0xb5231f);
    caja(x, x + 0.3, 1.5, 1.65, 4.6, 7.9, 'metal', 0xb5231f);
  }
  caja(0.25, 1.1, 0, 1.1, 8.3, 8.98, 'metal', 0xb5231f);

  // Yellow fascia, returned towards the brick block
  obl(0, 10, 3.9, 5.1, 0.06, 0.32, 'liso', YEL);
  caja(9.8, 10, 3.9, 5.1, 1.78, 3.2, 'liso', YEL);
  obl(0.12, 1.15, 4.42, 4.48, 0.04, 0.06, 'liso', INK);
  obl(7.25, 9.85, 4.42, 4.48, 0.04, 0.06, 'liso', INK);
  obl(0, 0.2, 0, 3.9, 0.08, 0.3, 'liso', 0x8a8d90);
  obl(9.84, 10, 0, 3.9, 0.08, 0.28, 'metal', STEEL);

  // ENERGITECA lettering following the oblique fascia
  const W = x => [x, 0.15 * x + 0.03];
  const MW = (u, v) => { const x = 1.4 + u + 0.2 * v, q = W(x); return [q[0], 4.18 + v, q[1]]; };
  const G = {
    E: [[0,0,0,1],[0,1,1,1],[0,0.5,0.85,0.5],[0,0,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    R: [[0,0,0,1],[0,1,0.9,1],[0.95,1,0.95,0.5],[0,0.5,0.95,0.5],[0.45,0.5,1,0]],
    G: [[0,0,0,1],[0,1,1,1],[0,0,1,0],[1,0,1,0.5],[0.5,0.5,1,0.5]],
    I: [[0.5,0,0.5,1]],
    T: [[0,1,1,1],[0.5,0,0.5,1]],
    C: [[0,0,0,1],[0,1,1,1],[0,0,1,0]],
    A: [[0,0,0.5,1],[0.5,1,1,0],[0.2,0.35,0.8,0.35]]
  };
  const word = 'ENERGITECA';
  let cur = 0.06;
  for (let i = 0; i < word.length; i++) {
    const lw = word[i] === 'I' ? 0.14 : 0.38;
    for (const s of G[word[i]]) stroke(MW, [cur + s[0]*lw, s[1]*0.58], [cur + s[2]*lw, s[3]*0.58], 0.115, INK);
    cur += lw + 0.2;
  }
  swoosh((u, v) => { const x = 1.4 + u; return [x, 4.18 + v, 0.15 * x + 0.02]; }, 2.1, 0.26, 1.05, 0.42);

  // Folded white grille gate, plus the side return
  for (let i = 0; i <= 13; i++) {
    const x = 7.9 + i * 0.145;
    obl(x, x + 0.035, 0, 3.9, 0.14, 0.18, 'metal', STEEL);
  }
  for (const y of [0.15, 1.3, 2.5, 3.65]) obl(7.9, 9.85, y, y + 0.06, 0.13, 0.19, 'metal', STEEL);
  for (let i = 0; i <= 9; i++) {
    const z = 1.8 + i * 0.15;
    caja(9.92, 9.96, 0, 3.9, z, z + 0.035, 'metal', STEEL);
  }
  for (const y of [0.15, 1.3, 2.5, 3.65]) caja(9.91, 9.97, y, y + 0.06, 1.7, 3.2, 'metal', STEEL);

  // ---------- BRICK CORNER BLOCK ----------
  caja(10, 21.0, 0, 2.75, 3.6, 10.95, 'liso', WHITE);
  caja(10, 21.3, 2.75, 6.0, 3.2, 10.95, 'ladrillo', BRICK);
  pano('fondo', 10, 21.0, 0, 2.75, 10.97, 'ladrillo', BRICK);

  // Sloping gable parapets and corrugated roof (ridge at x = 14)
  const prof = [[10, 6.2], [14, 7.3], [21.3, 6.12]];
  for (let k = 0; k < 2; k++) {
    const [xa, ya] = prof[k], [xb, yb] = prof[k + 1];
    for (const [z0, z1] of [[3.2, 3.45], [10.7, 10.95]]) {
      cuad([xa,6,z0], [xb,6,z0], [xb,yb,z0], [xa,ya,z0], 'ladrillo', BRICK);
      cuad([xa,6,z1], [xb,6,z1], [xb,yb,z1], [xa,ya,z1], 'ladrillo', BRICK);
      const a = z0 - 0.03, b = z1 + 0.03;
      cuad([xa,ya+0.06,a], [xb,yb+0.06,a], [xb,yb+0.06,b], [xa,ya+0.06,b], 'concreto', CONC);
      cuad([xa,ya-0.05,a], [xb,yb-0.05,a], [xb,yb+0.06,a], [xa,ya+0.06,a], 'concreto', CONC);
      cuad([xa,ya-0.05,b], [xb,yb-0.05,b], [xb,yb+0.06,b], [xa,ya+0.06,b], 'concreto', CONC);
    }
    cuad([xa,ya-0.12,3.4], [xb,yb-0.12,3.4], [xb,yb-0.12,10.75], [xa,ya-0.12,10.75], 'metal', ROOF);
    const n = k === 0 ? 5 : 9;
    for (let i = 1; i < n; i++) { // sheet joints
      const t = i / n, x = xa + (xb - xa) * t, y = ya + (yb - ya) * t - 0.1, s = (yb - ya) / (xb - xa) * 0.05;
      cuad([x,y,3.45], [x+0.05,y+s,3.45], [x+0.05,y+s,10.7], [x,y,10.7], 'metal', 0x84766e);
    }
  }
  cuad([10,6,3.2], [10,6,10.95], [10,6.2,10.95], [10,6.2,3.2], 'ladrillo', BRICK);
  caja(21.05, 21.36, 6.0, 6.14, 3.18, 9.05, 'concreto', CONC);

  // ---------- BRICK FINS WITH ROUND OPENINGS ----------
  const holed = (M, u0, u1, v0, v1, w0, w1, cu, cv, r) => {
    const cs = [[u0,v0],[u1,v0],[u1,v1],[u0,v1]], N = 6;
    for (let s = 0; s < 4; s++) {
      const A = cs[s], B = cs[(s + 1) % 4];
      const pt = i => {
        const u = A[0] + (B[0]-A[0]) * i / N, v = A[1] + (B[1]-A[1]) * i / N;
        const d = Math.sqrt((u-cu)*(u-cu) + (v-cv)*(v-cv));
        return [u, v, cu + (u-cu)*r/d, cv + (v-cv)*r/d];
      };
      for (let i = 0; i < N; i++) {
        const p = pt(i), q = pt(i + 1);
        for (const w of [w0, w1])
          cuad(M(p[0],p[1],w), M(q[0],q[1],w), M(q[2],q[3],w), M(p[2],p[3],w), 'ladrillo', BRICK);
        cuad(M(p[2],p[3],w0), M(q[2],q[3],w0), M(q[2],q[3],w1), M(p[2],p[3],w1), 'ladrillo', 0x8a4a34);
      }
      cuad(M(A[0],A[1],w0), M(B[0],B[1],w0), M(B[0],B[1],w1), M(A[0],A[1],w1), 'ladrillo', BRICK);
    }
  };
  caja(10.15, 12.0, 2.75, 6.2, 3.14, 3.95, 'ladrillo', BRICK);
  holed((u, v, w) => [u, v, w], 10.15, 12.0, 6.2, 8.0, 3.14, 3.95, 11.07, 7.1, 0.42);
  caja(20.4, 21.36, 2.75, 6.1, 9.05, 10.95, 'ladrillo', BRICK);
  holed((u, v, w) => [w, v, u], 9.05, 10.95, 6.1, 8.0, 20.4, 21.36, 10.05, 7.05, 0.46);

  // ---------- YELLOW BAND ----------
  caja(10.12, 21.4, 2.8, 4.0, 3.11, 3.2, 'liso', YEL);
  caja(21.3, 21.4, 2.8, 4.0, 3.2, 10.9, 'liso', YEL);
  pano('frente', 12.4, 21.2, 3.37, 3.42, 3.1, 'liso', INK);
  pano('der', 3.3, 5.0, 3.37, 3.42, 21.41, 'liso', INK);
  aviso('der', 5.2, 9.9, 2.95, 3.85, 21.41, 'ENERGITECA', {fondo: YEL, tinta: INK});
  swoosh((u, v) => [21.425, 3.12 + v, 5.4 + u], 1.75, 0.28, 0.85, 0.36);
  // Spikes under the front band
  for (let i = 0; i < 34; i++) {
    const x = 12.3 + i * 0.26;
    caja(x, x + 0.03, 2.66, 2.81, 3.12, 3.15, 'metal', 0x3a3a3a);
  }

  // ---------- GROUND FLOOR, MAIN FRONT ----------
  for (const [a, b] of [[10.0, 11.8], [14.1, 14.8], [16.9, 17.7], [20.3, 21.3]])
    caja(a, b, 0, 2.75, 3.2, 3.62, 'ladrillo', BRICK);
  // White grille beside the entrance
  for (let i = 0; i < 8; i++) caja(10.1 + i*0.12, 10.13 + i*0.12, 0, 2.6, 3.16, 3.21, 'metal', STEEL);
  caja(10.08, 11.0, 2.5, 2.6, 3.15, 3.21, 'metal', STEEL);
  // Entrance
  caja(11.8, 14.1, 0, 0.12, 3.25, 3.6, 'concreto', CONC);
  pano('frente', 11.8, 14.1, 0.12, 2.75, 3.58, 'liso', 0x3a2e29);
  ventana('frente', 11.95, 13.0, 0.14, 2.35, 3.57, {vidrio: GLASS, marco: 0x4a4d50});
  ventana('frente', 13.05, 14.0, 0.14, 2.35, 3.57, {vidrio: GLASS, marco: 0x4a4d50});
  caja(11.8, 14.1, 2.5, 2.8, 3.15, 3.6, 'liso', 0xd3d0c8);
  // White folding door with grille
  caja(14.8, 16.9, 0, 2.75, 3.4, 3.6, 'liso', WHITE);
  ventana('frente', 14.95, 16.75, 1.15, 2.45, 3.4, {vidrio: 0x7d868a, marco: WHITE, nx: 4, ny: 1});
  for (let i = 0; i < 13; i++) caja(14.9 + i*0.155, 14.93 + i*0.155, 0.1, 2.55, 3.32, 3.4, 'metal', WHITE);
  for (const y of [0.1, 1.05, 2.5]) caja(14.85, 16.85, y, y + 0.05, 3.31, 3.4, 'metal', WHITE);
  // Shop window
  caja(17.7, 20.3, 0, 0.2, 3.3, 3.6, 'concreto', CONC);
  caja(17.7, 20.3, 2.4, 2.75, 3.35, 3.6, 'liso', WHITE);
  ventana('frente', 17.75, 20.25, 0.2, 2.4, 3.59, {vidrio: GLASS, marco: 0xc9ccd0, nx: 3, ny: 1});

  // ---------- SIDE STREET FACADE (right) ----------
  caja(20.95, 21.3, 0, 2.75, 3.2, 3.75, 'ladrillo', BRICK);
  caja(21.0, 21.3, 0, 0.2, 3.75, 5.5, 'concreto', CONC);
  caja(21.0, 21.25, 2.35, 2.75, 3.75, 5.5, 'liso', WHITE);
  ventana('der', 3.8, 5.45, 0.2, 2.35, 21.01, {vidrio: GLASS, marco: 0xc9ccd0, nx: 2, ny: 1});
  caja(21.0, 21.25, 0, 2.75, 5.5, 10.95, 'liso', WHITE);
  caja(21.25, 21.32, 0, 0.55, 5.5, 10.95, 'ladrillo', BRICK);
  ventana('der', 5.9, 7.9, 0.7, 2.5, 21.25, {vidrio: GLASS, marco: WHITE, nx: 7, ny: 6});
  ventana('der', 8.3, 10.2, 0.7, 2.5, 21.25, {vidrio: GLASS, marco: WHITE, nx: 7, ny: 6});

  // Upper barred windows with white central pier
  ventana('der', 5.55, 7.25, 4.25, 5.65, 21.3, {vidrio: GLASS, marco: 0xcfcac0, nx: 2, ny: 1});
  ventana('der', 7.65, 8.98, 4.25, 5.65, 21.3, {vidrio: GLASS, marco: 0xcfcac0, nx: 2, ny: 1});
  caja(21.3, 21.35, 4.25, 5.65, 7.25, 7.65, 'liso', WHITE);
  caja(21.3, 21.42, 4.17, 4.25, 5.5, 9.03, 'concreto', CONC);
  for (const [a, b] of [[5.6, 7.2], [7.7, 8.93]]) {
    const n = Math.round((b - a) / 0.15);
    for (let i = 0; i <= n; i++) {
      const z = a + (b - a - 0.025) * i / n;
      caja(21.36, 21.39, 4.25, 5.62, z, z + 0.025, 'metal', 0xc8c4ba);
    }
    for (const y of [4.55, 5.35]) caja(21.3, 21.39, y, y + 0.035, a, b, 'metal', 0xc8c4ba);
  }
  // Street name plate at the corner
  pano('der', 3.3, 3.85, 4.25, 4.55, 21.32, 'liso', 0x2c5a78);

  // ---------- ROOFTOP: water tanks and aerial ----------
  const tank = (cx, cz, r, y0, y1, c) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = cx + r*Math.cos(a), za = cz + r*Math.sin(a), xb = cx + r*Math.cos(b), zb = cz + r*Math.sin(b);
      cuad([xa,y0,za], [xb,y0,zb], [xb,y1,zb], [xa,y1,za], 'liso', c);
      const k = 0.15;
      cuad([xa,y1,za], [xb,y1,zb], [cx+(xb-cx)*k,y1+0.1,cz+(zb-cz)*k], [cx+(xa-cx)*k,y1+0.1,cz+(za-cz)*k], 'liso', c);
    }
  };
  tank(20.2, 5.3, 0.42, 5.9, 6.85, 0xb9b3a6);
  tank(20.2, 6.5, 0.5, 5.9, 7.05, 0xc9c4b8);
  caja(19.0, 19.05, 6.2, 7.95, 5.9, 5.95, 'metal', 0x8b8d8e);
  caja(19.0, 19.04, 7.75, 7.79, 5.2, 6.7, 'metal', 0x8b8d8e);
  for (let i = 0; i < 6; i++) caja(18.7, 19.35, 7.77, 7.8, 5.25 + i*0.27, 5.28 + i*0.27, 'metal', 0x8b8d8e);
}

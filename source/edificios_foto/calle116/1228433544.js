export const medidas = { ancho: 13.9, fondo: 22.7, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x77766b, GRISOSC = 0x55554f, NEGRO = 0x2b2c31, PLATA = 0xb4b6b3;
  const BLANCO = 0xd9d7cd, PARDO = 0x5d4c42, NARANJA = 0xa65f43, LIMA = 0xb9cc22;
  const VID = 0x3f5a5a, VIDV = 0x5f8a7c, LETRA = 0xeef0ee;

  // ---------- Ground floor ----------
  caja(5.1, 12.3, 0, 3.7, 2.4, 8, 'concreto', 0x3a3a3a);
  caja(3.3, 5.1, 0, 3.7, 5.2, 8, 'concreto', GRIS);
  caja(3.3, 13.82, 0, 3.7, 8, 22.6, 'concreto', GRISOSC);
  // front pillars under the bay
  caja(5.1, 5.8, 0, 3.7, 1.2, 2.4, 'concreto', GRIS);
  caja(11.6, 12.3, 0, 3.7, 1.2, 2.4, 'concreto', GRIS);
  // light concrete plinth
  caja(4.4, 12.4, 0, 1.25, 0.6, 1.9, 'concreto', 0xa9a79c);
  // dark grille
  for (let i = 0; i < 29; i++) {
    const x = 5.86 + i * 0.2;
    caja(x, x + 0.05, 1.25, 3.7, 1.55, 1.6, 'metal', 0x1d1d20);
  }
  caja(5.8, 11.6, 1.3, 1.38, 1.5, 1.62, 'metal', 0x1d1d20);
  caja(5.8, 11.6, 2.9, 2.98, 1.5, 1.62, 'metal', 0x1d1d20);
  // parking gate at the end of the side passage
  pano('frente', 12.4, 13.75, 0, 3.0, 7.96, 'metal', 0x2c323a);
  for (let i = 0; i < 6; i++) {
    pano('frente', 12.4, 13.75, 0.3 + i * 0.45, 0.34 + i * 0.45, 7.93, 'metal', 0x4a525c);
  }

  // ---------- Upper volumes ----------
  caja(5.1, 13.9, 3.7, 10.5, 1.2, 5.2, 'concreto', GRIS);
  caja(5.05, 13.9, 10.5, 10.6, 1.12, 5.25, 'metal', PLATA);
  caja(3.3, 13.82, 3.7, 9.3, 5.2, 22.6, 'liso', BLANCO);
  // parapets
  caja(3.25, 3.5, 9.0, 9.8, 5.2, 16.25, 'ladrillo', PARDO);
  caja(3.3, 3.5, 9.3, 9.7, 16.25, 22.6, 'liso', BLANCO);
  caja(13.6, 13.82, 9.3, 9.7, 5.2, 22.6, 'concreto', GRIS);
  caja(3.5, 13.6, 9.3, 9.7, 22.4, 22.6, 'liso', BLANCO);
  techo(3.5, 13.6, 5.25, 22.4, 9.33, 'concreto', 0x7d7c78);
  // rooftop elements
  caja(8.6, 11.2, 9.3, 10.4, 15.5, 18.5, 'concreto', 0x8a8982);
  caja(6.0, 7.4, 9.3, 10.0, 11, 12.2, 'metal', 0x9a9c9c);
  caja(6.0, 7.4, 9.3, 10.0, 13, 14.2, 'metal', 0x9a9c9c);

  // ---------- Glazed corner tower ----------
  caja(3.42, 5.1, 0, 8.9, 1.9, 5.2, 'concreto', PLATA);
  caja(3.46, 5.1, 8.9, 9.9, 1.95, 5.2, 'ladrillo', PARDO);
  ventana('frente', 3.68, 5.05, 0.5, 5.6, 1.9, {vidrio: VID, marco: 0x8d9390, ny: 6});
  ventana('frente', 3.68, 5.05, 5.6, 6.4, 1.9, {vidrio: 0x7fae32, marco: 0x8d9390});
  ventana('frente', 3.68, 5.05, 6.85, 8.6, 1.9, {vidrio: VIDV, marco: 0x8d9390, ny: 3});
  ventana('izq', 2.15, 5.1, 0.5, 5.6, 3.42, {vidrio: VID, marco: 0x8d9390, nx: 2, ny: 6});
  ventana('izq', 2.15, 5.1, 5.6, 6.4, 3.42, {vidrio: VIDV, marco: 0x8d9390, nx: 2});
  ventana('izq', 2.15, 5.1, 6.85, 8.6, 3.42, {vidrio: 0x6f9c5c, marco: 0x8d9390, nx: 2, ny: 3});
  // projecting mid band and top trim
  caja(3.32, 5.5, 6.45, 6.75, 1.0, 1.9, 'concreto', GRISOSC);
  caja(3.32, 3.42, 6.45, 6.75, 1.9, 5.2, 'concreto', GRISOSC);
  caja(3.34, 5.1, 8.68, 8.92, 1.8, 1.9, 'metal', PLATA);
  caja(3.34, 3.42, 8.68, 8.92, 1.9, 5.2, 'metal', PLATA);

  // ---------- Curved dark bay ----------
  const X0 = 5.6, X1 = 13.9, G0 = 5.95, G1 = 13.65, ZW = 1.2;
  const YB = 3.65, YG0 = 4.35, YG1 = 8.6, YT = 9.0;
  const arco = x => {
    const t = (x - X0) / (X1 - X0);
    return 0.4 + 0.5 * t - 3.4 * t * (1 - t);
  };
  const xs = [X0];
  for (let i = 0; i <= 8; i++) xs.push(G0 + (G1 - G0) * i / 8);
  xs.push(X1);
  const zc = x => {
    for (let i = 0; i < xs.length - 1; i++) {
      if (x <= xs[i + 1] + 1e-9) {
        const t = (x - xs[i]) / (xs[i + 1] - xs[i]);
        return arco(xs[i]) * (1 - t) + arco(xs[i + 1]) * t;
      }
    }
    return arco(X1);
  };
  const P = (x, y, d) => [x, y, zc(x) + d];
  const curvo = (a, b, y0, y1, d, mat, col) =>
    cuad(P(a, y0, d), P(b, y0, d), P(b, y1, d), P(a, y1, d), mat, col);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1];
    const poste = i === 0 || i === xs.length - 2;
    if (poste) {
      curvo(a, b, YB, YT, 0, 'liso', NEGRO);
    } else {
      curvo(a, b, YB, YG0, 0, 'liso', NEGRO);
      curvo(a, b, YG1, YT, 0, 'liso', NEGRO);
      curvo(a, b, YG0, YG1, 0.12, 'vidrio', VID);
      curvo(a, b, 6.47, 6.51, 0.09, 'metal', 0x6f7c7c);
      cuad(P(a, YG0, 0), P(b, YG0, 0), P(b, YG0, 0.12), P(a, YG0, 0.12), 'liso', 0x3a3b40);
      cuad(P(a, YG1, 0), P(b, YG1, 0), P(b, YG1, 0.12), P(a, YG1, 0.12), 'liso', 0x3a3b40);
    }
    cuad([a, YT, arco(a)], [b, YT, arco(b)], [b, YT, ZW], [a, YT, ZW], 'liso', 0x3a3b40);
    cuad([a, YB, arco(a)], [b, YB, arco(b)], [b, YB, ZW], [a, YB, ZW], 'liso', 0x232428);
  }
  cuad([X0, YB, arco(X0)], [X0, YB, ZW], [X0, YT, ZW], [X0, YT, arco(X0)], 'liso', 0x34353a);
  cuad([X1, YB, arco(X1)], [X1, YB, ZW], [X1, YT, ZW], [X1, YT, arco(X1)], 'liso', 0x34353a);
  // panel joints on the left cheek of the bay
  for (let i = 1; i < 9; i++) {
    const y = YB + i * 0.6;
    pano('izq', 0.45, 1.18, y, y + 0.03, X0 - 0.01, 'liso', 0x1c1d20);
  }
  // light vertical mullions: four large panes
  for (let i = 0; i <= 4; i++) {
    const c = G0 + (G1 - G0) * i / 4;
    const a = Math.max(G0, c - 0.045), b = Math.min(G1, c + 0.045);
    curvo(a, b, YG0, YG1, 0.05, 'metal', 0xb9c2c0);
  }

  // ---------- Lettering on the curved glass ----------
  const F = {
    T: [[0, .78, 1, 1], [.35, 0, .65, .78]],
    R: [[0, 0, .3, 1], [.3, .78, 1, 1], [.3, .36, 1, .56], [.7, .56, 1, .78], [.42, .36, .75, .36, 1, 0, .66, 0]],
    A: [[0, 0, .3, 0, .64, 1, .36, 1], [1, 0, .7, 0, .36, 1, .64, 1], [.22, .18, .78, .38]],
    I: [[0, 0, 1, 1]],
    N: [[0, 0, .28, 1], [.72, 0, 1, 1], [0, 1, .3, 1, 1, 0, .7, 0]],
    F: [[0, 0, .3, 1], [.3, .78, 1, 1], [.3, .38, .9, .6]],
    O: [[0, .1, .3, .9], [.7, .1, 1, .9], [.1, .78, .9, 1], [.1, 0, .9, .22]],
    H: [[0, 0, .3, 1], [.7, 0, 1, 1], [.3, .39, .7, .61]],
    P: [[0, 0, .3, 1], [.3, .78, 1, 1], [.3, .32, 1, .54], [.7, .54, 1, .78]],
    E: [[0, 0, .3, 1], [.3, .8, 1, 1], [.3, .4, .9, .6], [.3, 0, 1, .2]],
    S: [[0, .8, 1, 1], [0, .6, .3, .8], [0, .4, 1, .6], [.7, .2, 1, .4], [0, 0, 1, .2]]
  };
  const texto = (s, x, y, h) => {
    for (const c of s) {
      const w = c === 'I' ? 0.15 : 0.44;
      for (const q of F[c]) {
        const v = q.length === 4 ? [q[0], q[1], q[2], q[1], q[2], q[3], q[0], q[3]] : q;
        const pt = k => P(x + v[k] * w, y + v[k + 1] * h, 0.03);
        cuad(pt(0), pt(2), pt(4), pt(6), 'liso', LETRA);
      }
      x += w + 0.06;
    }
  };
  texto('TRAIN', 8.5, 6.95, 0.6);
  texto('FOR', 8.5, 6.2, 0.6);
  texto('HAPPINESS', 8.5, 5.45, 0.6);

  // half mandala at the left edge of the glass
  const CX = 6.0, CY = 6.5, TINTA = 0xd3dbda;
  const M = (r, a) => P(CX + r * Math.cos(a), CY + r * Math.sin(a), 0.03);
  const trazo = (r0, a0, r1, a1, g) =>
    cuad(M(r0, a0), M(r0 + g, a0), M(r1 + g, a1), M(r1, a1), 'liso', TINTA);
  const anillo = (r, g, n) => {
    for (let i = 0; i < n; i++) {
      trazo(r, -Math.PI / 2 + Math.PI * i / n, r, -Math.PI / 2 + Math.PI * (i + 1) / n, g);
    }
  };
  anillo(0.3, 0.06, 10);
  anillo(0.62, 0.08, 14);
  anillo(0.98, 0.06, 16);
  anillo(1.2, 0.07, 18);
  const petalos = (r0, r1, n, g) => {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * i / n, d = Math.PI / n;
      trazo(r0, a, r1, a + d / 2, g);
      trazo(r1, a + d / 2, r0, a + d, g);
    }
  };
  petalos(0.36, 0.56, 8, 0.06);
  petalos(0.7, 0.92, 14, 0.06);
  petalos(1.27, 1.52, 11, 0.08);
  petalos(1.24, 1.36, 11, 0.05);

  // ---------- "ko" logo ----------
  const ko = (x, y, h, z, col) => {
    const q = (a, b, c, d, e, f, g, i) => cuad(
      [x + a * h, y + b * h, z], [x + c * h, y + d * h, z],
      [x + e * h, y + f * h, z], [x + g * h, y + i * h, z], 'liso', col);
    q(0, 0, .2, 0, .2, 1, 0, 1);
    q(.2, .28, .2, .5, .42, .72, .66, .72);
    q(.24, .42, .4, .54, .7, 0, .46, 0);
    const n = 14, cx = 1.02, cy = .36;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      q(cx + .42 * Math.cos(a), cy + .36 * Math.sin(a),
        cx + .42 * Math.cos(b), cy + .36 * Math.sin(b),
        cx + .22 * Math.cos(b), cy + .17 * Math.sin(b),
        cx + .22 * Math.cos(a), cy + .17 * Math.sin(a));
    }
  };
  ko(11.35, 9.4, 0.78, 1.16, 0x1f2024);
  for (let i = 0; i < 3; i++) {
    pano('frente', 12.65, 13.4 - (i % 2) * 0.12, 9.43 + i * 0.19, 9.54 + i * 0.19, 1.16, 'liso', 0x1f2024);
  }

  // ---------- Low entrance wing with terrace ----------
  caja(0.12, 3.3, 0, 3.7, 7, 16.2, 'ladrillo', NARANJA);
  caja(0.12, 0.45, 0, 3.7, 5.25, 7, 'concreto', GRIS);
  caja(2.95, 3.3, 0, 3.7, 5.25, 7, 'concreto', GRIS);
  caja(0.12, 3.3, 3.7, 4.1, 5.25, 16.2, 'concreto', GRISOSC);
  pano('frente', 0.45, 2.95, 1.19, 3.7, 6.97, 'liso', 0x4b4c48);
  ventana('frente', 0.55, 2.85, 1.2, 3.55, 6.96, {vidrio: 0x34403c, marco: 0x26272a, nx: 2});
  ko(0.6, 1.35, 1.52, 6.86, LIMA);
  // timber steps inside the portal
  for (let i = 0; i < 7; i++) {
    caja(0.45, 2.95, i * 0.17, (i + 1) * 0.17, 5.3 + i * 0.19, 7, 'liso', i % 2 ? 0x8f7961 : 0x9c856b);
  }
  // black portal frame
  caja(0.12, 3.3, 3.2, 3.34, 5.2, 5.3, 'metal', 0x1f2023);
  caja(0.36, 0.46, 0, 3.7, 5.2, 5.3, 'metal', 0x1f2023);
  caja(2.94, 3.04, 0, 3.7, 5.2, 5.3, 'metal', 0x1f2023);
  // terrace railings
  baranda('izq', 5.4, 16.1, 4.1, 0.22, {alto: 1, color: 0x8b8f90, vidrio: 0x9fb4b4});
  baranda('frente', 0.22, 3.2, 4.1, 5.36, {alto: 1, color: 0x8b8f90, vidrio: 0x9fb4b4});

  // ---------- Left side: dark fins and two rows of windows ----------
  for (let i = 0; i < 4; i++) {
    const z = 5.45 + i * 3.45;
    caja(2.8, 3.3, 4.1, 9.75, z, z + 0.32, 'liso', 0x2e333b);
    caja(2.55, 2.8, 7.2, 9.75, z, z + 0.32, 'liso', 0x2e333b);
    if (i < 3) {
      ventana('izq', z + 0.55, z + 3.2, 4.2, 6.3, 3.3, {vidrio: VIDV, marco: 0xc9cbc7, nx: 3});
      ventana('izq', z + 0.55, z + 3.2, 6.95, 8.85, 3.3, {vidrio: VIDV, marco: 0xc9cbc7, nx: 3});
    }
  }
  ventana('izq', 17.6, 19.4, 4.6, 6.1, 3.3, {vidrio: VID, marco: 0x8d9390, nx: 2});
  ventana('izq', 17.6, 19.4, 7.2, 8.6, 3.3, {vidrio: VID, marco: 0x8d9390, nx: 2});

  // ---------- Right side (inferred) ----------
  rejilla(7, 21.5, 4.2, 9.0, 4, 2, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 13.82, {vidrio: VID, marco: 0x8d9390, nx: 2});
  }, {margenX: 0.9, margenY: 0.5});

  // ---------- Back (inferred) ----------
  rejilla(3.8, 13.3, 4.2, 9.0, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.6, {vidrio: VID, marco: 0x8d9390, nx: 2});
  }, {margenX: 0.6, margenY: 0.45});
  pano('fondo', 7.6, 8.7, 0, 2.2, 22.63, 'metal', 0x3a3d40);
  ventana('fondo', 4.4, 6.4, 1.2, 2.8, 22.6, {vidrio: VID, marco: 0x8d9390, nx: 2});
  ventana('fondo', 10.2, 12.4, 1.2, 2.8, 22.6, {vidrio: VID, marco: 0x8d9390, nx: 2});
}

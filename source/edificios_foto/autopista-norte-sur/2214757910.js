export const medidas = { ancho: 6.8, fondo: 17.8, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1c2c82, AZUL_OSC = 0x16236a, BLANCO = 0xe9ebee, GRIS = 0x9a9b9a;
  const ROJO = 0xd0203a, CELESTE = 0x1f6fb5, VIDRIO = 0x39434d, NEGRO = 0x1d1b1e;
  const X0 = 0.1, X1 = 6.8, Z0 = 0.1, ZN = 14.7, Z1 = 17.65, XN = 1.5;
  const YS = 2.6, YR = 7.2, YT = 7.6;

  // ---------- Volumes ----------
  // upper storey, overhanging the ground floor
  caja(X0, X1, YS, YR, Z0, ZN, 'liso', AZUL);
  caja(XN, X1, YS, YR, ZN, Z1, 'liso', AZUL);
  // ground floor, set back at the front and along the side street
  caja(0.6, X1, 0, YS, 0.7, ZN, 'liso', AZUL);
  caja(XN, X1, 0, YS, ZN, Z1, 'liso', AZUL);
  caja(X0, 0.6, 0, YS, 11, ZN, 'liso', AZUL);
  // front piers
  caja(6.3, X1, 0, YS, Z0, 0.7, 'liso', AZUL);
  caja(0.6, 1.2, 0, YS, 0.5, 0.7, 'liso', AZUL);

  // ---------- Parapets ----------
  caja(X0, X1, YR, YT, Z0, Z0 + 0.2, 'liso', AZUL);
  caja(X0, X0 + 0.2, YR, YT, Z0 + 0.2, ZN, 'liso', AZUL);
  caja(X1 - 0.2, X1, YR, YT, Z0 + 0.2, Z1, 'liso', AZUL);
  caja(X0 + 0.2, XN + 0.2, YR, YT, ZN - 0.2, ZN, 'liso', AZUL);
  caja(XN, XN + 0.2, YR, YT, ZN, Z1, 'liso', AZUL);
  caja(XN + 0.2, X1 - 0.2, YR, YT, Z1 - 0.2, Z1, 'liso', AZUL);
  // thin metal flashing
  caja(X0, X1, YT, YT + 0.04, Z0, Z0 + 0.22, 'metal', 0x46528f);
  caja(X0, X0 + 0.22, YT, YT + 0.04, Z0 + 0.22, ZN, 'metal', 0x8d94ad);

  // ---------- Roof ----------
  techo(X0 + 0.2, X1 - 0.2, Z0 + 0.2, ZN - 0.2, YR + 0.02, 'concreto', 0x9c9d9b);
  techo(XN + 0.2, X1 - 0.2, ZN - 0.2, Z1 - 0.2, YR + 0.02, 'concreto', 0x9c9d9b);
  const ra = 1.4, rb = 14.3, yb = YR, yc = 7.85, xa = 0.3, xb = 6.6;
  cuad([xa, yb, ra], [xa, yb, rb], [3.3, yc, rb], [3.3, yc, ra], 'metal', 0xd9dcde);
  cuad([3.3, yc, ra], [3.3, yc, rb], [3.6, yc, rb], [3.6, yc, ra], 'metal', 0xc9cdd0);
  cuad([3.6, yc, ra], [3.6, yc, rb], [xb, yb, rb], [xb, yb, ra], 'metal', 0xd9dcde);
  cuad([xa, yb, ra], [3.3, yc, ra], [3.6, yc, ra], [xb, yb, ra], 'metal', 0xc2c6c9);
  cuad([xa, yb, rb], [3.3, yc, rb], [3.6, yc, rb], [xb, yb, rb], 'metal', 0xc2c6c9);
  // kitchen exhaust duct
  caja(1.9, 2.35, YR, 8.6, 5.3, 5.75, 'metal', 0xb4b8ba);
  caja(1.75, 2.5, 8.6, 8.72, 5.15, 5.9, 'metal', 0xc6cacc);
  caja(1.9, 2.35, 8.72, 8.9, 5.3, 5.75, 'metal', 0x9da2a5);

  // ---------- Domino's logo (tilted tile) ----------
  function logo(cara, c, cy, s) {
    const k = Math.SQRT1_2;
    // r runs along the tile (up and to the right), t across it
    const P = (r, t, off) => {
      const u = (r - t) * k, v = (r + t) * k;
      return cara === 'frente' ? [c + u, cy + v, Z0 - off] : [X0 - off, cy + v, c - u];
    };
    const rect = (r0, r1, t0, t1, off, col) =>
      cuad(P(r0, t0, off), P(r1, t0, off), P(r1, t1, off), P(r0, t1, off), 'liso', col);
    const punto = (r, t) => {
      const R = s * 0.15, q = [];
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        q.push(P(r + R * Math.cos(a), t + R * Math.sin(a), 0.06));
      }
      cuad(q[0], q[1], q[2], q[3], 'liso', 0xffffff);
      cuad(q[0], q[3], q[4], q[7], 'liso', 0xffffff);
      cuad(q[4], q[5], q[6], q[7], 'liso', 0xffffff);
    };
    const h = s / 2, m = s * 0.06;
    rect(-s, s, -h, h, 0.025, 0xf4f4f4);
    rect(m / 2, s - m, -h + m, h - m, 0.042, ROJO);
    rect(-s + m, -m / 2, -h + m, h - m, 0.042, CELESTE);
    punto(s * 0.5, 0);
    punto(-s * 0.28, s * 0.22);
    punto(-s * 0.72, -s * 0.22);
  }

  // ---------- Main facade: upper storey ----------
  ventana('frente', 0.6, 5.95, 4.85, 5.8, Z0, {vidrio: VIDRIO, marco: 0xb9bcc0, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
  // louvre above the banner
  for (let i = 0; i < 3; i++) {
    const y = 5.57 + i * 0.06;
    caja(0.66, 5.89, y, y + 0.025, Z0 - 0.05, Z0, 'metal', GRIS);
  }
  // promotional banner
  aviso('frente', 0.68, 2.3, 4.93, 5.53, Z0 - 0.065, 'PIZZAS MEDIANAS', {fondo: 0x3a1a20, tinta: 0xf0a59c});
  aviso('frente', 2.3, 3.75, 4.93, 5.53, Z0 - 0.065, '$19.900', {fondo: NEGRO, tinta: 0x62c4ec});
  pano('frente', 3.75, 5.87, 4.93, 5.53, Z0 - 0.065, 'liso', NEGRO);
  function pizza(cara, c, cy, rx, ry, p) {
    const disco = (e, off, col) => {
      const q = [];
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4 + Math.PI / 8;
        const u = rx * e * Math.cos(a), v = ry * e * Math.sin(a);
        q.push(cara === 'frente' ? [c + u, cy + v, p - off] : [p - off, cy + v, c - u]);
      }
      cuad(q[0], q[1], q[2], q[3], 'liso', col);
      cuad(q[0], q[3], q[4], q[7], 'liso', col);
      cuad(q[4], q[5], q[6], q[7], 'liso', col);
    };
    disco(1, 0.008, 0xc98a45);
    disco(0.78, 0.016, 0xb5482a);
  }
  pizza('frente', 4.4, 5.23, 0.58, 0.25, Z0 - 0.065);
  pano('frente', 5.1, 5.8, 5.1, 5.38, Z0 - 0.073, 'liso', 0xb3283a);

  logo('frente', 0.92, 4.1, 0.68);
  aviso('frente', 1.7, 6.65, 3.42, 4.42, Z0 - 0.03, "Domino's", {fondo: AZUL, tinta: 0xffffff});

  // ---------- Main facade: ground floor ----------
  const ZP = 0.7;
  ventana('frente', 1.25, 2.5, 0.25, 2.5, ZP, {vidrio: 0x2b3238, marco: 0x8f9499, grosor: 0.06, nx: 1, ny: 1});
  ventana('frente', 2.5, 6.25, 0.08, 2.5, ZP, {vidrio: 0x2b3238, marco: 0xa9adb1, grosor: 0.07, nx: 4, ny: 1});
  caja(1.2, 2.5, 0, 0.25, 0.6, ZP, 'liso', AZUL_OSC);
  // security grille in front of the glazing
  for (let i = 0; i <= 28; i++) {
    const x = 1.28 + i * 0.176;
    caja(x - 0.011, x + 0.011, 0.08, 2.6, 0.55, 0.575, 'metal', 0xb8bbbe);
  }
  for (const y of [0.28, 0.95, 1.65, 2.35]) {
    caja(1.2, 6.3, y, y + 0.035, 0.545, 0.58, 'metal', 0xb8bbbe);
  }
  caja(2.46, 2.54, 0, 2.6, 0.53, 0.6, 'metal', 0xc5c8ca);
  // notices on the glass
  pano('frente', 5.15, 5.55, 1.75, 2.05, 0.535, 'liso', 0xdfe1e0);
  pano('frente', 5.2, 5.75, 1.3, 1.65, 0.535, 'liso', 0xd2d5d5);
  cuad([5.15, 1.75, 0.536], [5.55, 1.75, 0.536], [5.55, 1.65, 0.545], [5.2, 1.65, 0.545], 'liso', 0xd2d5d5);
  // soffit lights
  for (const x of [2, 3.7, 5.4]) caja(x - 0.12, x + 0.12, 2.56, 2.6, 0.3, 0.45, 'metal', 0xe8e8e0);

  // ---------- Side street facade: upper storey ----------
  ventana('izq', 0.5, 9.4, 4.85, 5.8, X0, {vidrio: VIDRIO, marco: 0xb9bcc0, grosor: 0.06, saliente: 0.05, nx: 6, ny: 1});
  for (let i = 0; i < 3; i++) {
    const y = 5.57 + i * 0.06;
    caja(X0 - 0.05, X0, y, y + 0.025, 0.56, 9.34, 'metal', GRIS);
  }
  aviso('izq', 5.2, 9.32, 4.93, 5.53, X0 - 0.065, 'PIZZAS MEDIANAS', {fondo: 0x3a1a20, tinta: 0xf0a59c});
  aviso('izq', 3.4, 5.2, 4.93, 5.53, X0 - 0.065, '$19.900', {fondo: NEGRO, tinta: 0x62c4ec});
  pano('izq', 0.58, 3.4, 4.93, 5.53, X0 - 0.065, 'liso', NEGRO);
  pizza('izq', 2.6, 5.23, 0.65, 0.25, X0 - 0.065);
  pano('izq', 0.7, 1.7, 5.1, 5.38, X0 - 0.073, 'liso', 0xb3283a);
  ventana('izq', 10.05, 11.3, 4.85, 5.75, X0, {vidrio: VIDRIO, marco: 0xa4a8ae, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  ventana('izq', 11.9, 13.8, 4.85, 5.75, X0, {vidrio: VIDRIO, marco: 0xa4a8ae, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});

  logo('izq', 12.2, 4.0, 0.72);
  aviso('izq', 2.7, 11.35, 3.2, 4.55, X0 - 0.03, "Domino's Pizza", {fondo: AZUL, tinta: 0xffffff});

  // ---------- Side street facade: ground floor ----------
  const XP = 0.6;
  ventana('izq', 1.4, 4.4, 0.4, 2.45, XP, {vidrio: 0x2b3238, marco: 0x8f9499, grosor: 0.06, nx: 3, ny: 1});
  for (let i = 0; i <= 16; i++) {
    const z = 1.45 + i * 0.181;
    caja(0.49, 0.512, 0.35, 2.6, z - 0.011, z + 0.011, 'metal', 0xb8bbbe);
  }
  for (const y of [0.4, 1.4, 2.4]) caja(0.485, 0.6, y, y + 0.035, 1.4, 4.4, 'metal', 0xb8bbbe);
  // customer entrance
  ventana('izq', 5.2, 7.0, 0.05, 2.45, XP, {vidrio: 0x2b3238, marco: 0xa9adb1, grosor: 0.07, nx: 2, ny: 1});
  ventana('izq', 7.6, 10.2, 0.4, 2.45, XP, {vidrio: 0x2b3238, marco: 0x8f9499, grosor: 0.06, nx: 3, ny: 1});
  // service door
  caja(0.06, X0, 0, 2.2, 12.2, 13.2, 'metal', AZUL_OSC);
  caja(0.03, 0.06, 1.0, 1.12, 12.3, 12.36, 'metal', 0xb8bbbe);

  // ---------- Party wall and rear ----------
  pano('der', Z0, Z1, 0, YT, X1, 'concreto', 0x8f908e);
  pano('fondo', XN, X1, 0, YT, Z1 + 0.01, 'concreto', 0xa3a4a2);
  ventana('fondo', 2.2, 3.6, 4.7, 5.7, Z1 + 0.01, {vidrio: VIDRIO, marco: 0xa4a8ae, nx: 2, ny: 1});
  ventana('fondo', 4.6, 6.0, 4.7, 5.7, Z1 + 0.01, {vidrio: VIDRIO, marco: 0xa4a8ae, nx: 2, ny: 1});
  caja(2.3, 3.3, 0, 2.15, Z1, Z1 + 0.06, 'metal', 0x6d7276);
  ventana('fondo', 4.6, 6.0, 1.3, 2.2, Z1 + 0.01, {vidrio: VIDRIO, marco: 0xa4a8ae, nx: 2, ny: 1});
}

export const medidas = { ancho: 45.5, fondo: 35.4, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c6248, LAD2 = 0x8f5740, OSC = 0x262527, MARCO = 0x1d1a19;
  const TEJA = 0x7d4636, CONC = 0x7f8072, DUCTO = 0x62666b, NEGRO = 0x141313;
  const VID = 0x39424a, CLARO = 0x9da7a6;
  const Z = 1.0;            // plane of the right-hand unit
  const EAVE = 9.4, RIDGE = 11.2;
  const PISOS = [[2.4, 3.75], [5.1, 6.4], [7.6, 8.8]];

  // ---------- helpers ----------
  const v = (cara, a0, a1, y0, y1, p, nx, ny, vidrio) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vidrio || VID, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: nx || 1, ny: ny || 1 });
  const grande = (cara, a0, a1, p) => {
    v(cara, a0, a1, 2.4, 3.75, p, 2, 1, CLARO);
    v(cara, a0, a1, 5.1, 6.4, p, 2, 1, CLARO);
    v(cara, a0, a1, 7.6, 8.8, p, 2, 1, VID);
  };
  const angosta = (cara, a0, a1, p) => {
    v(cara, a0, a1, 2.4, 3.75, p, 2, 4);
    v(cara, a0, a1, 5.1, 6.4, p, 1, 2);
    v(cara, a0, a1, 7.55, 8.75, p, 1, 2);
  };
  const cocina = (a0, a1, p) => {
    v('frente', a0, a1, 3.0, 3.75, p, 4, 2);
    v('frente', a0, a1, 5.6, 6.3, p, 2, 1);
    v('frente', a0, a1, 7.95, 8.6, p, 3, 1);
  };
  const louver = (a0, a1, y0, y1, p) => {
    caja(a0, a1, y0, y1, p - 0.03, p + 0.05, 'liso', NEGRO);
    const n = Math.max(2, Math.round((y1 - y0) / 0.11));
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.3) * (y1 - y0) / n;
      caja(a0, a1, y, y + 0.03, p - 0.06, p, 'metal', 0x353230);
    }
  };
  const respiradero = (a0, a1, p) => {
    caja(a0, a1, 0.65, 1.05, p - 0.03, p + 0.05, 'liso', NEGRO);
    const n = Math.round((a1 - a0) / 0.3);
    for (let i = 1; i < n; i++) {
      const x = a0 + i * (a1 - a0) / n;
      caja(x - 0.015, x + 0.015, 0.65, 1.05, p - 0.05, p, 'metal', 0x2c2826);
    }
  };
  const tubo = (x, z, r, y0, y1, color) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a);
      const xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'metal', color);
    }
    techo(x - r * 0.7, x + r * 0.7, z - r * 0.7, z + r * 0.7, y1, 'metal', color);
  };
  const hastial = (x, z0, zr, z1, y0, yr) =>
    cuad([x, y0, z0], [x, yr, zr], [x, y0, z1], [x, y0 - 0.1, (z0 + z1) / 2], 'ladrillo', LAD);
  const tejado = (x0, x1, z0, zr, z1, y0, yr) => {
    inclinado(x0, x1, y0, z0 - 0.2, yr, zr, 'liso', TEJA);
    inclinado(x0, x1, yr, zr, y0, z1 + 0.2, 'liso', TEJA);
    caja(x0, x1, y0 - 0.2, y0 + 0.02, z0 - 0.2, z0 + 0.02, 'metal', OSC);
    caja(x0, x1, y0 - 0.2, y0 + 0.02, z1 - 0.02, z1 + 0.2, 'metal', OSC);
    caja(x0, x1, yr - 0.08, yr + 0.05, zr - 0.1, zr + 0.1, 'liso', LAD2);
    hastial(x0, z0, zr, z1, y0, yr);
    hastial(x1, z0, zr, z1, y0, yr);
  };
  const borde = (x, z0, y0, z1, y1) =>
    cuad([x, y0 - 0.16, z0], [x, y0 + 0.03, z0], [x, y1 + 0.03, z1], [x, y1 - 0.16, z1], 'metal', OSC);
  const bajante = (x, y0, y1, p) => caja(x - 0.05, x + 0.05, y0, y1, p - 0.1, p + 0.02, 'metal', OSC);
  const pilastra = (x, p) => caja(x - 0.12, x + 0.12, 0, 9.2, p - 0.15, p + 0.05, 'ladrillo', LAD);

  // ---------- front wing: volumes ----------
  caja(0.2, 20.2, 0, EAVE, 0, 11.5, 'ladrillo', LAD);
  caja(20.2, 22.6, 0, EAVE, 2, 11.5, 'ladrillo', LAD2);
  caja(22.6, 31.1, 0, EAVE, Z, 11.5, 'ladrillo', LAD);
  caja(31.1, 32.9, 0, EAVE, Z + 0.4, 11.5, 'ladrillo', LAD);
  caja(32.9, 44.3, 0, EAVE, Z, 11.5, 'ladrillo', LAD);
  caja(44.3, 45.3, 0, EAVE, Z, 9, 'ladrillo', LAD);

  // roofs
  tejado(0.2, 22.6, 0, 7, 11.5, EAVE, RIDGE);
  tejado(22.6, 44.3, Z, 7, 11.5, EAVE, RIDGE);
  inclinado(44.3, 45.3, EAVE, Z - 0.2, RIDGE, 7, 'liso', TEJA);
  inclinado(44.3, 45.3, RIDGE, 7, 10.4, 9, 'liso', TEJA);
  caja(44.3, 45.4, EAVE - 0.2, EAVE + 0.02, Z - 0.2, Z + 0.02, 'metal', OSC);
  cuad([45.3, EAVE, Z], [45.3, RIDGE, 7], [45.3, 10.4, 9], [45.3, EAVE, 9], 'ladrillo', LAD);
  pano('fondo', 44.3, 45.3, EAVE, 10.4, 9, 'ladrillo', LAD);
  borde(45.33, Z - 0.2, EAVE, 7, RIDGE);
  borde(45.33, 7, RIDGE, 9, 10.4);
  borde(44.33, 9, 10.4, 11.7, EAVE);
  borde(0.17, -0.2, EAVE, 7, RIDGE);
  borde(0.17, 7, RIDGE, 11.7, EAVE);

  // set-back attic storeys
  const atico = (x0, x1) => {
    caja(x0, x1, 9.4, 11.7, 3, 9.5, 'ladrillo', LAD2);
    tejado(x0, x1, 3, 7, 9.5, 11.7, 12.6);
    borde(x0 - 0.03, 2.8, 11.7, 7, 12.6);
    borde(x1 + 0.03, 2.8, 11.7, 7, 12.6);
  };
  atico(25.6, 31.0);
  v('frente', 26.0, 27.9, 10.35, 11.25, 3, 2, 1, CLARO);
  louver(29.8, 30.4, 10.7, 11.25, 3);
  atico(33.0, 39.2);
  v('frente', 33.6, 34.6, 10.3, 11.1, 3, 2, 1);
  v('frente', 36.0, 37.6, 10.3, 11.1, 3, 2, 1);
  bajante(38.9, 10, 11.6, 3);
  atico(9.5, 15.5);
  v('frente', 10.2, 12.0, 10.45, 11.3, 3, 2, 1, CLARO);
  v('frente', 13.4, 14.6, 10.45, 11.3, 3, 2, 1);

  // ---------- right unit facade ----------
  pilastra(36.0, Z);
  pilastra(38.4, Z);
  caja(35.88, 38.52, 8.95, 9.2, Z - 0.15, Z + 0.05, 'ladrillo', LAD);
  caja(35.88, 38.52, 2.18, 2.34, Z - 0.17, Z + 0.05, 'ladrillo', LAD2);
  angosta('frente', 36.25, 36.7, Z);
  v('frente', 37.85, 38.27, 2.4, 3.75, Z, 2, 4, CLARO);
  v('frente', 37.85, 38.27, 5.1, 6.4, Z, 1, 2);
  louver(37.4, 37.85, 8.3, 8.72, Z);
  grande('frente', 39.0, 40.55, Z);
  angosta('frente', 42.0, 42.42, Z);
  bajante(41.05, 0.8, 7.2, Z);
  bajante(45.2, 0, 9.3, Z);
  cocina(33.4, 34.8, Z);
  respiradero(33.5, 34.7, Z);
  respiradero(36.6, 37.8, Z);
  respiradero(39.1, 40.1, Z);
  respiradero(42.4, 44.3, Z);

  // ---------- stair bay ----------
  const P = Z + 0.4;
  v('frente', 31.2, 32.65, 6.15, 7.45, P, 1, 1, 0x2b3238);
  v('frente', 31.2, 32.65, 3.7, 5.1, P, 1, 1, 0x2b3238);
  v('frente', 31.2, 32.8, 2.12, 2.55, P, 4, 1);
  // concrete arch
  caja(31.1, 31.32, 8.2, 9.2, Z - 0.15, P, 'concreto', CONC);
  caja(32.68, 32.9, 8.2, 9.2, Z - 0.15, P, 'concreto', CONC);
  const nA = 10, R = 0.68, zf = Z - 0.15;
  for (let i = 0; i < nA; i++) {
    const a = Math.PI * i / nA, b = Math.PI * (i + 1) / nA;
    const xa = 32 - R * Math.cos(a), ya = 8.2 + R * Math.sin(a);
    const xb = 32 - R * Math.cos(b), yb = 8.2 + R * Math.sin(b);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, 9.2, zf], [xa, 9.2, zf], 'concreto', CONC);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, P], [xa, ya, P], 'concreto', 0x6b6c60);
  }
  caja(31.1, 32.9, 9.2, 9.42, Z - 0.2, P, 'metal', OSC);
  bajante(30.98, 0, 9.3, Z);
  caja(32.96, 33.02, 0.3, 3.3, Z - 0.06, Z + 0.02, 'metal', 0xa9783f);
  caja(32.9, 33.1, 3.2, 3.36, Z - 0.2, Z + 0.02, 'liso', 0xcfc8b4);

  // tall ventilation ducts
  for (const x of [30.1, 33.15]) {
    const zc = Z - 0.28;
    tubo(x, zc, 0.13, 3.9, 12.2, DUCTO);
    tubo(x, zc, 0.2, 12.1, 12.4, DUCTO);
    caja(x - 0.13, x + 0.13, 3.8, 4.06, zc - 0.13, Z + 0.02, 'metal', DUCTO);
    for (const y of [6.6, 8.9]) {
      caja(x - 0.17, x + 0.17, y, y + 0.08, zc - 0.17, Z + 0.02, 'metal', 0x4b4e52);
    }
  }
  caja(29.45, 29.65, 4.2, 4.42, Z - 0.06, Z + 0.02, 'liso', 0xc9b795);
  caja(29.45, 29.65, 3.82, 4.02, Z - 0.06, Z + 0.02, 'liso', 0xc9b795);

  // ---------- centre unit facade (mirrored) ----------
  cocina(29.05, 30.5, Z);
  pilastra(28.0, Z);
  pilastra(25.6, Z);
  caja(25.48, 28.12, 8.95, 9.2, Z - 0.15, Z + 0.05, 'ladrillo', LAD);
  caja(25.48, 28.12, 2.18, 2.34, Z - 0.17, Z + 0.05, 'ladrillo', LAD2);
  angosta('frente', 27.35, 27.77, Z);
  v('frente', 25.85, 26.27, 2.4, 3.75, Z, 2, 4);
  v('frente', 25.85, 26.27, 5.1, 6.4, Z, 1, 2);
  v('frente', 25.85, 26.3, 8.3, 8.75, Z, 1, 1);
  grande('frente', 23.4, 24.95, Z);
  bajante(22.75, 0, 9.3, Z);
  respiradero(23.5, 24.7, Z);
  respiradero(26.2, 27.4, Z);
  respiradero(29.0, 30.4, Z);

  // ---------- balcony stack ----------
  caja(20.2, 22.6, 0, 1.6, 0, 2, 'ladrillo', LAD);
  caja(22.3, 22.6, 1.6, 9.2, 0, 2, 'ladrillo', LAD);
  caja(20.2, 22.6, 8.9, EAVE, 0, 2, 'ladrillo', LAD);
  for (const y of [4.1, 6.65]) caja(20.2, 22.3, y - 0.3, y, 0, 2, 'ladrillo', LAD2);
  for (const y of [1.6, 4.1, 6.65]) {
    v('frente', 20.5, 22.0, y, y + 2.05, 2, 2, 1);
    baranda('frente', 20.2, 22.3, y, 0.1, { alto: 0.9, color: OSC, cada: 0.16 });
  }

  // ---------- left block facade ----------
  grande('frente', 17.9, 19.3, 0);
  bajante(17.2, 0, 9.3, 0);
  grande('frente', 14.5, 16.4, 0);
  angosta('frente', 12.5, 12.95, 0);
  angosta('frente', 10.9, 11.32, 0);
  pilastra(13.2, 0);
  pilastra(10.6, 0);
  caja(10.48, 13.32, 8.95, 9.2, -0.15, 0.05, 'ladrillo', LAD);
  caja(10.48, 13.32, 2.18, 2.34, -0.17, 0.05, 'ladrillo', LAD2);
  // semi-basement opening
  caja(11.9, 16.6, 0.1, 1.35, -0.03, 0.05, 'liso', 0x2a1c17);
  caja(11.8, 16.7, 1.35, 1.5, -0.12, 0.05, 'ladrillo', LAD2);
  respiradero(18.0, 19.3, 0);
  // entrance and stair windows
  caja(7.2, 7.4, 0, 2.6, -0.3, 0.05, 'ladrillo', LAD2);
  caja(9.2, 9.4, 0, 2.6, -0.3, 0.05, 'ladrillo', LAD2);
  caja(7.1, 9.5, 2.6, 2.8, -0.6, 0.05, 'concreto', CONC);
  v('frente', 7.5, 9.1, 0.05, 2.45, 0, 2, 2);
  v('frente', 7.6, 9.0, 3.7, 5.1, 0, 1, 1);
  v('frente', 7.6, 9.0, 6.15, 7.45, 0, 1, 1);
  grande('frente', 4.2, 5.8, 0);
  angosta('frente', 1.9, 2.32, 0);
  respiradero(4.3, 5.6, 0);
  bajante(6.6, 0, 9.3, 0);
  bajante(0.35, 0, 9.3, 0);

  // ---------- side faces of the front wing ----------
  for (const f of PISOS) {
    v('der', 1.9, 2.6, f[1] - 0.5, f[1], 45.3);
    v('der', 3.9, 4.35, f[0], f[1], 45.3, 1, 2);
    v('fondo', 44.5, 45.0, f[0], f[1], 9, 1, 2);
    v('izq', 2.2, 2.65, f[0], f[1], 0.2, 1, 2);
    v('izq', 5.0, 6.5, f[0], f[1], 0.2, 2, 1);
    v('izq', 8.8, 9.25, f[0], f[1], 0.2, 1, 2);
  }

  // courtyard side of the front wing
  for (const x of [2.5, 6.6]) grande('fondo', x, x + 1.6, 11.5);
  for (const x of [19, 23, 27, 34.5, 38.5, 41.8]) grande('fondo', x, x + 1.6, 11.5);
  for (const x of [21.5, 25.5, 29.8, 32.8, 37]) angosta('fondo', x, x + 0.45, 11.5);

  // ---------- connecting wing ----------
  caja(10, 17, 0, EAVE, 11.5, 24.8, 'ladrillo', LAD);
  cuad([9.8, EAVE, 11.4], [13.5, 10.8, 8.0], [13.5, 10.8, 29.6], [9.8, EAVE, 24.9], 'liso', TEJA);
  cuad([17.2, EAVE, 11.4], [13.5, 10.8, 8.0], [13.5, 10.8, 29.6], [17.2, EAVE, 24.9], 'liso', TEJA);
  caja(9.8, 10.02, 9.2, 9.42, 11.5, 24.8, 'metal', OSC);
  caja(16.98, 17.2, 9.2, 9.42, 11.5, 24.8, 'metal', OSC);
  for (const z of [13.5, 17.4, 21.4]) {
    grande('izq', z, z + 1.5, 10);
    grande('der', z, z + 1.5, 17);
  }

  // ---------- rear wing ----------
  const B0 = 24.8, B1 = 35.2;
  caja(16, 45.3, 0, EAVE, B0, B1, 'ladrillo', LAD);
  caja(10, 16, 0, EAVE, B0, 29.8, 'ladrillo', LAD);
  tejado(16, 45.3, B0, 30.6, B1, EAVE, RIDGE);
  // low hip closing the corner behind the connecting wing
  cuad([10, EAVE, 29.8], [16, EAVE, 29.8], [13.5, 10.8, 29.6], [10, EAVE, 29.7], 'ladrillo', LAD);
  techo(10, 16, B0, 29.8, 9.42, 'liso', TEJA);
  borde(45.33, B0 - 0.2, EAVE, 30.6, RIDGE);
  borde(45.33, 30.6, RIDGE, B1 + 0.2, EAVE);
  // attics of the rear wing
  for (const x of [21, 34]) {
    caja(x, x + 6, 9.4, 11.7, 27.3, 33, 'ladrillo', LAD2);
    tejado(x, x + 6, 27.3, 30.6, 33, 11.7, 12.6);
    v('frente', x + 0.6, x + 2.4, 10.5, 11.3, 27.3, 2, 1);
    v('frente', x + 3.8, x + 5.2, 10.5, 11.3, 27.3, 2, 1);
  }
  // courtyard facade with projecting brick balconies
  for (const x of [18.5, 23, 27.5, 35, 42.6]) grande('frente', x, x + 1.6, B0);
  for (const x of [21.4, 25.8, 30.2, 33.6]) angosta('frente', x, x + 0.45, B0);
  for (const y of [1.6, 4.1, 6.65]) {
    caja(38.4, 41.2, y - 0.2, y, B0 - 1.1, B0, 'ladrillo', LAD2);
    v('frente', 38.9, 40.7, y, y + 2.05, B0, 2, 1);
    baranda('frente', 38.4, 41.2, y, B0 - 1.05, { alto: 0.9, color: OSC, cada: 0.2 });
    baranda('der', B0 - 1.05, B0, y, 41.15, { alto: 0.9, color: OSC, cada: 0.2 });
    baranda('izq', B0 - 1.05, B0, y, 38.45, { alto: 0.9, color: OSC, cada: 0.2 });
  }
  for (const x of [22.6, 32.4, 37.4]) bajante(x, 0, 9.3, B0);
  // gable end towards the park
  for (const f of PISOS) {
    v('der', 27.4, 27.85, f[0], f[1], 45.3, 1, 2);
    v('der', 28.8, 29.4, f[1] - 0.45, f[1], 45.3);
    v('der', 31.9, 32.35, f[0], f[1], 45.3, 1, 2);
  }
  caja(45.28, 45.38, 0, 9.3, 34.95, 35.05, 'metal', OSC);
  // back facade
  for (const x of [17.5, 22, 26.5, 32, 36.5, 41.5]) grande('fondo', x, x + 1.6, B1);
  for (const x of [20.3, 24.8, 30, 35, 39.8]) angosta('fondo', x, x + 0.45, B1);
  grande('izq', 31.5, 33, 16);

  // ---------- rooftop details ----------
  caja(30.2, 30.7, 11.8, 12.9, 5.2, 5.7, 'ladrillo', LAD2);
  caja(30.12, 30.78, 12.9, 13.0, 5.12, 5.78, 'concreto', CONC);
  caja(20.0, 20.6, 10.2, 12.0, 5.2, 5.8, 'ladrillo', LAD2);
  caja(28.5, 29.1, 10.4, 12.0, 28.5, 29.1, 'ladrillo', LAD2);
  const antena = (x, z, y0, y1) => {
    caja(x - 0.025, x + 0.025, y0, y1, z - 0.025, z + 0.025, 'metal', 0x4a4a4c);
    for (let i = 0; i < 5; i++) {
      const w = 0.18 + 0.07 * (i % 3), y = y1 - 0.15 - i * 0.22;
      caja(x - w, x + w, y, y + 0.025, z - 0.015, z + 0.015, 'metal', 0x4a4a4c);
    }
  };
  antena(38.6, 4.2, 11.8, 14.1);
  antena(24.3, 3.5, 9.9, 12.3);
}

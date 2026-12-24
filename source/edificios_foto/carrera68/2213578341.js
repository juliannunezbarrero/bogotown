export const medidas = { ancho: 17.0, fondo: 34.7, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xd3262b, GRIS = 0x73767a, GRISCOL = 0x8d9092, CLARO = 0xd9dbdc;
  const SOF = 0xa3a7aa, OSC = 0x34383c, BLANCO = 0xeeeeec, AMAR = 0xe3c22e;
  const yS = 4.7, yR = 5.2, yT = 5.85;

  // ---------- L-shaped canopy: outer edge and inset red band ----------
  const O = [[0.1,0],[8.1,0],[8.4,25.1],[15.3,24.9],[17,30.9],[17,34.7],[0,34.7]];
  const I = [[0.55,0.45],[7.66,0.45],[7.95,25.56],[14.96,25.35],[16.55,30.96],[16.55,34.25],[0.45,34.25]];

  // solid core
  caja(0.6, 7.6, yS + 0.02, yT - 0.03, 0.5, 34.2, 'liso', GRIS);
  caja(7.6, 14.9, yS + 0.02, yT - 0.03, 25.65, 34.2, 'liso', GRIS);
  caja(14.9, 16.5, yS + 0.02, yT - 0.03, 31.0, 34.2, 'liso', GRIS);

  for (let i = 0; i < O.length; i++) {
    const j = (i + 1) % O.length;
    const a = O[i], b = O[j], c = I[i], d = I[j];
    // thin light trim on the outermost edge
    cuad([a[0], yT - 0.07, a[1]], [b[0], yT - 0.07, b[1]], [b[0], yT, b[1]], [a[0], yT, a[1]], 'metal', 0xa9acae);
    // grey fascia, flaring outward toward the top
    cuad([c[0], yR, c[1]], [d[0], yR, d[1]], [b[0], yT - 0.07, b[1]], [a[0], yT - 0.07, a[1]], 'metal', GRIS);
    // red band
    cuad([c[0], yS, c[1]], [d[0], yS, d[1]], [d[0], yR, d[1]], [c[0], yR, c[1]], 'liso', ROJO);
  }

  const cubrir = (P, y, mat, col) => {
    const p = (k) => [P[k][0], y, P[k][1]];
    const izq = [P[6][0], y, P[2][1]];
    const med = [P[3][0], y, P[5][1]];
    const esq = [P[2][0], y, P[5][1]];
    cuad(p(0), p(1), p(2), izq, mat, col);
    cuad(izq, p(2), esq, p(6), mat, col);
    cuad(p(2), p(3), med, esq, mat, col);
    cuad(p(3), p(4), p(5), med, mat, col);
  };
  cubrir(I, yS, 'metal', SOF);
  cubrir(O, yT, 'metal', 0xb9bdbf);

  // low white upstand set back on the roof
  const y0 = yT - 0.04, y1 = 6.05;
  caja(0.8, 7.5, y0, y1, 0.8, 0.95, 'liso', BLANCO);
  caja(0.8, 0.95, y0, y1, 0.95, 34.0, 'liso', BLANCO);
  caja(7.35, 7.5, y0, y1, 0.95, 26.1, 'liso', BLANCO);
  caja(7.35, 14.6, y0, y1, 25.95, 26.1, 'liso', BLANCO);
  caja(0.95, 16.2, y0, y1, 33.85, 34.0, 'liso', BLANCO);
  cuad([14.6, y0, 26.1], [16.2, y0, 31.5], [16.2, y1, 31.5], [14.6, y1, 26.1], 'liso', BLANCO);
  cuad([16.2, y0, 31.5], [16.2, y0, 34.0], [16.2, y1, 34.0], [16.2, y1, 31.5], 'liso', BLANCO);

  // roof sheet ribs
  for (let z = 2.2; z < 33.5; z += 1.5) {
    caja(0.95, 7.35, yT - 0.02, yT + 0.05, z, z + 0.06, 'metal', 0xa2a6a9);
  }
  for (let x = 8.6; x < 14.5; x += 1.5) {
    caja(x, x + 0.06, yT - 0.02, yT + 0.05, 26.1, 33.85, 'metal', 0xa2a6a9);
  }

  // soffit joints and recessed-style lamps
  for (let z = 2.5; z < 34; z += 2) {
    caja(0.6, 7.6, yS - 0.02, yS + 0.03, z, z + 0.04, 'metal', 0x858a8e);
  }
  for (let x = 9; x < 14.9; x += 2) {
    caja(x, x + 0.04, yS - 0.02, yS + 0.03, 25.7, 34.1, 'metal', 0x858a8e);
  }
  for (let k = 0; k < 8; k++) {
    const z = 2.8 + k * 4;
    caja(1.9, 2.4, yS - 0.05, yS + 0.03, z, z + 0.5, 'liso', 0xf7f7ef);
    caja(5.9, 6.4, yS - 0.05, yS + 0.03, z, z + 0.5, 'liso', 0xf7f7ef);
  }
  for (const x of [9.8, 13.6]) {
    for (const z of [27.4, 31.4]) {
      caja(x, x + 0.5, yS - 0.05, yS + 0.03, z, z + 0.5, 'liso', 0xf7f7ef);
    }
  }

  // Terpel sign on the front fascia
  caja(2.3, 5.1, 5.2, 5.78, 0.04, 0.55, 'liso', ROJO);
  aviso('frente', 2.85, 5.0, 5.24, 5.74, 0.025, 'terpel', {fondo: ROJO, tinta: 0xffffff});
  caja(2.42, 2.8, 5.31, 5.69, 0.01, 0.06, 'liso', 0xf2b632);
  caja(2.53, 2.69, 5.42, 5.58, 0.0, 0.03, 'liso', BLANCO);

  // ---------- columns with red blades and winged signs ----------
  const columna = (cx, cz) => {
    const a = cx - 0.38, b = cx + 0.38, f = cz - 0.27, t = cz + 0.27;
    caja(a, b, 0, yS + 0.05, f, t, 'metal', GRISCOL);
    caja(a - 0.05, b + 0.05, 0, 0.35, f - 0.05, t + 0.05, 'liso', 0x5b5f62);
    for (const z of [f - 0.015, t + 0.015]) {
      cuad([b - 0.08, 2.3, z], [b, 2.3, z], [b, 3.4, z], [cx + 0.08, 3.4, z], 'liso', ROJO);
      cuad([cx + 0.08, 3.4, z], [b, 3.4, z], [b, yS, z], [cx - 0.16, yS, z], 'liso', ROJO);
      cuad([cx - 0.05, 3.55, z - (z < cz ? 0.01 : -0.01)], [b, 3.15, z - (z < cz ? 0.01 : -0.01)],
           [b, 3.25, z - (z < cz ? 0.01 : -0.01)], [cx - 0.08, 3.67, z - (z < cz ? 0.01 : -0.01)], 'liso', CLARO);
    }
    pano('der', f, t, 2.3, yS, b + 0.015, 'liso', ROJO);
  };

  const ala = (cx, cz) => {
    const r = cx - 0.34, l = cx - 1.75;
    const f = cz - 0.12, t = cz + 0.12;
    for (const z of [f, t]) {
      cuad([l + 0.3, 3.15, z], [r, 2.95, z], [r, 3.9, z], [l, 3.9, z], 'metal', 0x777b7f);
      const e = z < cz ? z - 0.012 : z + 0.012;
      cuad([l + 0.3, 3.15, e], [r, 2.95, e], [r, 3.13, e], [l + 0.23, 3.3, e], 'liso', ROJO);
    }
    cuad([l, 3.9, f], [r, 3.9, f], [r, 3.9, t], [l, 3.9, t], 'metal', GRISCOL);
    cuad([l + 0.3, 3.15, f], [r, 2.95, f], [r, 2.95, t], [l + 0.3, 3.15, t], 'liso', ROJO);
    cuad([l + 0.3, 3.15, f], [l, 3.9, f], [l, 3.9, t], [l + 0.3, 3.15, t], 'metal', GRISCOL);
    aviso('frente', l + 0.25, r - 0.08, 3.37, 3.8, f - 0.02, 'terpel', {fondo: 0x777b7f, tinta: 0xe5352f});
    aviso('fondo', l + 0.25, r - 0.08, 3.37, 3.8, t + 0.02, 'terpel', {fondo: 0x777b7f, tinta: 0xe5352f});
  };

  // ---------- dispensers ----------
  const surtidor = (x0, cz) => {
    const x1 = x0 + 1.05, f = cz - 0.34, t = cz + 0.34;
    caja(x0, x1, 0.15, 2.15, f, t, 'metal', 0x62676b);
    caja(x0 - 0.05, x1 + 0.05, 2.15, 2.4, f - 0.05, t + 0.05, 'liso', ROJO);
    for (const [cara, p] of [['frente', f], ['fondo', t]]) {
      const s = cara === 'frente' ? -1 : 1;
      ventana(cara, x0 + 0.1, x1 - 0.1, 1.3, 2.05, p, {vidrio: 0x26323a, marco: 0xb9bdbf, grosor: 0.05, saliente: 0.04, ny: 2});
      ventana(cara, x0 + 0.1, x1 - 0.1, 0.35, 1.0, p, {vidrio: 0x2d363c, marco: 0x4a4e52, grosor: 0.05, saliente: 0.04});
      pano(cara, x0 + 0.05, x1 - 0.05, 1.06, 1.24, p + s * 0.02, 'liso', BLANCO);
      // nozzles
      const q = p + s * 0.13;
      for (let k = 0; k < 3; k++) {
        const x = x0 + 0.2 + k * 0.28;
        caja(x, x + 0.09, 0.95, 1.28, Math.min(p, q), Math.max(p, q), 'liso', [0x1d1f21, ROJO, 0x2f8f46][k]);
      }
    }
    // hose at the outer sides
    caja(x0 - 0.07, x0 + 0.01, 0.5, 2.1, cz - 0.05, cz + 0.05, 'liso', 0x1d1f21);
    caja(x1 - 0.01, x1 + 0.07, 0.5, 2.1, cz - 0.05, cz + 0.05, 'liso', 0x1d1f21);
  };

  const cx = 4.1;
  const filas = [4.5, 12.5, 20.5, 28.5];
  filas.forEach((z, i) => {
    // raised island
    caja(0.9, 7.3, 0, 0.17, z - 0.62, z + 0.62, 'concreto', 0xaaa9a3);
    caja(0.86, 0.96, 0, 0.18, z - 0.64, z + 0.64, 'liso', AMAR);
    caja(7.24, 7.34, 0, 0.18, z - 0.64, z + 0.64, 'liso', AMAR);
    columna(cx, z);
    ala(cx, z);
    surtidor(2.0, z);
    surtidor(5.0, z);
    // guard posts
    for (const x of [1.1, 6.95]) {
      for (const d of [-0.42, 0.42]) {
        caja(x, x + 0.14, 0.1, 1.0, z + d - 0.07, z + d + 0.07, 'metal', AMAR);
        caja(x - 0.005, x + 0.145, 0.65, 0.78, z + d - 0.075, z + d + 0.075, 'liso', OSC);
      }
    }
    // advertising panel at the right end of the island
    if (i < 3) {
      const col = [0x5d9bd0, 0xd8e4ee, 0x2d55a5][i];
      caja(6.25, 6.88, 0.15, 1.85, z - 0.2, z - 0.1, 'liso', col);
      pano('frente', 6.3, 6.83, 0.25, 0.6, z - 0.215, 'liso', BLANCO);
      pano('frente', 6.3, 6.83, 1.5, 1.75, z - 0.215, 'liso', i === 1 ? 0x2d55a5 : BLANCO);
    }
  });

  // support of the rear right wing
  caja(12.5, 14.5, 0, 0.17, 32.0, 33.2, 'concreto', 0xaaa9a3);
  columna(13.5, 32.6);
}

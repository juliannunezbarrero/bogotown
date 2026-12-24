export const medidas = { ancho: 17.6, fondo: 34, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.6, D = 15;
  const CREMA = 0xcfc5a8, CREMA2 = 0xd8cfb4, OCRE = 0xa87442, LAD = 0x8a4f3a;
  const GRIS = 0x8d8a84, MARCO = 0xd9d6cc, OSC = 0x2b2d2f, VID = 0x4d5a62, CORT = 0x9aa3a5;
  const finW = 0.7, bw = (W - 2 * finW) / 4;
  const zb = [0, 0.35, 0.35, 0];           // gentle concave curve of the facade
  const sill = [4.7, 7.35, 10.0, 12.65], wh = 1.6;
  const yLow = 3.5, yRoof = 14.9, yTop = 15.4;

  // ---- Main volumes ----
  caja(0, W, 0, yLow, 2.3, D, 'liso', CREMA);
  for (let b = 0; b < 4; b++) {
    const x0 = b === 0 ? 0 : finW + b * bw;
    const x1 = b === 3 ? W : finW + (b + 1) * bw;
    caja(x0, x1, yLow, yRoof, zb[b], D, 'liso', CREMA);
    pano('frente', x0, x1, 0, 0.5, 2.28, 'concreto', GRIS);
  }

  // ---- Brick end walls ----
  caja(0, finW, 0, 15.6, -0.6, 2.4, 'ladrillo', LAD);
  caja(W - finW, W, 0, 15.6, -0.6, 2.4, 'ladrillo', LAD);

  // ---- Upper floors: ochre bands and paired windows ----
  for (let b = 0; b < 4; b++) {
    const x0 = finW + b * bw, x1 = x0 + bw, z = zb[b];
    const a = x0 + (b === 0 ? 0.08 : 0.3), c = x1 - (b === 3 ? 0.08 : 0.3);
    const L = c - a, gap = 0.3;
    const small = (L - gap) * 0.38, big = (L - gap) * 0.62;
    const narrowFirst = b % 2 === 0;
    for (let f = 0; f < 4; f++) {
      const y0 = sill[f], y1 = y0 + wh;
      if (f > 0) caja(x0, x1, y0 - 1.05, y0, z - 0.07, z + 0.02, 'liso', OCRE);
      caja(a, c, y0 - 0.07, y0, z - 0.13, z + 0.02, 'liso', CREMA2);
      const w1 = narrowFirst ? small : big;
      const g1 = (b * 3 + f * 2) % 5 < 2 ? CORT : VID;
      const g2 = (b + f * 3) % 4 === 1 ? CORT : VID;
      ventana('frente', a, a + w1, y0, y1, z, {vidrio: g1, marco: MARCO, nx: narrowFirst ? 2 : 3, ny: 1});
      ventana('frente', a + w1 + gap, c, y0, y1, z, {vidrio: g2, marco: MARCO, nx: narrowFirst ? 3 : 2, ny: 1});
    }
    // cream beam over the ground floor and top fascia
    caja(x0, x1, yLow, 4.55, z - 0.1, z + 0.02, 'liso', CREMA2);
    caja(x0, x1, 14.3, yTop, z - 0.1, z + 0.2, 'liso', CREMA2);
    caja(x0, x1, yTop, yTop + 0.07, z - 0.16, z + 0.25, 'liso', 0xb3aa92);
  }

  // ---- Cream pilasters, brick columns beneath ----
  for (let i = 1; i < 4; i++) {
    const x = finW + i * bw, z = i === 2 ? 0.35 : 0;
    caja(x - 0.25, x + 0.25, yLow, yTop, z - 0.25, 0.6, 'liso', CREMA2);
    caja(x - 0.28, x + 0.28, 0, yLow, z - 0.2, 0.55, 'ladrillo', LAD);
  }

  // ---- Raised arcade floor, steps and railings ----
  caja(finW, W - finW, 0, 0.5, 1.1, 2.3, 'concreto', GRIS);
  for (let b = 0; b < 4; b++) {
    const x0 = finW + b * bw + (b ? 0.28 : 0), x1 = finW + (b + 1) * bw - (b < 3 ? 0.28 : 0);
    const stair = b === 0 || b === 2;
    const s0 = stair ? x0 + 1.5 : x0;
    if (stair) {
      caja(s0, x1, 0, 0.17, 0.2, 1.1, 'concreto', 0xa5a199);
      caja(s0, x1, 0.17, 0.34, 0.65, 1.1, 'concreto', 0xa5a199);
      caja(x0, s0, 0, 0.5, 0.6, 1.1, 'concreto', 0xb5ad98);
      baranda('frente', x0, s0, 0.5, 0.65, {alto: 0.9, color: OSC, cada: 0.25});
      baranda('der', 0.65, 1.8, 0.5, s0 - 0.04, {alto: 0.9, color: OSC, cada: 0.25});
    } else {
      caja(x0, x1, 0, 0.25, 0.6, 1.1, 'concreto', 0xa5a199);
    }
  }

  // ---- Recessed shopfronts ----
  for (let b = 0; b < 4; b++) {
    const x0 = finW + b * bw + 0.15, x1 = finW + (b + 1) * bw - 0.15;
    const p = 2.3, d = 1.1;
    if (b === 0 || b === 2) {
      ventana('frente', x0, x1 - d - 0.12, 0.85, 3.0, p, {vidrio: 0x2f393e, marco: OSC, nx: 3, ny: 1});
      ventana('frente', x1 - d, x1, 0.5, 3.0, p, {vidrio: 0x27302f, marco: 0x4a4038, nx: 2, ny: 1});
    } else {
      ventana('frente', x0, x0 + d, 0.5, 3.0, p, {vidrio: 0x2c383c, marco: OSC, nx: 2, ny: 1});
      ventana('frente', x0 + d + 0.12, x1, 0.75, 3.0, p, {vidrio: 0x36474d, marco: b === 1 ? 0x2a7f9c : OSC, nx: 3, ny: 1});
    }
  }

  // ---- Signs hanging from the beam ----
  {
    const x0 = finW + bw + 0.28, x1 = finW + 2 * bw - 0.28, xm = x0 + 1.15;
    caja(x0, x1, 2.95, 3.55, 0.3, 0.5, 'liso', 0x1487a5);
    aviso('frente', x0, xm, 2.97, 3.53, 0.28, 'Cafam', {fondo: 0x17529b, tinta: 0xffffff});
    aviso('frente', xm, x1, 2.97, 3.53, 0.28, 'Droguería', {fondo: 0x1487a5, tinta: 0xffffff});
    const v0 = finW + 3 * bw + 0.28, v1 = W - finW;
    caja(v0, v1, 2.95, 3.55, 0.05, 0.25, 'liso', 0x33363c);
    aviso('frente', v0 + 0.05, v1 - 0.05, 2.97, 3.53, 0.03, 'VETERINARIA', {fondo: 0x33363c, tinta: 0xe8e8e8});
  }

  // ---- Side party walls: subtle floor bands ----
  for (let f = 0; f < 4; f++) {
    const y = sill[f] - 0.65;
    pano('izq', 2.4, D, y, y + 0.25, -0.0 + 0, 'concreto', 0xb8af96);
    pano('der', 2.4, D, y, y + 0.25, W, 'concreto', 0xb8af96);
  }

  // ---- Back facade ----
  for (let f = 0; f < 4; f++) {
    if (f > 0) caja(0.3, W - 0.3, sill[f] - 1.05, sill[f] - 0.1, D - 0.02, D + 0.05, 'liso', OCRE);
    rejilla(0.5, W - 0.5, sill[f], sill[f] + 1.5, 8, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, i % 4 === 1 ? y0 + 0.5 : y0, y1, D, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.3, margenY: 0});
  }
  // low rear annex
  caja(4.5, 13.1, 0, 3.2, D, 24, 'liso', 0xbfb59a);
  techo(4.5, 13.1, D, 24, 3.22, 'concreto', 0x85817a);
  rejilla(4.8, 12.8, 1.0, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});

  // ---- Roof ----
  techo(0.2, W - 0.2, 0.6, D - 0.2, yRoof + 0.02, 'concreto', 0x7f7c76);
  caja(0, 0.2, yRoof, yTop, 2.4, D, 'liso', CREMA);
  caja(W - 0.2, W, yRoof, yTop, 2.4, D, 'liso', CREMA);
  caja(0.2, W - 0.2, yRoof, yTop, D - 0.2, D, 'liso', CREMA);
  caja(7.2, 10.4, yRoof, 17.1, 8.5, 12.5, 'liso', CREMA);
  caja(7.05, 10.55, 17.1, 17.25, 8.35, 12.65, 'concreto', 0x8c8880);
  pano('frente', 8.3, 9.2, yRoof + 0.02, 16.9, 8.48, 'metal', 0x5b5e60);

  // TV antennas on the roof edge
  for (const x of [3.6, 11.6]) {
    caja(x - 0.025, x + 0.025, yRoof, 16.9, 1.2, 1.25, 'metal', 0x777777);
    caja(x - 0.6, x + 0.6, 16.7, 16.74, 1.2, 1.25, 'metal', 0x777777);
    for (let k = 0; k < 5; k++) {
      const q = x - 0.5 + k * 0.25;
      caja(q - 0.012, q + 0.012, 16.71, 16.735, 0.95, 1.5, 'metal', 0x777777);
    }
  }
}

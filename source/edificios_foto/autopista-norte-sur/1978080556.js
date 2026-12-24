export const medidas = { ancho: 10.9, fondo: 23.4, alto: 18.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.9, ZB = 19, ZG = 0.36;
  const GRIS = 0x9b9fa1, JUNTA = 0x858a8d, LATERAL = 0xb4b5b2, OSCURO = 0x24282c;
  const NEGRO = 0x1b1d20, BLANCO = 0xe4e5e2, MARCO = 0x1d2a3c;
  const yBajo = 3.2, yTecho = 16.0, yTop = 16.6;
  const gx0 = 0.75, gx1 = 10.3, gy0 = 3.95, gy1 = 15.4;

  // ---------- Main volumes ----------
  caja(0, W, yBajo, yTecho, ZG, ZB, 'concreto', LATERAL);
  caja(0, W, 0, yBajo, 5.5, ZB, 'concreto', 0xa9aaa7);
  caja(0, W, 0, 6.3, ZB, 23.4, 'concreto', 0xa8a7a2);
  techo(0.2, W - 0.2, ZG, ZB - 0.2, yTecho + 0.02, 'concreto', 0x77797a);
  techo(0.1, W - 0.1, ZB, 23.3, 6.32, 'concreto', 0x7d7d7a);
  // parapets
  caja(0, 0.2, yTecho, yTop, 0.35, ZB, 'concreto', LATERAL);
  caja(W - 0.2, W, yTecho, yTop, 0.35, ZB, 'concreto', LATERAL);
  caja(0.2, W - 0.2, yTecho, yTop, ZB - 0.2, ZB, 'concreto', LATERAL);
  // stair and lift core, set back
  caja(3.6, 7.2, yTecho, 18.0, 10.5, 14.5, 'concreto', 0xa7a9a8);
  caja(3.5, 7.3, 18.0, 18.1, 10.4, 14.6, 'metal', 0x85898b);
  pano('frente', 4.2, 5.1, yTecho + 0.05, 17.8, 10.48, 'metal', 0x565d62);
  caja(8, 9.3, yTecho, 16.9, 12, 13.3, 'metal', 0xa8adb0);

  // ---------- Projecting tiled frame ----------
  caja(0, gx0, yBajo, yTop, 0, ZG, 'liso', GRIS);
  caja(gx1, W, yBajo, yTop, 0, ZG, 'liso', GRIS);
  caja(gx0, gx1, gy1, yTop, 0, ZG, 'liso', GRIS);
  caja(gx0, gx1, yBajo, gy0, 0, ZG, 'liso', GRIS);
  caja(0, W, yTop - 0.02, yTop + 0.05, 0, 0.42, 'metal', 0xb9bdbf);

  // tile joints
  const t = 0.012, pj = -0.008;
  for (let y = yBajo + 0.3; y < yTop - 0.1; y += 0.3) {
    if (y < gy0 - 0.05 || y > gy1 + 0.05) {
      pano('frente', 0, W, y, y + t, pj, 'liso', JUNTA);
    } else {
      pano('frente', 0, gx0, y, y + t, pj, 'liso', JUNTA);
      pano('frente', gx1, W, y, y + t, pj, 'liso', JUNTA);
    }
    pano('izq', 0, ZG, y, y + t, -0.0 + 0.0, 'liso', JUNTA);
  }
  for (let x = 0.3; x < W - 0.1; x += 0.3) {
    if (x < gx0 - 0.04 || x > gx1 + 0.04) {
      pano('frente', x, x + t, yBajo, yTop, pj, 'liso', JUNTA);
    } else {
      pano('frente', x, x + t, yBajo, gy0, pj, 'liso', JUNTA);
      pano('frente', x, x + t, gy1, yTop, pj, 'liso', JUNTA);
    }
  }

  // ---------- Curtain wall: 6 bays, 4 storeys ----------
  const nCol = 6, nPiso = 4;
  const cw = (gx1 - gx0) / nCol, ph = (gy1 - gy0) / nPiso;
  const cortes = [0, 0.45, 1.08, 1.98, ph];
  const azules = [0x2c4d7c, 0x315688, 0x294871, 0x35598a];
  const zv = ZG - 0.02;
  for (let f = 0; f < nPiso; f++) {
    for (let r = 0; r < 4; r++) {
      const y0 = gy0 + f * ph + cortes[r], y1 = gy0 + f * ph + cortes[r + 1];
      for (let c = 0; c < nCol; c++) {
        const col = r === 0 ? 0x243f66 : azules[(c * 3 + f * 2 + r) % 4];
        pano('frente', gx0 + c * cw, gx0 + (c + 1) * cw, y0, y1, zv, 'vidrio', col);
      }
      if (r > 0 || f > 0) {
        caja(gx0, gx1, y0 - 0.014, y0 + 0.014, zv - 0.025, ZG, 'metal', MARCO);
      }
    }
  }
  for (let c = 0; c <= nCol; c++) {
    const x = Math.min(gx1 - 0.02, Math.max(gx0 + 0.02, gx0 + c * cw));
    caja(x - 0.018, x + 0.018, gy0, gy1, zv - 0.03, ZG, 'metal', MARCO);
  }

  // open top-hung sashes [bay, storey]
  const abiertas = [[1, 0], [1, 2], [1, 3], [4, 2], [4, 3], [5, 3]];
  for (const [c, f] of abiertas) {
    const x0 = gx0 + c * cw + 0.03, x1 = gx0 + (c + 1) * cw - 0.03;
    const yb = gy0 + f * ph + cortes[1], yt = gy0 + f * ph + cortes[2];
    const zt = zv - 0.03, zo = zv - 0.42, yo = yb + 0.13;
    pano('frente', x0, x1, yb + 0.02, yt - 0.02, zv - 0.012, 'liso', 0x101a29);
    cuad([x0, yt, zt], [x1, yt, zt], [x1, yo, zo], [x0, yo, zo], 'vidrio', 0x6f90b5);
    caja(x0, x1, yo - 0.025, yo + 0.015, zo - 0.015, zo + 0.02, 'metal', 0x2b3643);
    caja(x0, x1, yt - 0.02, yt + 0.02, zt - 0.02, ZG, 'metal', 0x2b3643);
    for (const x of [x0, x1 - 0.03]) {
      cuad([x, yt, zt], [x + 0.03, yt, zt], [x + 0.03, yo, zo - 0.01], [x, yo, zo - 0.01], 'metal', 0x2b3643);
      cuad([x, yb + 0.1, zv], [x, yb + 0.14, zv], [x, yo + 0.03, zo], [x, yo - 0.01, zo], 'metal', 0x4b545c);
    }
  }

  // ---------- Sign and logo on the upper band ----------
  aviso('frente', 3.35, 8.35, 15.65, 16.3, -0.03, 'clinica Coberfines 106', { fondo: GRIS, tinta: 0x3b4146 });
  const lx = 2.95, ly = 15.98, lz = -0.04;
  cuad([lx - 0.32, ly + 0.3, lz], [lx - 0.02, ly + 0.2, lz], [lx, ly - 0.05, lz], [lx - 0.25, ly, lz], 'liso', 0x7d9a45);
  cuad([lx + 0.02, ly + 0.12, lz], [lx + 0.3, ly + 0.22, lz], [lx + 0.24, ly - 0.05, lz], [lx, ly - 0.08, lz], 'liso', 0x4f6f3a);
  cuad([lx - 0.25, ly - 0.06, lz], [lx, ly - 0.1, lz], [lx + 0.28, ly - 0.32, lz], [lx - 0.1, ly - 0.3, lz], 'liso', 0x5f7f3c);

  // ---------- Recessed ground floor ----------
  caja(0, 0.3, 0, yBajo, 0.3, 5.5, 'concreto', 0xa3a5a4);
  caja(W - 0.3, W, 0, yBajo, 0.3, 5.5, 'concreto', 0xa3a5a4);
  caja(0.3, W - 0.3, 2.95, yBajo, 0.4, 5.5, 'liso', OSCURO);
  for (const x of [3.7, 7.3]) caja(x, x + 0.4, 0, yBajo, 1.2, 1.6, 'concreto', 0x8c8f90);
  pano('frente', 0.3, W - 0.3, 0, 2.95, 5.48, 'liso', 0x4b4f52);
  // white service enclosure on the left
  caja(0.3, 3.5, 0, 2.45, 3.2, 5.5, 'liso', 0xdcdeda);
  for (let i = 0; i < 3; i++) {
    const x = 0.5 + i * 0.98;
    pano('frente', x, x + 0.88, 0.1, 2.25, 3.18, 'metal', 0xc8ccca);
    pano('frente', x + 0.34, x + 0.54, 1.5, 1.7, 3.165, 'liso', 0xc23a36);
  }
  // entrance glazing
  ventana('frente', 4.4, 7.0, 0.05, 2.6, 5.46, { vidrio: 0x33414b, marco: 0x202326, nx: 3, ny: 1 });
  ventana('frente', 7.7, 10.3, 0.9, 2.6, 5.46, { vidrio: 0x33414b, marco: 0x202326, nx: 2, ny: 1 });
  aviso('frente', 5.0, 6.3, 2.98, 3.17, 0.38, '107-88', { fondo: 0x24282c, tinta: 0xe8e8e8 });

  // ---------- Black slatted gate ----------
  const rx1 = 8.75, rh = 2.65;
  for (const x of [0, 2.85, 5.75, rx1 - 0.1]) caja(x, x + 0.1, 0, rh + 0.08, 0.08, 0.2, 'metal', NEGRO);
  for (let i = 0; i < 20; i++) {
    const y = 0.1 + i * 0.13;
    caja(0.05, rx1 - 0.05, y, y + 0.075, 0.11, 0.15, 'metal', NEGRO);
  }
  for (const x of [1.45, 4.35, 7.2]) caja(x, x + 0.05, 0.05, rh, 0.14, 0.18, 'metal', NEGRO);
  // tie fence and frame together under the overhang
  caja(0, 0.12, 0, yBajo, 0.08, 0.32, 'metal', NEGRO);
  caja(rx1 - 0.1, rx1 + 0.04, 0, yBajo, 0.08, 0.22, 'metal', NEGRO);

  // ---------- White barred gate on the right ----------
  caja(rx1 + 0.04, W, 0.12, 0.2, 0.1, 0.17, 'metal', BLANCO);
  caja(rx1 + 0.04, W, 2.45, 2.53, 0.1, 0.17, 'metal', BLANCO);
  for (let i = 0; i < 15; i++) {
    const x = rx1 + 0.08 + i * 0.142;
    if (x + 0.055 <= W) caja(x, x + 0.055, 0, 2.72, 0.09, 0.15, 'metal', BLANCO);
  }
  caja(W - 0.1, W, 0, yBajo, 0.08, 0.32, 'metal', BLANCO);

  // ---------- Party walls: discreet panel joints ----------
  for (let f = 1; f <= 4; f++) {
    const y = yBajo + f * 3.0;
    caja(0, 0.02, y, y + 0.03, ZG, ZB, 'liso', 0x999b99);
    pano('izq', ZG, ZB, y, y + 0.03, 0, 'liso', 0x999b99);
    pano('der', ZG, ZB, y, y + 0.03, W, 'liso', 0x999b99);
  }

  // ---------- Rear facade ----------
  for (let f = 0; f < 4; f++) {
    const y = gy0 + f * ph + 0.9;
    if (y < 6.4) continue;
    rejilla(0.7, W - 0.7, y, y + 1.5, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x4b6078, marco: 0xb8bcbd, nx: 2, ny: 1 });
    }, { margenX: 0.25, margenY: 0 });
  }
  for (const y of [1.0, 4.0]) {
    rejilla(0.7, W - 0.7, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 23.33, { vidrio: 0x4b6078, marco: 0xb8bcbd, saliente: 0.05, nx: 2, ny: 1 });
    }, { margenX: 0.4, margenY: 0 });
  }
}

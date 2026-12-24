export const medidas = { ancho: 9.0, fondo: 24.4, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, D = 24.4, H = 5.8;
  const BLANCO = 0xe9e8e6, BLANCO2 = 0xdcdbd8, LINEA = 0xcfcecb;
  const MARCO = 0x2f2725, REJA = 0x3b2b28, REJA2 = 0x46332f;
  const VIDRIO = 0xc3cbce, GRIS = 0x8f9092, BALDOSA = 0x8d5148;
  const ZU = 3.9;   // upper floor facade
  const ZL = 4.4;   // ground floor facade, slightly recessed
  const ZB = 20.0;  // rear facade
  const YS = 2.65;  // underside of the upper floor
  const YR = 5.45;  // roof level

  // ---------- Ground slab: front yard, house, rear patio ----------
  caja(0, W, 0, 0.08, 0, D, 'concreto', 0x9b968e);
  techo(4.3, 8.6, 0.12, ZL, 0.1, 'liso', BALDOSA);

  // ---------- Main volumes ----------
  caja(0, W, 0, YS, ZL, ZB, 'liso', BLANCO2);
  caja(0, W, YS, YR, ZU, ZB, 'liso', BLANCO);
  cuad([0, YS, ZU], [W, YS, ZU], [W, YS, ZL], [0, YS, ZL], 'liso', BLANCO2);

  // ---------- Roof and parapet ----------
  techo(0.15, W - 0.15, ZU + 0.15, ZB - 0.15, YR + 0.02, 'concreto', 0x8b8a86);
  caja(0, W, YR, H - 0.08, ZU, ZU + 0.18, 'liso', BLANCO);
  caja(0, W, YR, H - 0.08, ZB - 0.18, ZB, 'liso', BLANCO);
  caja(0, 0.18, YR, H - 0.08, ZU + 0.18, ZB - 0.18, 'liso', BLANCO);
  caja(W - 0.18, W, YR, H - 0.08, ZU + 0.18, ZB - 0.18, 'liso', BLANCO);
  // metal flashing
  caja(0, W, H - 0.08, H, ZU - 0.1, ZU + 0.22, 'metal', GRIS);
  caja(0, W, H - 0.08, H, ZB - 0.22, ZB, 'metal', GRIS);
  caja(0, 0.22, H - 0.08, H, ZU + 0.22, ZB - 0.22, 'metal', GRIS);
  caja(W - 0.22, W, H - 0.08, H, ZU + 0.22, ZB - 0.22, 'metal', GRIS);
  // low skylight over the stairs
  caja(3.6, 5.4, YR, YR + 0.2, 11, 13, 'liso', BLANCO2);
  techo(3.7, 5.3, 11.1, 12.9, YR + 0.22, 'vidrio', 0x9fb0b8);

  // ---------- Fine horizontal joints on the upper facade ----------
  for (let y = 2.9; y < 3.65; y += 0.2) {
    pano('frente', 0, W, y, y + 0.015, ZU - 0.006, 'liso', LINEA);
  }
  pano('frente', 0, W, 5.42, 5.435, ZU - 0.006, 'liso', LINEA);

  // ---------- Three-part window: transoms in the side lights ----------
  function ventanaTriple(a0, a1, y0, y1, z) {
    const w = a1 - a0, s = w * 0.25, g = 0.035;
    ventana('frente', a0, a1, y0, y1, z, { vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.07 });
    const m0 = a0 + s, m1 = a1 - s;
    caja(m0 - g, m0 + g, y0 + 0.03, y1 - 0.03, z - 0.065, z, 'metal', MARCO);
    caja(m1 - g, m1 + g, y0 + 0.03, y1 - 0.03, z - 0.065, z, 'metal', MARCO);
    const yt = y1 - (y1 - y0) * 0.31;
    caja(a0 + 0.03, m0, yt - 0.03, yt + 0.03, z - 0.06, z, 'metal', MARCO);
    caja(m1, a1 - 0.03, yt - 0.03, yt + 0.03, z - 0.06, z, 'metal', MARCO);
  }

  // Upper floor
  const vs = [[0.25, 2.75], [3.0, 5.9], [6.15, 8.75]];
  for (const v of vs) {
    ventanaTriple(v[0], v[1], 3.7, 5.27, ZU);
    caja(v[0] - 0.04, v[1] + 0.04, 3.63, 3.7, ZU - 0.09, ZU, 'liso', MARCO);
  }

  // Ground floor behind the fence
  ventanaTriple(0.5, 3.3, 0.85, 2.3, ZL);
  caja(3.95, 4.95, 0.08, 2.3, ZL - 0.05, ZL, 'liso', MARCO);
  caja(4.03, 4.87, 0.1, 2.22, ZL - 0.08, ZL, 'liso', 0x5a3b2c);
  caja(4.72, 4.78, 1.0, 1.25, ZL - 0.12, ZL, 'metal', 0xb0aca4);
  ventanaTriple(5.5, 8.3, 0.85, 2.3, ZL);
  // brick planter below the windows
  caja(0.2, 3.6, 0.05, 0.45, ZL - 0.6, ZL, 'ladrillo', 0x94584a);
  techo(0.28, 3.52, ZL - 0.52, ZL - 0.05, 0.46, 'liso', 0x4c5a34);

  // ---------- Front yard side walls ----------
  caja(0, 0.12, 0, 2.3, 0.2, ZL, 'liso', BLANCO2);
  caja(W - 0.15, W, 0, 2.65, 0.3, ZL, 'liso', BLANCO2);

  // ---------- Street front: low wall with bars ----------
  const xF = 4.2;
  caja(0, xF, 0, 0.75, 0, 0.2, 'concreto', 0xe2e1de);
  caja(0, xF, 0.86, 0.92, 0.07, 0.13, 'metal', REJA);
  caja(0, xF, 2.36, 2.43, 0.07, 0.13, 'metal', REJA);
  const nF = 27;
  for (let i = 0; i < nF; i++) {
    const x = 0.05 + i * (xF - 0.16) / (nF - 1);
    caja(x, x + 0.06, 0.72, 2.6, 0.06, 0.14, 'metal', i % 2 ? REJA : REJA2);
  }

  // ---------- Brown vehicle gate and pedestrian door ----------
  const g0 = 4.2, g1 = 8.58, gp = 7.25;
  for (const x of [g0, gp - 0.05, g1 - 0.1]) {
    caja(x, x + 0.1, 0, 2.65, 0.03, 0.17, 'metal', REJA);
  }
  caja(g0, g1, 2.5, 2.65, 0.02, 0.18, 'metal', REJA);
  function hoja(a0, a1, n) {
    caja(a0, a1, 0.05, 0.72, 0.07, 0.13, 'metal', REJA2);
    caja(a0, a1, 0.05, 0.13, 0.05, 0.15, 'metal', REJA);
    caja(a0, a1, 0.68, 0.76, 0.05, 0.15, 'metal', REJA);
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + (i + 0.5) * paso;
      caja(c - 0.04, c + 0.04, 0.74, 2.52, 0.07, 0.13, 'metal', i % 2 ? REJA : REJA2);
    }
  }
  hoja(g0 + 0.1, gp - 0.05, 18);
  hoja(gp + 0.05, g1 - 0.1, 7);
  // central stile of the vehicle gate
  caja(5.7, 5.77, 0.05, 2.52, 0.05, 0.15, 'metal', REJA);
  // lock on the pedestrian door
  caja(gp + 0.05, gp + 0.2, 1.0, 1.2, 0.04, 0.15, 'metal', REJA);

  // white pillar at the right end
  caja(g1, W, 0, 2.7, 0, 0.35, 'liso', BLANCO);

  // ---------- Rear facade ----------
  for (const v of [[0.7, 2.9], [3.6, 5.4], [6.1, 8.3]]) {
    ventana('fondo', v[0], v[1], 3.75, 5.15, ZB, { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1 });
  }
  ventana('fondo', 0.7, 3.9, 0.12, 2.3, ZB, { vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 1 });
  ventana('fondo', 5.6, 8.0, 1.0, 2.3, ZB, { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1 });
  pano('fondo', 0, W, 2.62, 2.68, ZB + 0.01, 'liso', LINEA);

  // ---------- Rear patio walls ----------
  caja(0, 0.15, 0, 2.4, ZB, D, 'ladrillo', 0xa0654f);
  caja(W - 0.15, W, 0, 2.4, ZB, D, 'ladrillo', 0xa0654f);
  caja(0.15, W - 0.15, 0, 2.4, D - 0.15, D, 'ladrillo', 0xa0654f);
}

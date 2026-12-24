export const medidas = { ancho: 30.4, fondo: 20.3, alto: 8.36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 30.4, D = 20.3, ZB = 16.7;
  const G = 0.3;      // glass plane, set back behind the columns
  const XL = 0.06;    // left wall plane
  const YF = 5.35;    // underside of the white fascia
  const YT = 2.95;    // transom between frosted and clear glass
  const YR = 7.6, YP = 8.3;
  const BL = 0xdcdddb, BL2 = 0xe6e7e5, JUNTA = 0xc3c5c4, ZOC = 0xcfd0cc;
  const OSC = 0x3b454a, ESM = 0x7f8887, MAR = 0x8f9594, BLM = 0xe2e3e1;
  const GRIS = 0x8a8d8c, NEG = 0x26262a;

  // ---------- massing ----------
  caja(XL, W, 0, YR, G, ZB, 'liso', BL);
  caja(XL, W, 0, 6.6, ZB, D, 'liso', BL);

  // front fascia
  caja(0, W, YF, YP, 0, G, 'liso', BL2);
  caja(0, W, YF - 0.05, YF + 0.05, -0.05, 0.02, 'liso', BLM);
  for (let i = 1; i < 12; i++) {
    const x = i * W / 12;
    pano('frente', x - 0.012, x + 0.012, YF + 0.06, YP, -0.01, 'liso', JUNTA);
  }

  // parapets of the main volume
  caja(XL, 0.3, YR, YP, G, ZB, 'liso', BL2);
  caja(W - 0.24, W, YR, YP, G, ZB, 'liso', BL2);
  caja(0.3, W - 0.24, YR, YP, ZB - 0.24, ZB, 'liso', BL2);
  // metal copings
  caja(0, W, YP, YP + 0.06, 0, 0.32, 'metal', 0xaeb1b0);
  caja(0, 0.32, YP, YP + 0.06, 0.32, ZB, 'metal', 0xaeb1b0);
  caja(W - 0.28, W, YP, YP + 0.06, 0.32, ZB, 'metal', 0xaeb1b0);
  caja(0.32, W - 0.28, YP, YP + 0.06, ZB - 0.28, ZB, 'metal', 0xaeb1b0);
  // lower rear volume parapets
  caja(XL, 0.3, 6.6, 7.0, ZB, D, 'liso', BL2);
  caja(W - 0.24, W, 6.6, 7.0, ZB, D, 'liso', BL2);
  caja(0.3, W - 0.24, 6.6, 7.0, D - 0.24, D, 'liso', BL2);

  // ---------- roof ----------
  techo(0.3, W - 0.24, G, ZB - 0.24, YR + 0.02, 'concreto', GRIS);
  techo(0.3, W - 0.24, ZB, D - 0.24, 6.62, 'concreto', GRIS);
  for (let i = 1; i < 10; i++) {
    const x = i * W / 10;
    caja(x - 0.03, x + 0.03, YR, YR + 0.07, 0.4, ZB - 0.3, 'metal', 0x9c9f9e);
  }
  caja(7, 8.6, YR, YR + 0.6, 11, 12.2, 'metal', 0xb3b6b5);
  caja(20.5, 22.1, YR, YR + 0.6, 11, 12.2, 'metal', 0xb3b6b5);

  // ---------- main facade: columns ----------
  const ejes = [0, 4.9, 9.8, 14.7, 17.2, 20.0, 25.5, W];
  const cw = 0.2;
  caja(0, 0.36, 0, YF, 0, G, 'liso', BL2);
  caja(W - 0.5, W, 0, YF, 0, G, 'liso', BL2);
  for (let i = 1; i < 7; i++) {
    caja(ejes[i] - cw, ejes[i] + cw, 0, YF, 0, G, 'liso', BL2);
  }
  const ini = i => i === 0 ? 0.36 : ejes[i] + cw;
  const fin = i => i === 6 ? W - 0.5 : ejes[i + 1] - cw;
  const zocalo = (a, b) => caja(a, b, 0, 0.28, 0.06, G, 'liso', ZOC);

  // plain bays: frosted glass below, clear dark glass above
  const partes = [3, 3, 3, 1, 2];
  const bajos = [3, 3, 0, 2, 2];
  for (let i = 0; i < 5; i++) {
    const a = ini(i), b = fin(i);
    ventana('frente', a, b, YT, YF, G, {vidrio: OSC, marco: MAR, grosor: 0.05, saliente: 0.06, nx: partes[i], ny: 1});
    if (i !== 2) {
      zocalo(a, b);
      ventana('frente', a, b, 0.28, YT, G, {vidrio: ESM, marco: MAR, grosor: 0.05, saliente: 0.06, nx: bajos[i], ny: 1});
    }
    caja(a, b, YT - 0.035, YT + 0.035, 0.18, G, 'metal', 0xb9bdbb);
  }

  // third bay: flush glazed door between two fixed panes
  {
    const a = ini(2), b = fin(2), d0 = a + 0.85, d1 = b - 0.95;
    zocalo(a, d0);
    zocalo(d1, b);
    ventana('frente', a, d0, 0.28, YT - 0.03, G, {vidrio: ESM, marco: MAR, grosor: 0.05});
    ventana('frente', d1, b, 0.28, YT - 0.03, G, {vidrio: ESM, marco: MAR, grosor: 0.05});
    ventana('frente', d0, d1, 0.03, YT - 0.03, G, {vidrio: 0x7a8382, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
    const m = (d0 + d1) / 2;
    caja(m + 0.08, m + 0.13, 1.0, 1.4, 0.16, G, 'metal', 0x44484a);
    // yellow notice stuck on the glass
    caja(a + 0.08, a + 1.13, YT + 0.06, YT + 0.8, 0.2, G, 'liso', 0xd9b93a);
    for (let k = 0; k < 4; k++) {
      const y = YT + 0.18 + k * 0.15;
      pano('frente', a + 0.18, a + 1.03, y, y + 0.05, 0.19, 'liso', 0x6d5d25);
    }
  }

  // sixth bay: large white framed gate with three-pane clerestory
  {
    const a = ini(5), b = fin(5), m = (a + b) / 2, yb = 4.25;
    ventana('frente', a, b, yb + 0.07, YF, G, {vidrio: OSC, marco: BLM, grosor: 0.07, saliente: 0.1, nx: 3, ny: 1});
    ventana('frente', a, m, YT, yb - 0.07, G, {vidrio: OSC, marco: BLM, grosor: 0.08, saliente: 0.1});
    ventana('frente', m, b, YT, yb - 0.07, G, {vidrio: OSC, marco: BLM, grosor: 0.08, saliente: 0.1});
    ventana('frente', a, m, 0.05, YT, G, {vidrio: ESM, marco: BLM, grosor: 0.08, saliente: 0.1});
    ventana('frente', m, b, 0.05, YT, G, {vidrio: ESM, marco: BLM, grosor: 0.08, saliente: 0.1});
    caja(a, b, yb - 0.08, yb + 0.08, 0.1, G, 'liso', BLM);
    caja(m - 0.08, m + 0.08, 0, yb, 0.12, G, 'liso', BLM);
    caja(a, b, 0, 0.1, 0.12, G, 'liso', ZOC);
    // black scribble on the central post
    for (let k = 0; k < 5; k++) {
      const y = 0.75 + k * 0.22, s = k % 2 ? 1 : -1;
      cuad([m - 0.06 * s, y, 0.11], [m - 0.06 * s, y + 0.06, 0.11], [m + 0.06 * s, y + 0.28, 0.11], [m + 0.06 * s, y + 0.22, 0.11], 'liso', NEG);
    }
  }

  // seventh bay: white double entrance door
  {
    const a = ini(6), b = fin(6), d0 = 26.9, d1 = 28.75, yb = 4.25;
    ventana('frente', a, b, yb, YF, G, {vidrio: OSC, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
    ventana('frente', a, b, YT, yb, G, {vidrio: OSC, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
    zocalo(a, d0);
    zocalo(d1, b);
    ventana('frente', a, d0, 0.28, YT, G, {vidrio: ESM, marco: MAR, grosor: 0.05});
    ventana('frente', d1, b, 0.28, YT, G, {vidrio: ESM, marco: MAR, grosor: 0.05});
    const m = (d0 + d1) / 2;
    ventana('frente', d0, m, 0.04, YT - 0.05, G, {vidrio: 0x6c7575, marco: BLM, grosor: 0.1, saliente: 0.11});
    ventana('frente', m, d1, 0.04, YT - 0.05, G, {vidrio: 0x6c7575, marco: BLM, grosor: 0.1, saliente: 0.11});
    caja(m - 0.14, m - 0.1, 1.0, 1.45, 0.13, G, 'metal', 0x55595a);
    caja(m + 0.1, m + 0.14, 1.0, 1.45, 0.13, G, 'metal', 0x55595a);
    caja(a, b, YT - 0.035, YT + 0.035, 0.17, G, 'metal', 0xb9bdbb);
  }

  // ---------- left side facade ----------
  // fascia return, whose lower edge dips in a curve
  const borde = z => {
    if (z < 1.2 || z > 5.5) return YF;
    const t = z < 2.8 ? (z - 1.2) / 1.6 : (z > 4.2 ? (5.5 - z) / 1.3 : 1);
    return YF - 0.7 * (0.5 - 0.5 * Math.cos(Math.PI * t));
  };
  const N = 28, z0 = G, z1 = 5.85;
  for (let i = 0; i < N; i++) {
    const a = z0 + (z1 - z0) * i / N, b = z0 + (z1 - z0) * (i + 1) / N;
    const ya = borde(a), yb = borde(b);
    cuad([0.005, ya, a], [0.005, yb, b], [0.005, YP, b], [0.005, YP, a], 'liso', BL2);
    cuad([0.005, ya, a], [0.005, yb, b], [XL, yb, b], [XL, ya, a], 'liso', 0xb4b6b5);
    cuad([0.002, ya, a], [0.002, yb, b], [0.002, yb + 0.06, b], [0.002, ya + 0.06, a], 'liso', JUNTA);
  }
  caja(0.005, XL, YF, YP, z1, ZB, 'liso', BL2);

  // tall opening: dark glass, framed band and grey doors
  ventana('izq', 5.9, 11.0, 3.65, YF, XL, {vidrio: OSC, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  ventana('izq', 5.9, 11.0, 2.9, 3.65, XL, {vidrio: 0x59656a, marco: BLM, grosor: 0.07, saliente: 0.05, nx: 3, ny: 2});
  ventana('izq', 5.9, 11.0, 0.04, 2.9, XL, {vidrio: ESM, marco: BLM, grosor: 0.07, saliente: 0.05, nx: 3, ny: 1});
  // upper windows and vents
  ventana('izq', 11.15, 13.5, 3.6, 5.3, XL, {vidrio: OSC, marco: 0x55595a, saliente: 0.05, nx: 2, ny: 1});
  ventana('izq', 14.6, 16.4, 3.6, 5.1, XL, {vidrio: OSC, marco: 0x55595a, saliente: 0.05, nx: 2, ny: 1});
  ventana('izq', 14.8, 16.2, 2.0, 2.55, XL, {vidrio: OSC, marco: 0x6a6e6e, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
  ventana('izq', 18.3, 18.85, 5.0, 5.65, XL, {vidrio: OSC, marco: BLM, grosor: 0.05, saliente: 0.05});
  ventana('izq', 19.1, 19.65, 5.0, 5.65, XL, {vidrio: OSC, marco: BLM, grosor: 0.05, saliente: 0.05});
  // service door
  caja(0.01, XL, 0, 2.7, 17.7, 19.1, 'metal', 0x8d9391);
  pano('izq', 18.39, 18.41, 0.05, 2.65, 0.006, 'liso', 0x55595a);

  // graffiti near the corner
  const trazo = (za, ya, zb, yb, c) =>
    cuad([0.05, ya, za], [0.05, ya + 0.07, za + 0.03], [0.05, yb + 0.07, zb + 0.03], [0.05, yb, zb], 'liso', c);
  const tag = (zi, yi, n, paso, h, c) => {
    for (let k = 0; k < n; k++) {
      const s = k % 2, v = 0.15 * ((k * 3) % 4);
      trazo(zi + k * paso, yi + (s ? h : 0) + v * 0.5, zi + (k + 1) * paso + 0.08, yi + (s ? 0 : h) + v * 0.4, c);
    }
    trazo(zi, yi + h * 0.45, zi + n * paso, yi + h * 0.6, c);
  };
  tag(0.6, 1.55, 9, 0.2, 0.5, NEG);
  tag(3.9, 1.3, 8, 0.2, 0.75, NEG);
  tag(0.5, 0.9, 7, 0.18, 0.35, 0xb0577f);
  tag(0.5, 0.3, 7, 0.17, 0.35, 0x74509a);

  // ---------- back (inferred, plain service wall) ----------
  for (let i = 0; i < 5; i++) {
    const a = 3 + i * 5.4;
    ventana('fondo', a, a + 2.2, 3.8, 5.1, D - 0.07, {vidrio: OSC, marco: 0x6a6e6e, saliente: 0.06, nx: 2, ny: 1});
    pano('fondo', a + 0.08, a + 2.12, 3.88, 5.02, D, 'vidrio', OSC);
  }
}

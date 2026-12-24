export const medidas = { ancho: 13.9, fondo: 26.6, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8c5d4b, LAD2 = 0x7b4f40, OCRE = 0xa97a50, OSC = 0x2d2726;
  const VID = 0xa3afb5, VIDO = 0x343a42, REM = 0x6d4b3f, GRIS = 0x77736d;
  const BASE = 2.2, H = 2.6, ROOF = BASE + 5 * H, ZB = 26.4;

  // Stepped volumes: each bay sits further back towards the right
  const vols = [
    { x0: 0,    x1: 3.8,  z: 1.9,  top: 16.4,  m: 'ladrillo', c: LAD },
    { x0: 3.8,  x1: 6.0,  z: 4.6,  top: 15.95, m: 'ladrillo', c: LAD },
    { x0: 6.0,  x1: 8.8,  z: 4.15, top: 16.2,  m: 'ladrillo', c: LAD },
    { x0: 8.8,  x1: 11.3, z: 5.3,  top: 15.9,  m: 'ladrillo', c: LAD },
    { x0: 11.3, x1: 13.8, z: 6.45, top: 16.5,  m: 'liso',     c: OCRE }
  ];
  const t = 0.2;
  for (const v of vols) {
    caja(v.x0, v.x1, 0, ROOF, v.z, ZB, v.m, v.c);
    techo(v.x0 + t, v.x1 - t, v.z + t, ZB - t, ROOF + 0.02, 'concreto', GRIS);
    // parapets
    caja(v.x0, v.x1, ROOF, v.top, v.z, v.z + t, v.m, v.c);
    caja(v.x0, v.x1, ROOF, v.top, ZB - t, ZB, v.m, v.c);
    caja(v.x0, v.x0 + t, ROOF, v.top, v.z + t, ZB - t, v.m, v.c);
    caja(v.x1 - t, v.x1, ROOF, v.top, v.z + t, ZB - t, v.m, v.c);
    // coping
    caja(v.x0, v.x1, v.top, v.top + 0.07, v.z - 0.04, v.z + t, 'concreto', REM);
    caja(v.x1 - t, v.x1, v.top, v.top + 0.07, v.z + t, ZB, 'concreto', REM);
    caja(v.x0, v.x0 + t, v.top, v.top + 0.07, v.z + t, ZB, 'concreto', REM);
  }

  // Chimney / shaft and stair head on the roof
  caja(8.1, 9.5, ROOF, 17.2, 6.0, 7.5, 'ladrillo', LAD2);
  caja(8.02, 9.58, 17.2, 17.35, 5.92, 7.58, 'concreto', REM);
  pano('frente', 8.4, 9.2, 16.6, 17.0, 5.98, 'liso', OSC);
  caja(5.2, 8.6, ROOF, 17.0, 14, 18, 'ladrillo', LAD2);
  techo(5.2, 8.6, 14, 18, 17.02, 'concreto', GRIS);

  // Main facade windows
  for (let i = 0; i < 5; i++) {
    const f = BASE + i * H, y0 = f + 0.8, y1 = f + 2.25;
    const o = (nx, vidrio) => ({ vidrio, marco: OSC, nx, ny: 1, grosor: 0.06, saliente: 0.05 });
    // left block, glazing wraps around its right corner
    ventana('frente', 0.8, 3.76, y0, y1, 1.9, o(3, VID));
    ventana('der', 1.94, 4.0, y0, y1, 3.8, o(4, VIDO));
    caja(0.7, 3.9, y0 - 0.14, y0, 1.79, 1.9, 'ladrillo', REM);
    caja(3.8, 3.9, y0 - 0.14, y0, 1.9, 4.1, 'ladrillo', REM);
    // recessed bay
    ventana('frente', 4.1, 5.8, y0, y1, 4.6, o(2, VID));
    caja(4.0, 5.9, y0 - 0.14, y0, 4.5, 4.6, 'ladrillo', REM);
    // third bay
    ventana('frente', 6.2, 8.76, y0, y1, 4.15, o(2, VID));
    ventana('der', 4.19, 5.05, y0, y1, 8.8, o(1, VIDO));
    caja(6.1, 8.8, y0 - 0.14, y0, 4.05, 4.15, 'ladrillo', REM);
    caja(8.8, 8.88, y0 - 0.14, y0, 4.15, 5.15, 'ladrillo', REM);
    // fourth bay
    ventana('frente', 9.0, 11.26, y0, y1, 5.3, o(2, VID));
    ventana('der', 5.34, 6.2, y0, y1, 11.3, o(1, VIDO));
    caja(8.92, 11.3, y0 - 0.14, y0, 5.2, 5.3, 'ladrillo', REM);
    caja(11.3, 11.38, y0 - 0.14, y0, 5.3, 6.3, 'ladrillo', REM);
    // ochre bay, two top floors
    if (i > 2) {
      ventana('frente', 11.5, 13.6, y0, y1, 6.45, o(2, VID));
      caja(11.42, 13.68, y0 - 0.14, y0, 6.36, 6.45, 'liso', 0x8d6340);
    }
  }

  // Ochre bay: brick lower part with arched window
  const zE = 6.45, xc = 12.55, r = 0.8;
  caja(11.3, 13.8, BASE, BASE + 3 * H + 0.1, zE - 0.04, zE, 'ladrillo', 0x94604a);
  const pE = zE - 0.04, ya = BASE + 2 * H + 0.65, ys = ya + 0.85;
  ventana('frente', xc - r, xc + r, ya, ys, pE, { vidrio: VID, marco: OSC, nx: 2, ny: 1, grosor: 0.06, saliente: 0.04 });
  const N = 12;
  for (let k = 0; k < N; k++) {
    const a = Math.PI * k / N, b = Math.PI * (k + 1) / N;
    const q = (ang, R, z) => [xc + R * Math.cos(ang), ys + R * Math.sin(ang), z];
    cuad([xc + r * Math.cos(a), ys - 0.03, pE - 0.015], q(a, r, pE - 0.015), q(b, r, pE - 0.015), [xc + r * Math.cos(b), ys - 0.03, pE - 0.015], 'vidrio', VID);
    cuad(q(a, r - 0.06, pE - 0.035), q(a, r + 0.02, pE - 0.035), q(b, r + 0.02, pE - 0.035), q(b, r - 0.06, pE - 0.035), 'metal', OSC);
    cuad(q(a, r + 0.02, pE - 0.025), q(a, r + 0.2, pE - 0.025), q(b, r + 0.2, pE - 0.025), q(b, r + 0.02, pE - 0.025), 'ladrillo', LAD2);
  }
  caja(xc - 0.025, xc + 0.025, ys, ys + r, pE - 0.04, pE, 'metal', OSC);
  caja(xc - 0.95, xc + 0.95, ya - 0.14, ya, zE - 0.12, pE, 'ladrillo', REM);
  // barred window
  const yb = BASE + H + 0.6;
  ventana('frente', xc - r, xc + r, yb, yb + 1.5, pE, { vidrio: VIDO, marco: OSC, nx: 6, ny: 4, grosor: 0.05, saliente: 0.05 });
  // terrace-level entrance
  ventana('frente', xc - 0.85, xc + 0.85, BASE + 0.02, BASE + 2.2, pE, { vidrio: VIDO, marco: 0x5b3026, nx: 4, ny: 2, grosor: 0.09, saliente: 0.05 });
  caja(xc - 1.0, xc + 1.0, BASE + 2.25, BASE + 2.35, zE - 0.12, pE, 'metal', 0xb9b9b4);

  // Semi-basement podium following the oblique street line
  const zl = (x) => 0.15 + 0.4565 * x;
  const muro = (x0, x1, y0, y1, off, mat, col) =>
    cuad([x0, y0, zl(x0) - off], [x1, y0, zl(x1) - off], [x1, y1, zl(x1) - off], [x0, y1, zl(x0) - off], mat, col);
  muro(0, 13.8, 0, BASE, 0, 'ladrillo', LAD);
  cuad([0, BASE, zl(0)], [13.8, BASE, zl(13.8)], [13.8, BASE, 6.6], [0, BASE, 6.6], 'concreto', 0x8b837a);
  pano('izq', zl(0), 1.9, 0, BASE, 0, 'ladrillo', LAD);
  muro(0, 13.8, BASE - 0.14, BASE, 0.05, 'concreto', 0x6b625b);
  // ventilation slots
  for (let k = 0; k < 5; k++) {
    const a = 0.5 + k * 2.7;
    muro(a, a + 1.9, 0.85, 1.3, 0.03, 'liso', 0x1d1b1b);
    for (let j = 1; j < 5; j++) muro(a + j * 0.38 - 0.02, a + j * 0.38 + 0.02, 0.85, 1.3, 0.045, 'metal', 0x4a4442);
  }
  // graffiti: broad angular pastel letters
  const letra = (x, w, s, col) => {
    const P = (px, py, o) => [px, py, zl(px) - o];
    cuad(P(x, 0.2, 0.06), P(x + w * 0.45, 0.2, 0.06), P(x + w * 0.45 + s, 1.9, 0.06), P(x + s, 1.75, 0.06), 'liso', col);
    cuad(P(x + w * 0.3, 1.4, 0.07), P(x + w, 1.25, 0.07), P(x + w * 0.9, 1.85, 0.07), P(x + w * 0.3, 1.95, 0.07), 'liso', col);
    cuad(P(x + w * 0.35, 0.25, 0.07), P(x + w, 0.15, 0.07), P(x + w * 0.9, 0.65, 0.07), P(x + w * 0.35, 0.7, 0.07), 'liso', col);
  };
  const gc = [0xa85f68, 0xa9bfca, 0xb0707a, 0x9fb8c4, 0xa85f68, 0x8fb5b5, 0xb8c4c8];
  for (let k = 0; k < 7; k++) letra(2.3 + k * 1.45, 1.15, k % 2 ? 0.2 : -0.15, gc[k]);

  // Light metal fence on top of the podium
  const FE = 0xc3c4c0;
  for (let x = 0.05; x < 13.75; x += 0.2) {
    const z = zl(x) + 0.04;
    caja(x, x + 0.03, BASE, BASE + 1.2, z, z + 0.03, 'metal', FE);
  }
  muro(0.05, 13.75, BASE + 1.1, BASE + 1.16, -0.03, 'metal', FE);
  muro(0.05, 13.75, BASE + 0.12, BASE + 0.18, -0.03, 'metal', FE);

  // Back facade (inferred): regular windows on every storey
  for (let i = 0; i < 5; i++) {
    const y = BASE + i * H + 0.85;
    for (const [a, b, n] of [[0.7, 3.1, 2], [4.3, 5.5, 1], [6.3, 8.5, 2], [9.3, 10.8, 2], [11.7, 13.4, 2]]) {
      ventana('fondo', a, b, y, y + 1.35, ZB, { vidrio: VID, marco: OSC, nx: n, ny: 1 });
      caja(a - 0.08, b + 0.08, y - 0.12, y, ZB, ZB + 0.1, 'ladrillo', REM);
    }
  }
  ventana('fondo', 6.7, 8.1, 0.02, 2.05, ZB, { vidrio: VIDO, marco: OSC, nx: 2, ny: 1 });

  // Party walls: blank, with slim slab lines
  for (let i = 1; i <= 5; i++) {
    const y = BASE + i * H;
    pano('izq', 1.9, ZB, y - 0.12, y, 0, 'concreto', REM);
    pano('der', 6.45, ZB, y - 0.12, y, 13.815, 'concreto', 0x8d6340);
  }
}

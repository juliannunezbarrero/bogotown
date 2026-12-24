export const medidas = { ancho: 12.0, fondo: 19.1, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd9d6d0, ROSA = 0xdcd3d1, VERDE = 0x2f6660, AQUA = 0x9cc4c6;
  const GRIS = 0x8d8c88, OSC = 0x25272b, AZUL = 0x3b4b59, MARCO = 0xe4e4de, VID = 0x46525a;
  const F1 = 0.12, F2 = 1.4, XM = 6.08, XR = 11.85, X0 = 0.05, ZU = 4.2, ZB = 18.95;

  // ---------- main volumes ----------
  caja(X0, XM, 0, 6.1, F1, ZU + 0.1, 'liso', BL);
  caja(XM, XR, 0, 6.1, F2, ZU + 0.1, 'liso', BL);
  caja(X0, XR, 0, 8.5, ZU, ZB, 'liso', ROSA);
  techo(X0 + 0.2, XR - 0.2, F2 + 0.2, ZU, 6.13, 'concreto', 0x8b8984);

  // parapets of the front body
  caja(X0, XM, 6.05, 6.6, F1, F1 + 0.18, 'liso', BL);
  caja(XM, XR, 6.05, 6.6, F2, F2 + 0.18, 'liso', BL);
  caja(XM - 0.18, XM, 6.05, 6.6, F1, F2 + 0.18, 'liso', BL);
  caja(X0, X0 + 0.18, 6.05, 6.6, F1, ZU, 'liso', BL);
  caja(XR - 0.18, XR, 6.05, 6.6, F2, ZU, 'liso', BL);
  caja(X0, XM + 0.04, 6.6, 6.7, F1 - 0.08, F1 + 0.24, 'concreto', GRIS);
  caja(XM, XR, 6.6, 6.7, F2 - 0.08, F2 + 0.24, 'concreto', GRIS);

  // ---------- upper volume: single slope roof falling to the back ----------
  const HF = 9.45, HB = 8.55;
  cuad([X0, 8.45, ZU], [XR, 8.45, ZU], [XR, HF, ZU], [X0, HF, ZU], 'liso', ROSA);
  cuad([X0, 8.45, ZU], [X0, 8.45, ZB], [X0, HB, ZB], [X0, HF, ZU], 'liso', ROSA);
  cuad([XR, 8.45, ZU], [XR, 8.45, ZB], [XR, HB, ZB], [XR, HF, ZU], 'liso', 0xc9c3b6);
  cuad([X0, 8.45, ZB], [XR, 8.45, ZB], [XR, HB, ZB], [X0, HB, ZB], 'liso', ROSA);
  inclinado(X0, XR, HF + 0.02, ZU - 0.15, HB + 0.02, ZB, 'metal', 0x8f8e8b);
  // corrugated edge and roof ribs
  caja(X0, XR, HF - 0.1, HF + 0.03, ZU - 0.15, ZU + 0.03, 'metal', 0x77736f);
  for (let i = 0; i < 40; i++) {
    const x = X0 + 0.08 + i * 0.295;
    caja(x, x + 0.13, HF - 0.06, HF + 0.09, ZU - 0.2, ZU + 0.05, 'metal', 0x96918c);
    inclinado(x, x + 0.1, HF + 0.07, ZU - 0.15, HB + 0.07, ZB, 'metal', 0xa3a19c);
  }
  // panel joints on the pale wall
  for (let i = 1; i < 5; i++) {
    const x = X0 + i * 2.36;
    pano('frente', x, x + 0.025, 6.15, 9.3, ZU - 0.012, 'liso', 0xbfb5b3);
  }
  // little brown window and lamp above the front roof
  ventana('frente', 4.5, 5.3, 6.95, 7.95, ZU, {vidrio: 0x4b4240, marco: 0x6d5148, nx: 2, ny: 1});
  caja(6.6, 6.95, 8.15, 8.3, ZU - 0.35, ZU + 0.02, 'metal', 0x6b6b6b);
  caja(6.74, 6.8, 7.7, 8.2, ZU - 0.07, ZU + 0.02, 'metal', 0x6b6b6b);
  // base flashing
  caja(X0 + 0.18, XR - 0.18, 6.1, 6.32, ZU - 0.08, ZU + 0.02, 'concreto', GRIS);

  // ---------- second floor: green band, sill, barred windows ----------
  caja(X0, XM + 0.03, 5.68, 5.93, F1 - 0.08, F1 + 0.02, 'liso', VERDE);
  caja(X0, XM + 0.03, 3.68, 3.84, F1 - 0.1, F1 + 0.02, 'liso', AQUA);
  caja(XM, 8.7, 5.68, 5.93, F2 - 0.08, F2 + 0.02, 'liso', VERDE);
  caja(XM, 8.7, 3.68, 3.84, F2 - 0.1, F2 + 0.02, 'liso', AQUA);

  function reja(a0, a1, y0, y1, p, n) {
    const w = (a1 - a0) / n, z0 = p - 0.09, z1 = p - 0.05;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * w;
      caja(x - 0.014, x + 0.014, y0, y1, z0, z1, 'metal', MARCO);
    }
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 4; k++) {
        const y = y0 + (y1 - y0) * (k + (i % 2 ? 0.35 : 0.75)) / 4;
        pano('frente', a0 + i * w, a0 + (i + 1) * w, y - 0.014, y + 0.014, z0, 'metal', MARCO);
      }
    }
  }
  const op = {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07};
  function tramo(a, b, p) {
    // wide two-leaf pane, narrow pane with transom, wide barred pane
    const w = b - a, c = a + w * 0.36, d = a + w * 0.53;
    ventana('frente', a, c, 3.84, 5.66, p, {...op, nx: 2, ny: 1});
    ventana('frente', c, d, 3.84, 5.1, p, op);
    ventana('frente', c, d, 5.1, 5.66, p, op);
    ventana('frente', d, b, 3.84, 5.66, p, {...op, nx: 2, ny: 1});
    reja(d + 0.06, b - 0.06, 3.88, 5.62, p, 7);
    reja(c + 0.06, d - 0.06, 3.88, 5.06, p, 2);
  }
  tramo(0.2, 3.05, F1);
  tramo(3.12, 5.95, F1);
  tramo(6.25, 8.55, F2);

  // right end: dark blue panelled bay below a dark eave
  pano('frente', 8.75, 11.7, 3.45, 5.75, F2 - 0.02, 'liso', AZUL);
  for (let i = 0; i <= 6; i++) {
    const x = 8.75 + i * 0.483;
    caja(x, x + 0.05, 3.45, 5.75, F2 - 0.06, F2 + 0.02, 'metal', 0x2c3945);
  }
  caja(8.6, XR, 5.75, 5.95, F2 - 0.75, F2 + 0.05, 'metal', 0x34363a);

  // ---------- ground floor shopfronts ----------
  pano('frente', X0, XM, 0, 3.1, F1 - 0.01, 'liso', OSC);
  pano('frente', XM, XR, 0, 3.1, F2 - 0.01, 'liso', OSC);
  const loc = {vidrio: 0x20262b, marco: 0x3a3b3d, grosor: 0.06};
  ventana('frente', 0.2, 2.35, 0.45, 2.15, F1 - 0.01, {...loc, nx: 2, ny: 1});
  ventana('frente', 2.45, 3.55, 0.05, 2.15, F1 - 0.01, {...loc, nx: 2, ny: 1});
  ventana('frente', 3.65, 5.95, 0.45, 2.15, F1 - 0.01, {...loc, nx: 2, ny: 1});
  ventana('frente', 0.2, 5.95, 2.6, 2.98, F1 - 0.01, {...loc, nx: 5, ny: 1});
  aviso('frente', 0.45, 3.2, 2.17, 2.58, F1 - 0.05, 'CARTAGENA', {fondo: 0x25272b, tinta: 0xf0f0ea});
  // white menu board and simple white fish / fruit drawings on the glass
  aviso('frente', 3.72, 4.2, 1.15, 2.05, F1 - 0.09, 'MENU', {fondo: 0x25272b, tinta: 0xf0f0ea});
  function rombo(x, y, a, b) {
    const z = F1 - 0.085;
    cuad([x - a, y, z], [x, y - b, z], [x + a, y, z], [x, y + b, z], 'liso', 0xe6e6e0);
  }
  const dib = [[0.5, 1.75], [0.95, 1.35], [1.55, 1.7], [2.0, 1.2], [0.6, 0.95], [1.6, 0.85],
               [4.5, 1.7], [4.6, 1.0], [5.1, 1.4], [5.6, 1.75], [5.55, 0.95]];
  for (let i = 0; i < dib.length; i++) {
    const x = dib[i][0], y = dib[i][1];
    rombo(x, y, 0.16, 0.085);
    if (i % 2 === 0) rombo(x + 0.18, y, 0.05, 0.08);
  }
  // recessed right half: glazed shop and roller shutter
  ventana('frente', 6.3, 7.4, 0.05, 2.6, F2 - 0.01, {...loc, nx: 2, ny: 1});
  ventana('frente', 7.5, 8.9, 0.45, 2.6, F2 - 0.01, {...loc, nx: 2, ny: 1});
  pano('frente', 9.15, 11.6, 0, 2.75, F2 - 0.03, 'metal', 0x6d7378);
  for (let k = 0; k < 13; k++) {
    caja(9.15, 11.6, 0.1 + k * 0.2, 0.14 + k * 0.2, F2 - 0.06, F2, 'metal', 0x596066);
  }
  caja(9.05, 11.7, 2.75, 3.02, F2 - 0.16, F2 + 0.02, 'metal', 0x4b5055);

  // grey awnings
  function toldo(a, b, zf, zp) {
    inclinado(a, b, 3.12, zf, 3.55, zp, 'liso', 0x96928c);
    cuad([a, 3.09, zf], [b, 3.09, zf], [b, 3.5, zp], [a, 3.5, zp], 'liso', 0x77736e);
    caja(a, b, 2.98, 3.13, zf, zf + 0.05, 'liso', 0x85817b);
    for (const x of [a, (a + b) / 2 - 0.02, b - 0.05]) {
      caja(x, x + 0.05, 3.0, 3.07, zf, zp + 0.02, 'metal', 0x5a5a5a);
    }
  }
  toldo(X0, XM, -1.25, F1);
  toldo(XM + 0.02, XR, 0.3, F2);

  // floodlights on the parapet
  for (const x of [0.4, 0.95]) {
    caja(x + 0.1, x + 0.14, 6.68, 6.95, F1, F1 + 0.05, 'metal', 0x55585a);
    caja(x, x + 0.26, 6.92, 7.06, F1 - 0.15, F1 + 0.08, 'metal', 0x44474a);
  }

  // ---------- right side: weathered lower wall, pale upper cladding ----------
  pano('der', F2 + 0.02, ZB, 0, 6.0, XR + 0.01, 'concreto', 0xa8a49a);
  for (let i = 1; i < 6; i++) {
    const y = 6.1 + i * 0.4;
    pano('der', ZU, ZB, y, y + 0.03, XR + 0.012, 'liso', 0xaaa498);
  }
  for (let i = 0; i < 6; i++) {
    const y = 8.62 + i * 0.09;
    pano('der', ZU + 0.3, ZU + 3.0, y, y + 0.045, XR + 0.015, 'metal', 0x66686a);
  }
  // left party wall
  pano('izq', F1 + 0.02, ZB, 0, 6.0, X0 - 0.01, 'concreto', 0xaaa69e);

  // ---------- back ----------
  pano('fondo', X0, XR, 0, 3.1, ZB + 0.01, 'concreto', 0xa39f96);
  rejilla(X0 + 0.5, XR - 0.5, 4.1, 5.5, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  pano('fondo', 5.2, 6.2, 0, 2.2, ZB + 0.03, 'metal', 0x5b5f62);
  ventana('fondo', 1.5, 3.2, 1.1, 2.2, ZB + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 8.4, 10.1, 1.1, 2.2, ZB + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}

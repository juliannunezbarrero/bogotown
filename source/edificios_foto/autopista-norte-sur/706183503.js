export const medidas = { ancho: 10.3, fondo: 24.6, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xf0f0ee, BL2 = 0xe4e4e2, GR = 0xb9b7b1, MARCO = 0xdcdcd8, VID = 0x76858a;
  const NEGRO = 0x1c1c1f, X0 = 0.05, X1 = 10.2;
  const F = 0.8; // recessed ground floor plane

  // ---------- main volumes ----------
  caja(X0, X1, 0, 2.62, F, 15.15, 'liso', 0xe9e5e2);
  caja(X0, X1, 2.62, 5.5, 0, 15.15, 'liso', BL);
  caja(4.65, X1, 0, 5.4, 15.15, 19.7, 'liso', BL2);
  caja(0.25, 6.15, 0, 2.9, 19.7, 24.5, 'liso', BL2);
  caja(4.6, X1, 5.4, 5.52, 15.15, 19.7, 'concreto', GR);
  caja(0.25, 6.15, 2.9, 3.02, 19.7, 24.5, 'concreto', GR);

  // side piers and party wall framing the recessed ground floor
  caja(X0, 0.25, 0, 2.62, 0, F, 'liso', BL);
  caja(3.27, 3.5, 0, 2.62, 0, F, 'liso', BL);
  caja(9.95, X1, 0, 2.62, 0, F, 'liso', BL);

  // ---------- low pitched roof ----------
  const zr = 7.5, yr = 6.05;
  inclinado(X0, X1, 5.58, -0.4, yr, zr, 'concreto', 0xc4c2bc);
  inclinado(X0, X1, yr, zr, 5.5, 15.15, 'concreto', 0xb5b2aa);
  for (const x of [X0, X1]) {
    cuad([x, 5.5, 0], [x, 5.5, 15.15], [x, yr, zr], [x, 5.6, 0], 'liso', BL2);
  }
  caja(X0, X1, yr - 0.06, yr + 0.05, zr - 0.15, zr + 0.15, 'concreto', 0xa9a69f);
  // sheet joints
  for (let i = 1; i < 10; i++) {
    const x = X0 + i * (X1 - X0) / 10;
    inclinado(x - 0.03, x + 0.03, 5.6, -0.38, yr + 0.02, zr, 'concreto', 0x9d9a94);
  }

  // ribbed white eave fascia
  caja(X0, X1, 5.22, 5.56, -0.36, 0, 'liso', BL2);
  caja(X0, X1, 5.52, 5.6, -0.42, 0, 'liso', 0xf6f6f4);
  for (let i = 0; i < 56; i++) {
    const x = X0 + 0.04 + i * 0.18;
    caja(x, x + 0.1, 5.24, 5.52, -0.4, -0.36, 'liso', 0xfafaf8);
  }

  // ---------- upper floor windows ----------
  const banda = (cortes, y0, yt, y1, p) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana('frente', cortes[i], cortes[i + 1], y0, yt, p, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
      ventana('frente', cortes[i], cortes[i + 1], yt, y1, p, {vidrio: 0x566063, marco: MARCO, grosor: 0.04, saliente: 0.05, ny: 2});
    }
  };
  banda([0.47, 0.92, 1.82, 2.78, 3.2], 3.68, 4.68, 5.0, 0);
  banda([4.01, 4.5, 5.36, 5.86], 3.7, 4.7, 5.02, 0);
  banda([6.33, 6.84, 7.88, 8.94, 9.55], 3.7, 4.7, 5.02, 0);
  // sills
  caja(0.4, 3.27, 3.58, 3.68, -0.12, 0, 'liso', 0xf6f6f4);
  caja(3.95, 5.95, 3.59, 3.7, -0.14, 0, 'liso', 0xf6f6f4);
  caja(6.25, 9.65, 3.59, 3.7, -0.14, 0, 'liso', 0xf6f6f4);
  // projecting planter ledge of the left house
  caja(0.15, 3.8, 2.78, 3.26, -0.45, 0, 'liso', BL);
  caja(0.12, 3.83, 3.22, 3.3, -0.49, 0, 'liso', 0xf8f8f6);
  // projecting edge under the upper floor and joint between houses
  caja(X0, X1, 2.58, 2.68, -0.04, F, 'liso', BL2);
  pano('frente', 3.86, 3.88, 2.7, 5.2, -0.01, 'liso', 0xc9c9c6);
  // yellow alarm sticker
  pano('frente', 4.62, 4.84, 3.86, 4.08, -0.07, 'liso', 0xd9c928);

  // ---------- banners ----------
  caja(0.9, 2.76, 3.6, 4.55, -0.13, 0, 'liso', 0xf4f4f4);
  aviso('frente', 1.42, 2.74, 4.24, 4.53, -0.14, 'ARRIENDO', {fondo: 0xf4f4f4, tinta: 0x18181c});
  aviso('frente', 0.92, 1.4, 4.24, 4.53, -0.14, 'FINCA RAIZ', {fondo: 0xf4f4f4, tinta: 0x24406e});
  aviso('frente', 1.3, 2.74, 3.93, 4.23, -0.14, '2181001', {fondo: 0xf4f4f4, tinta: 0xc9302c});
  aviso('frente', 0.92, 2.74, 3.62, 3.92, -0.14, '313 261 7634', {fondo: 0xf4f4f4, tinta: 0xc9302c});

  caja(6.52, 9.2, 3.48, 4.7, -0.17, 0, 'liso', 0xf6f6f6);
  aviso('frente', 6.55, 9.17, 4.3, 4.68, -0.18, 'VENDEMOS', {fondo: 0xf6f6f6, tinta: 0x2c7a4b});
  aviso('frente', 6.55, 9.17, 3.9, 4.29, -0.18, '310 229 1560', {fondo: 0xf6f6f6, tinta: 0x1f2140});
  aviso('frente', 6.55, 9.17, 3.5, 3.89, -0.18, '310 481 3842', {fondo: 0xf6f6f6, tinta: 0x1f2140});

  // ---------- ground floor ----------
  const persiana = (a0, a1, y0, y1, n, fondo, color, lleno) => {
    pano('frente', a0, a1, y0, y1, F - 0.01, 'liso', fondo);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(a0, a1, y0 + i * h, y0 + (i + lleno) * h, F - 0.05, F, 'liso', color);
    }
  };
  const jamba = (x, y0, y1, c) => caja(x - 0.035, x + 0.035, y0, y1, F - 0.08, F, 'liso', c);
  // left house: three louvred leaves plus louvred door
  const hojas = [0.32, 0.86, 1.4, 1.94];
  for (let i = 0; i < 3; i++) {
    pano('frente', hojas[i], hojas[i + 1], 0.06, 2.1, F - 0.01, 'liso', 0xe6e6e6);
    persiana(hojas[i] + 0.11, hojas[i + 1] - 0.11, 0.28, 1.98, 17, 0x6f7276, 0xc9cbcd, 0.6);
  }
  for (const x of hojas) jamba(x, 0.06, 2.1, 0xf0f0f0);
  persiana(2.1, 3.13, 0.1, 2.08, 22, 0x7b7e82, 0xc3c5c8, 0.65);
  jamba(2.08, 0.06, 2.1, 0xf0f0f0);
  jamba(3.15, 0.06, 2.1, 0xf0f0f0);
  caja(0.28, 3.19, 2.08, 2.15, F - 0.08, F, 'liso', 0xf0f0f0);
  persiana(2.1, 3.15, 2.2, 2.5, 5, 0x7a7772, 0xd2cfc8, 0.55);

  // right house: slatted door on dark opening
  persiana(3.6, 5.3, 0.08, 2.08, 17, 0x1f1d1d, 0xe2dfda, 0.5);
  persiana(3.6, 5.3, 2.14, 2.52, 5, 0x3b3835, 0xd8d3ca, 0.5);
  jamba(3.6, 0.06, 2.54, 0xe8e6e2);
  jamba(4.45, 0.06, 2.1, 0xe8e6e2);
  jamba(5.3, 0.06, 2.54, 0xe8e6e2);
  // house number
  caja(5.46, 5.7, 2.36, 2.48, F - 0.03, F, 'liso', 0x4a4038);

  // large ground-floor window
  const cg = [5.9, 7.05, 8.2, 9.5];
  for (let i = 0; i < 3; i++) {
    ventana('frente', cg[i], cg[i + 1], 0.86, 2.2, F, {vidrio: 0x3f4a4c, marco: 0xe3e0da, grosor: 0.06});
    ventana('frente', cg[i], cg[i + 1], 2.2, 2.53, F, {vidrio: 0x6c6a63, marco: 0xe3e0da, grosor: 0.04, ny: 3});
  }
  caja(5.82, 9.58, 0.77, 0.86, F - 0.12, F, 'liso', 0xf2f0ee);
  caja(8.32, 9.36, 1.4, 2.08, F - 0.08, F, 'liso', 0xe9efea);
  aviso('frente', 8.34, 9.34, 1.86, 2.07, F - 0.09, 'ARRIENDO', {fondo: 0xe9efea, tinta: 0x2c7a4b});
  aviso('frente', 8.34, 9.34, 1.64, 1.85, F - 0.09, '310 481 3842', {fondo: 0xe9efea, tinta: 0x1f3a30});
  aviso('frente', 8.34, 9.34, 1.42, 1.63, F - 0.09, '310 229 1560', {fondo: 0xe9efea, tinta: 0x1f3a30});

  // ---------- forecourt and black fence ----------
  const zf = -1.4;
  caja(X0, X1, 0, 0.06, -1.46, F, 'ladrillo', 0xb07a68);
  caja(6.7, 9.95, 0.06, 0.12, -1.3, F, 'liso', 0x6f8746);
  caja(3.32, 3.46, 0, 0.32, -1.3, 0, 'liso', BL);
  caja(6.55, 6.7, 0, 0.3, -1.3, F, 'liso', BL);
  caja(8.25, X1, 0, 0.32, -1.48, -1.3, 'liso', BL2);
  caja(4.7, 5.05, 0, 0.25, -1.48, -1.28, 'liso', BL2);
  const postes = [0.1, 2.15, 4.68, 5.02, 6.5, 8.2, 10.13];
  for (const x of postes) caja(x - 0.045, x + 0.045, 0, 2.2, zf - 0.045, zf + 0.045, 'metal', NEGRO);
  for (const y of [0.36, 1.75]) caja(0.1, 10.13, y, y + 0.05, zf - 0.02, zf + 0.02, 'metal', NEGRO);
  for (let i = 1; i < 59; i++) {
    const x = 0.1 + i * 0.17;
    caja(x - 0.012, x + 0.012, x > 8.2 ? 0.32 : 0.14, 2.12, zf - 0.012, zf + 0.012, 'metal', NEGRO);
  }
  // gate locks
  caja(2.15, 2.42, 1.0, 1.12, zf - 0.04, zf + 0.04, 'metal', NEGRO);
  caja(6.5, 6.77, 1.0, 1.12, zf - 0.04, zf + 0.04, 'metal', NEGRO);

  // ---------- rooftop water tanks ----------
  const tanque = (cx, cz, r, y, h) => {
    const n = 12, c = 0x25272a;
    const aro = (ra, ya, rb, yb, col) => {
      for (let i = 0; i < n; i++) {
        const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
        cuad([cx + ra * Math.cos(a), ya, cz + ra * Math.sin(a)],
             [cx + ra * Math.cos(b), ya, cz + ra * Math.sin(b)],
             [cx + rb * Math.cos(b), yb, cz + rb * Math.sin(b)],
             [cx + rb * Math.cos(a), yb, cz + rb * Math.sin(a)], 'liso', col);
      }
    };
    caja(cx - r, cx + r, 5.45, y, cz - r, cz + r, 'concreto', 0x9c978e);
    aro(r * 0.82, y, r * 0.96, y + h * 0.82, c);
    aro(r * 1.06, y + h * 0.82, r * 1.06, y + h * 0.92, 0x33363a);
    aro(r * 0.96, y + h * 0.82, r * 1.06, y + h * 0.82, c);
    aro(r * 1.06, y + h * 0.92, 0.04, y + h, 0x2d3033);
  };
  tanque(0.75, 3, 0.45, 6.0, 1.15);
  tanque(1.7, 3.1, 0.38, 6.0, 0.98);
  tanque(8.15, 3, 0.46, 6.0, 1.1);

  // ---------- rear and patio elevations (inferred) ----------
  const op = {vidrio: VID, marco: MARCO, nx: 2};
  ventana('fondo', 0.8, 2.2, 3.7, 4.9, 15.15, op);
  ventana('fondo', 2.8, 4.1, 3.7, 4.9, 15.15, op);
  ventana('fondo', 0.8, 2.4, 0.9, 2.2, 15.15, op);
  ventana('fondo', 3.0, 3.9, 0.05, 2.2, 15.15, {vidrio: 0x5d686b, marco: MARCO});
  ventana('izq', 16.2, 18.4, 0.9, 2.2, 4.65, op);
  ventana('izq', 16.2, 18.4, 3.7, 4.8, 4.65, op);
  ventana('fondo', 7.0, 9.2, 0.9, 2.2, 19.7, op);
  ventana('fondo', 7.0, 9.2, 3.7, 4.8, 19.7, op);
  ventana('fondo', 1.0, 2.6, 0.9, 2.2, 24.5, op);
  ventana('fondo', 3.6, 5.2, 0.9, 2.2, 24.5, op);
}

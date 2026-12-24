export const medidas = { ancho: 18.0, fondo: 36.1, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x74503f, LAD2 = 0x8a5c47, BLANCO = 0xd9d8d2, CREMA = 0xb5ae93;
  const MADERA = 0x8a4b2b, OSCURO = 0x2b2622, VID = 0x39434a, BASE = 0x6d5a4e;
  const TEJAS = [0xa08c7e, 0x927b6d, 0xab998b, 0x9a7f70, 0x85736a];

  // Clay barrel tiles laid over a sloped plane (a = lower edge, b = upper edge)
  function tejado(x0, x1, ya, za, yb, zb, filas, paso) {
    if (za < zb) inclinado(x0, x1, ya, za, yb, zb, 'liso', BASE);
    else inclinado(x0, x1, yb, zb, ya, za, 'liso', BASE);
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    const w = (x1 - x0) / n, r = w * 0.4, h = Math.min(0.1, w * 0.36);
    for (let i = 0; i < n; i++) {
      const xc = x0 + (i + 0.5) * w;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const y0 = ya + (yb - ya) * t0 + (filas > 1 ? 0.045 : 0.01);
        const y1 = ya + (yb - ya) * t1 + 0.005;
        const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
        const c = TEJAS[(i * 3 + j * 7 + ((i * j) % 4)) % 5];
        cuad([xc - r, y0, z0], [xc, y0 + h, z0], [xc, y1 + h, z1], [xc - r, y1, z1], 'liso', c);
        cuad([xc, y0 + h, z0], [xc + r, y0, z0], [xc + r, y1, z1], [xc, y1 + h, z1], 'liso', c);
      }
    }
  }
  // Triangular gable end on the plane x
  function hastial(x, za, ya, zr, yr, zb, color) {
    cuad([x, ya, za], [x, ya, zb], [x, yr, zr], [x, (ya + yr) / 2, (za + zr) / 2], 'ladrillo', color);
  }

  // ---------- FRONT HOUSE ----------
  caja(0, 14.8, 0, 2.8, 1.4, 12.62, 'ladrillo', LAD);
  caja(1.4, 11.45, 0, 2.8, 0.12, 1.4, 'ladrillo', LAD);
  caja(14.45, 14.8, 0, 2.8, 0.12, 1.4, 'ladrillo', LAD);
  // eave slab, soffit and gutter
  caja(0, 14.8, 2.78, 2.93, -0.6, 12.6, 'liso', CREMA);
  caja(0, 14.8, 2.8, 2.96, -0.68, -0.6, 'metal', 0x8e8c72);
  // white column at the left corner
  caja(1.32, 1.68, 0, 2.79, -0.03, 0.3, 'liso', BLANCO);
  // brick plinth course
  caja(1.68, 11.45, 0, 0.14, 0.07, 0.12, 'ladrillo', 0x5c4136);

  // barred window
  ventana('frente', 4.5, 5.95, 0.2, 2.25, 0.12, {vidrio: VID, marco: 0x4a3a30, nx: 2, ny: 1, grosor: 0.07});
  for (let i = 1; i < 10; i++) {
    const x = 4.5 + i * 0.145;
    caja(x - 0.012, x + 0.012, 0.22, 2.23, 0.05, 0.12, 'metal', 0xb9b4a8);
  }
  [0.7, 1.22, 1.74].forEach(y => caja(4.5, 5.95, y - 0.012, y + 0.012, 0.045, 0.12, 'metal', 0xb9b4a8));
  caja(4.42, 6.03, 0.1, 0.2, 0.03, 0.12, 'ladrillo', LAD2);
  // wall lantern beside the window
  caja(3.8, 3.94, 1.95, 2.2, 0.0, 0.12, 'metal', 0xc8c5b8);

  // recessed, timber-framed glazed entrance
  caja(11.45, 14.45, 0, 0.12, 0.0, 1.4, 'ladrillo', 0x94705f);
  caja(11.45, 14.45, 2.5, 2.79, 0.2, 1.4, 'liso', 0x5a3523);
  ventana('frente', 11.55, 12.45, 0.12, 2.5, 1.4, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 1, ny: 1});
  ventana('frente', 12.45, 13.95, 0.12, 2.5, 1.4, {vidrio: 0x2f373b, marco: MADERA, grosor: 0.09, nx: 2, ny: 1});
  pano('frente', 13.95, 14.45, 0.12, 2.5, 1.38, 'liso', OSCURO);
  caja(11.55, 12.45, 1.12, 1.28, 1.3, 1.4, 'liso', 0xb0653a);
  caja(11.45, 11.6, 0.12, 2.5, 0.16, 0.34, 'liso', MADERA);
  caja(14.3, 14.45, 0.12, 2.5, 0.1, 0.28, 'liso', MADERA);
  caja(13.14, 13.17, 0.95, 1.4, 1.28, 1.4, 'metal', 0xc0b090);

  // main tiled roof
  const yR = 6.14, zR = 7.0, yE = 2.95, zE = -0.6;
  const yAt = z => yE + (z - zE) * (yR - yE) / (zR - zE);
  tejado(0, 14.8, yE, zE, yAt(3.0), 3.0, 8, 0.25);
  tejado(0, 6.6, yAt(3.0), 3.0, yR, zR, 6, 0.27);
  tejado(14.1, 14.8, yAt(3.0), 3.0, yR, zR, 6, 0.25);
  tejado(0, 14.8, 2.95, 12.6, yR, zR, 1, 0.4);
  hastial(0.01, zE, 2.92, zR, yR, 12.6, LAD);
  hastial(14.79, zE, 2.92, zR, yR, 12.6, LAD);
  caja(0, 14.8, yR - 0.08, yR + 0.14, zR - 0.13, zR + 0.13, 'liso', 0x8f7a6c);

  // white clerestory rising from the roof
  const yD = 5.3;
  caja(6.6, 14.1, yAt(3.0) - 0.15, yD, 3.0, 3.2, 'liso', BLANCO);
  [6.6, 14.1].forEach(x => {
    cuad([x, yAt(3.0), 3.0], [x, yD, 3.0], [x, yR, zR], [x, yAt(5.0), 5.0], 'liso', BLANCO);
  });
  ventana('frente', 7.2, 9.5, 4.68, 5.12, 3.0, {vidrio: 0x30383d, marco: 0x55534e, nx: 3, ny: 1, grosor: 0.05});
  ventana('frente', 11.9, 13.6, 4.68, 5.12, 3.0, {vidrio: 0x30383d, marco: 0x55534e, nx: 2, ny: 1, grosor: 0.05});
  caja(6.5, 14.2, yD - 0.03, yD + 0.07, 2.7, 3.2, 'liso', CREMA);
  tejado(6.5, 14.2, yD + 0.07, 2.7, yR + 0.03, zR, 5, 0.26);

  // side windows of the front house
  [[2.6, 4.0], [5.8, 7.2], [9.2, 10.8]].forEach(([a, b]) => {
    ventana('der', a, b, 0.9, 2.2, 14.8, {vidrio: VID, marco: 0x4a3a30, nx: 2, ny: 1});
  });

  // ---------- MIDDLE HOUSE ----------
  const X = 17.94;
  caja(0, X, 0, 3.4, 12.64, 22.45, 'ladrillo', LAD2);
  caja(0, X, 3.4, 3.5, 12.64, 22.45, 'liso', CREMA);
  tejado(0, X, 3.5, 12.64, 5.5, 17.55, 1, 0.42);
  tejado(0, X, 3.5, 22.45, 5.5, 17.55, 1, 0.42);
  hastial(0.01, 12.64, 3.48, 17.55, 5.5, 22.45, LAD2);
  hastial(X - 0.01, 12.64, 3.48, 17.55, 5.5, 22.45, LAD2);
  caja(0, X, 5.43, 5.63, 17.43, 17.67, 'liso', 0x8f7a6c);
  ventana('frente', 15.3, 16.3, 0.05, 2.3, 12.64, {vidrio: VID, marco: MADERA, nx: 1, ny: 1});
  ventana('frente', 16.6, 17.6, 0.9, 2.3, 12.64, {vidrio: VID, marco: 0xd0cec6, nx: 2, ny: 1});
  [[14.0, 15.6], [16.8, 18.4], [19.6, 21.2]].forEach(([a, b]) => {
    ventana('der', a, b, 0.9, 2.4, X, {vidrio: VID, marco: 0x4a3a30, nx: 2, ny: 1});
  });

  // ---------- LINK BESIDE THE LIGHT WELL ----------
  caja(0, 14.88, 0, 3.2, 22.45, 25.68, 'ladrillo', LAD2);
  techo(0, 14.88, 22.45, 25.68, 3.22, 'concreto', 0x8d8880);
  ventana('der', 23.0, 25.1, 0.2, 2.5, 14.88, {vidrio: VID, marco: 0x4a3a30, nx: 3, ny: 1});

  // ---------- REAR HOUSE ----------
  caja(0, X, 0, 3.4, 25.68, 35.95, 'ladrillo', LAD2);
  caja(0, X, 3.4, 3.5, 25.68, 35.95, 'liso', CREMA);
  tejado(0, X, 3.5, 25.68, 5.5, 30.8, 1, 0.42);
  tejado(0, X, 3.5, 35.95, 5.5, 30.8, 1, 0.42);
  hastial(0.01, 25.68, 3.48, 30.8, 5.5, 35.95, LAD2);
  hastial(X - 0.01, 25.68, 3.48, 30.8, 5.5, 35.95, LAD2);
  caja(0, X, 5.43, 5.63, 30.68, 30.92, 'liso', 0x8f7a6c);
  rejilla(0.8, 17.1, 0.8, 2.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 35.95, {vidrio: VID, marco: 0x4a3a30, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  [[27.2, 28.8], [32.4, 34.0]].forEach(([a, b]) => {
    ventana('der', a, b, 0.9, 2.4, X, {vidrio: VID, marco: 0x4a3a30, nx: 2, ny: 1});
  });
}

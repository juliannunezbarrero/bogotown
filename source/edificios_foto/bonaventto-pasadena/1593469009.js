export const medidas = { ancho: 9.1, fondo: 17.6, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e8, BLANCO2 = 0xd9dade, JUNTA = 0xb9bbc1, MARCO = 0x35241f;
  const VIDRIO = 0x6f7672, REJA = 0xd3d3c8, OSCURO = 0x2b2b2e, CUBIERTA = 0x8d8e8e;
  const ZA = 0.8, ZB = 1.15, ZR = 2.0; // upper wall, ground floor wall, right-hand recess

  // ---------- Volumes ----------
  caja(0, 7.75, 0, 2.8, ZB, 13.5, 'liso', BLANCO);
  caja(0, 7.75, 2.8, 5.9, ZA, 13.5, 'liso', BLANCO);
  caja(7.75, 9.1, 0, 5.8, ZR, 13.5, 'liso', BLANCO2);
  caja(4.0, 9.1, 0, 2.9, 13.5, 17.6, 'liso', BLANCO2);

  // ---------- Flat roof with deep white fascia ----------
  caja(0, 8.2, 5.88, 6.4, 0.45, 13.5, 'liso', BLANCO);
  caja(0, 8.2, 6.4, 6.46, 0.45, 0.62, 'metal', 0x4a4a4c);
  caja(8.12, 8.2, 6.4, 6.46, 0.62, 13.5, 'metal', 0x4a4a4c);
  caja(0, 0.1, 6.4, 6.46, 0.62, 13.5, 'metal', 0x4a4a4c);
  caja(0.1, 8.12, 6.4, 6.46, 13.4, 13.5, 'metal', 0x4a4a4c);
  techo(0.1, 8.12, 0.62, 13.4, 6.415, 'concreto', CUBIERTA);
  caja(8.2, 9.1, 5.76, 6.24, 1.5, 13.5, 'liso', BLANCO2);
  caja(7.75, 8.2, 5.76, 5.88, 1.5, 13.5, 'liso', BLANCO2);
  caja(8.2, 9.1, 6.24, 6.3, 1.5, 1.65, 'metal', 0x4a4a4c);
  techo(8.2, 9.1, 1.65, 13.5, 6.255, 'concreto', CUBIERTA);
  // skylight and roof hatch, set well back
  caja(3.0, 4.8, 6.4, 6.65, 6.4, 8.2, 'liso', BLANCO2);
  techo(3.1, 4.7, 6.5, 8.1, 6.665, 'vidrio', 0x8fa0a6);
  caja(5.8, 7.0, 6.4, 6.9, 10.2, 11.4, 'concreto', 0x9a9a98);
  // rear single-storey roof
  caja(4.0, 9.1, 2.9, 3.02, 17.45, 17.6, 'liso', BLANCO);
  caja(4.0, 4.15, 2.9, 3.02, 13.5, 17.45, 'liso', BLANCO);
  caja(8.95, 9.1, 2.9, 3.02, 13.5, 17.45, 'liso', BLANCO);
  techo(4.15, 8.95, 13.5, 17.45, 2.915, 'concreto', CUBIERTA);

  // ---------- Helpers ----------
  // diamond security lattice seen behind the panes
  const rombos = (a0, a1, y0, y1, p) => {
    const m = 1.3, h = y1 - y0, run = h / m, t = 0.022, z = p - 0.045;
    for (let c = a0 - run + 0.16; c < a1; c += 0.33) {
      const xa = Math.max(a0, c), xb = Math.min(a1, c + run);
      if (xb - xa < 0.06) continue;
      const ya = (xa - c) * m, yb = (xb - c) * m;
      cuad([xa, y0 + ya, z], [xb, y0 + yb - t, z], [xb, y0 + yb, z], [xa, y0 + ya + t, z], 'liso', REJA);
      cuad([xa, y1 - ya - t, z], [xb, y1 - yb, z], [xb, y1 - yb + t, z], [xa, y1 - ya, z], 'liso', REJA);
    }
  };
  const ventanal = (a0, a1, y0, y1, p, parteluces) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.07});
    rombos(a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p);
    for (const x of parteluces) caja(x - 0.035, x + 0.035, y0 + 0.05, y1 - 0.05, p - 0.075, p, 'metal', MARCO);
  };
  const junta = (a0, a1, y, p) => pano('frente', a0, a1, y - 0.012, y + 0.012, p - 0.012, 'liso', JUNTA);

  // ---------- Upper floor ----------
  ventanal(0.57, 3.3, 3.82, 5.6, ZA, [1.12, 2.75]);
  ventanal(4.25, 7.3, 3.82, 5.6, ZA, [4.75, 6.55]);
  caja(0.5, 3.37, 3.7, 3.82, ZA - 0.13, ZA, 'liso', BLANCO);
  caja(4.18, 7.37, 3.7, 3.82, ZA - 0.13, ZA, 'liso', BLANCO);
  for (const y of [4.25, 4.7, 5.15]) {
    junta(0, 0.55, y, ZA);
    junta(3.32, 4.23, y, ZA);
    junta(7.32, 7.75, y, ZA);
  }
  junta(0, 7.75, 3.4, ZA);
  // small floodlight under the eave
  caja(5.6, 5.85, 5.74, 5.88, 0.58, 0.8, 'metal', 0x55565a);

  // ---------- Ground floor ----------
  ventanal(0.7, 2.65, 0.7, 2.6, ZB, [1.12]);
  ventanal(3.3, 6.1, 0.65, 2.6, ZB, [5.58]);
  ventana('frente', 6.7, 7.35, 0.88, 2.5, ZB, {vidrio: 0x59605e, marco: MARCO, grosor: 0.08, saliente: 0.07});
  rombos(6.78, 7.27, 0.96, 2.42, ZB);
  for (const y of [1.15, 1.65, 2.15]) {
    junta(0.47, 0.68, y, ZB);
    junta(2.67, 3.28, y, ZB);
    junta(6.12, 6.68, y, ZB);
    junta(7.37, 7.75, y, ZB);
  }
  junta(0, 7.75, 0.42, ZB);
  // brown wall cabinet / plaque
  caja(0.04, 0.46, 1.6, 2.45, ZB - 0.09, ZB, 'metal', 0x3d211d);
  for (let i = 0; i < 4; i++) pano('frente', 0.09, 0.41, 1.68 + i * 0.13, 1.71 + i * 0.13, ZB - 0.1, 'metal', 0x5c3730);
  pano('frente', 0.13, 0.37, 2.24, 2.36, ZB - 0.1, 'liso', 0x8a7a70);
  // black logo and small paper notice on the large window
  aviso('frente', 5.64, 6.0, 2.17, 2.51, ZB - 0.085, 'a3', {fondo: 0x17171a, tinta: 0xf2f2f2});
  pano('frente', 5.15, 5.45, 1.8, 2.08, ZB - 0.06, 'liso', 0xd8dad6);
  // security camera under the overhang
  caja(0.18, 0.3, 2.68, 2.8, 0.92, 1.12, 'metal', 0x4b4b4e);

  // ---------- Clay-tile forecourt and low white brick wall ----------
  caja(0, 6.5, 0, 0.05, 0.12, ZB, 'ladrillo', 0x8a4a3b);
  caja(6.5, 7.75, 0, 0.05, 0.82, ZB, 'ladrillo', 0x8a4a3b);
  caja(7.75, 9.1, 0, 0.05, 0.85, ZR, 'ladrillo', 0x8a4a3b);
  caja(0, 0.22, 0, 0.55, 0.14, ZB, 'ladrillo', 0xc9c9c8);
  caja(0, 0.24, 0.55, 0.61, 0.13, ZB, 'concreto', 0xb0b0ae);

  // ---------- Recessed right bay, behind the white gate ----------
  ventana('frente', 7.9, 9.0, 3.72, 5.5, ZR, {vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: 2});
  rombos(7.97, 8.93, 3.79, 5.43, ZR);
  caja(7.82, 9.07, 3.61, 3.72, ZR - 0.12, ZR, 'liso', BLANCO);
  junta(7.75, 9.1, 2.85, ZR);
  caja(7.92, 8.88, 0.05, 2.35, ZR - 0.06, ZR, 'metal', MARCO);
  caja(7.99, 8.5, 0.1, 2.28, ZR - 0.1, ZR - 0.06, 'liso', 0x4b3027);
  pano('frente', 8.56, 8.82, 0.2, 2.25, ZR - 0.075, 'vidrio', VIDRIO);
  caja(8.41, 8.45, 1.0, 1.25, ZR - 0.14, ZR - 0.1, 'metal', 0xb8b8b8);
  baranda('frente', 7.75, 9.1, 0.05, 1.2, {alto: 2.5, color: 0xf0f0ee, cada: 0.13});
  caja(7.75, 7.83, 0, 2.7, 1.16, 1.24, 'metal', 0xf0f0ee);
  caja(9.02, 9.1, 0, 2.7, 1.16, 1.24, 'metal', 0xf0f0ee);
  caja(7.75, 9.1, 0.2, 0.26, 1.17, 1.23, 'metal', 0xf0f0ee);
  caja(7.75, 9.1, 1.4, 1.46, 1.17, 1.23, 'metal', 0xf0f0ee);

  // ---------- Party walls: blank, with a slab line ----------
  pano('izq', ZB, 13.5, 2.78, 2.82, -0.0, 'liso', JUNTA);
  pano('der', ZR, 13.5, 2.98, 3.02, 9.1, 'liso', JUNTA);

  // ---------- Back (inferred) ----------
  const atras = {vidrio: VIDRIO, marco: MARCO, nx: 2};
  ventana('fondo', 0.7, 3.2, 3.85, 5.4, 13.5, atras);
  ventana('fondo', 4.6, 6.4, 3.85, 5.4, 13.5, atras);
  ventana('fondo', 7.1, 8.6, 3.85, 5.4, 13.5, atras);
  ventana('fondo', 0.6, 2.2, 0.9, 2.4, 13.5, atras);
  ventana('fondo', 2.6, 3.5, 0.05, 2.4, 13.5, {vidrio: VIDRIO, marco: MARCO, ny: 2});
  ventana('fondo', 4.7, 6.5, 0.9, 2.4, 17.5 + 0.1, atras);
  caja(7.2, 8.1, 0, 2.2, 17.52, 17.6, 'metal', OSCURO);
  pano('fondo', 7.2, 8.1, 0, 2.2, 17.6 + 0.01, 'metal', OSCURO);
  ventana('izq', 14.4, 16.6, 0.9, 2.4, 4.0, atras);
}

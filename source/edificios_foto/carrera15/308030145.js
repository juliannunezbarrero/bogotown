export const medidas = { ancho: 19.0, fondo: 34.2, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdad8d2, BL2 = 0xcfcdc7, GR = 0xa9a9a5, OSC = 0x1c2524, VID = 0x84969c,
        VOSC = 0x3b4648, LAD = 0x8a5a4c, LAD2 = 0x74493f, TEC = 0x8b8a86, ROJO = 0xb8242c;

  // ---------- Main left volume ----------
  caja(0.1, 9.9, 0, 17.6, 1.2, 29.0, 'concreto', BL);
  caja(9.7, 12.7, 0, 17.6, 5.4, 29.0, 'concreto', BL);
  techo(0.35, 12.7, 1.45, 28.75, 17.63, 'concreto', TEC);
  // parapets
  caja(0.1, 9.9, 17.6, 18.1, 1.2, 1.45, 'concreto', BL);
  caja(0.1, 0.35, 17.6, 18.1, 1.45, 29.0, 'concreto', BL);
  caja(0.35, 12.7, 17.6, 18.1, 28.75, 29.0, 'concreto', BL);

  // full-height fin at the left end
  caja(0.02, 0.85, 0, 18.0, 0.12, 1.25, 'concreto', BL);

  // ---------- Projecting curtain wall ----------
  caja(0.85, 9.7, 5.0, 17.35, 0.06, 1.25, 'metal', OSC);
  ventana('frente', 0.9, 9.7, 5.1, 17.35, 0.06, {vidrio: VID, marco: OSC, grosor: 0.09, saliente: 0.06, nx: 8, ny: 8});
  ventana('der', 0.06, 1.2, 5.1, 17.35, 9.7, {vidrio: VID, marco: OSC, grosor: 0.09, saliente: 0.05, nx: 1, ny: 8});

  // white band under the curtain wall
  caja(0.5, 10.1, 3.9, 5.1, -0.35, 1.25, 'concreto', BL);
  caja(0.45, 10.15, 5.02, 5.14, -0.42, 1.2, 'concreto', BL2);
  pano('frente', 0.5, 10.1, 3.9, 3.98, -0.36, 'liso', GR);

  // ---------- Ground floor: bank ----------
  caja(0.1, 10.1, 0, 3.92, 1.0, 1.3, 'concreto', BL);
  // brick platform and steps
  caja(0.1, 12.7, 0, 0.19, -1.4, 1.2, 'ladrillo', LAD2);
  caja(0.1, 12.7, 0.19, 0.37, -1.05, 1.2, 'ladrillo', LAD);
  caja(0.1, 12.7, 0.37, 0.55, -0.7, 1.2, 'ladrillo', LAD);
  // sign fascia
  caja(0.85, 9.05, 3.02, 3.88, 0.92, 1.02, 'liso', 0xc9cac8);
  aviso('frente', 2.7, 7.9, 3.1, 3.8, 0.9, 'DAVIVIENDA', {fondo: 0xc9cac8, tinta: ROJO});
  // little house logo
  caja(1.82, 2.38, 3.1, 3.46, 0.87, 0.93, 'liso', 0xe08a2c);
  cuad([1.65, 3.44, 0.86], [2.55, 3.44, 0.86], [2.28, 3.8, 0.86], [1.92, 3.8, 0.86], 'liso', ROJO);
  pano('frente', 2.02, 2.18, 3.1, 3.34, 0.86, 'liso', ROJO);
  // shopfront
  pano('frente', 0.87, 1.55, 0.55, 3.0, 0.98, 'liso', 0x2c2b2b);
  ventana('frente', 1.6, 4.3, 0.55, 3.0, 1.0, {vidrio: 0x5f6f76, marco: 0xc4c6c6, grosor: 0.07, nx: 3, ny: 1});
  ventana('frente', 4.75, 6.85, 0.55, 3.0, 1.0, {vidrio: 0x5f6f76, marco: 0xc4c6c6, grosor: 0.07, nx: 3, ny: 1});
  ventana('frente', 6.85, 9.0, 0.55, 3.0, 1.0, {vidrio: 0x9fb0b2, marco: 0xc4c6c6, grosor: 0.07, nx: 2, ny: 1});

  // ---------- Round tower ----------
  const cx = 11.2, cz = 2.3, r = 1.5, H = 20.3, N = 20;
  caja(9.7, 12.7, 0, H, cz, 5.5, 'concreto', BL);
  const P = [];
  for (let i = 0; i <= N; i++) {
    const a = Math.PI * i / N;
    P.push([cx - r * Math.cos(a), cz - r * Math.sin(a)]);
  }
  for (let i = 0; i < N; i++) {
    const a = P[i], b = P[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'concreto', BL);
  }
  for (let i = 0; i < N; i += 2) {
    const a = P[i], b = P[i + 1], c = P[i + 2];
    cuad([cx, H, cz], [a[0], H, a[1]], [b[0], H, b[1]], [c[0], H, c[1]], 'concreto', BL2);
  }

  // ---------- Set-back right wing ----------
  caja(12.7, 18.98, 0, 17.8, 5.5, 29.0, 'concreto', BL);
  techo(12.95, 18.73, 5.75, 28.75, 17.83, 'concreto', TEC);
  caja(12.7, 18.98, 17.8, 18.4, 5.0, 5.75, 'concreto', BL);
  caja(18.73, 18.98, 17.8, 18.4, 5.75, 29.0, 'concreto', BL);
  caja(12.7, 18.73, 17.8, 18.4, 28.75, 29.0, 'concreto', BL);
  caja(12.7, 12.95, 17.6, 18.4, 5.75, 28.75, 'concreto', BL);
  // front layer with deep window recesses
  caja(13.35, 14.0, 8.0, 17.8, 5.0, 5.5, 'concreto', BL);
  caja(17.9, 18.98, 8.0, 17.8, 5.0, 5.5, 'concreto', BL);
  caja(12.7, 13.35, 17.4, 17.8, 5.0, 5.5, 'concreto', BL);
  const vy = [[9.3, 10.5], [12.35, 13.55], [15.4, 16.6]];
  let yb = 8.0;
  for (const [a, b] of vy) {
    caja(14.0, 17.9, yb, a, 5.0, 5.5, 'concreto', BL);
    ventana('frente', 14.0, 17.35, a, b, 5.5, {vidrio: VID, marco: OSC, grosor: 0.07, nx: 3, ny: 1});
    ventana('frente', 17.35, 17.9, a, b, 5.5, {vidrio: VOSC, marco: OSC, grosor: 0.07});
    yb = b;
  }
  caja(14.0, 17.9, yb, 17.8, 5.0, 5.5, 'concreto', BL);
  // vertical glass slot beside the tower
  ventana('frente', 12.72, 13.35, 8.2, 17.4, 5.5, {vidrio: VID, marco: OSC, grosor: 0.08, nx: 1, ny: 9});

  // ---------- Entrance portal ----------
  caja(12.7, 18.98, 6.25, 8.15, 1.4, 5.5, 'concreto', GR);
  techo(12.7, 18.98, 1.4, 5.0, 8.17, 'concreto', TEC);
  caja(12.15, 18.98, 6.2, 8.25, 1.02, 1.42, 'concreto', BL);
  caja(18.5, 18.98, 0, 6.25, 1.02, 5.5, 'concreto', BL);
  // sale banner
  const FB = 0xe2e0da;
  aviso('frente', 13.5, 17.7, 7.55, 8.15, 1.0, 'VENTA OFICINAS', {fondo: FB, tinta: ROJO});
  aviso('frente', 13.5, 17.7, 7.22, 7.55, 1.0, 'PISOS 4-5-6 AREA 960 mts²', {fondo: FB, tinta: ROJO});
  aviso('frente', 13.5, 17.7, 6.78, 7.22, 1.0, 'INFORMES: 314 346 50 15', {fondo: FB, tinta: 0x25306b});
  aviso('frente', 13.5, 17.7, 6.32, 6.78, 1.0, '310 807 64 72 - 310 875 04 71', {fondo: FB, tinta: 0x22242c});

  // entrance glazing
  ventana('frente', 12.75, 16.0, 1.5, 3.7, 5.5, {vidrio: VOSC, marco: 0x4b5150, grosor: 0.07, nx: 4, ny: 1});
  ventana('frente', 16.0, 18.5, 2.1, 3.7, 5.5, {vidrio: VOSC, marco: 0x4b5150, grosor: 0.07, nx: 2, ny: 1});
  ventana('frente', 12.75, 18.5, 3.7, 6.25, 5.5, {vidrio: VOSC, marco: 0x4b5150, grosor: 0.07, nx: 4, ny: 1});
  aviso('frente', 14.4, 15.5, 3.1, 3.65, 5.41, 'SE VENDE', {fondo: 0xb98a68, tinta: 0xf0e6da});

  // entrance stairs
  for (let i = 0; i < 8; i++) {
    const z0 = 1.3 + 0.35 * i, y0 = 0.1875 * i;
    caja(12.7, 15.6, y0, y0 + 0.1875, z0, 5.5, 'ladrillo', i % 2 ? LAD : LAD2);
  }
  // sloping white parapet between stairs and garage
  const pa = 15.6, pb = 15.95;
  for (const x of [pa, pb])
    cuad([x, 0, 1.3], [x, 0, 4.0], [x, 2.35, 4.0], [x, 0.95, 1.3], 'concreto', BL);
  inclinado(pa, pb, 0.95, 1.3, 2.35, 4.0, 'concreto', BL);
  pano('frente', pa, pb, 0, 0.95, 1.3, 'concreto', BL);
  caja(pa, pb, 0, 2.35, 4.0, 5.5, 'concreto', BL);
  // garage
  caja(15.95, 18.5, 0, 2.1, 5.2, 5.5, 'concreto', BL);
  pano('frente', 16.15, 18.35, 0, 1.65, 5.18, 'metal', 0x24282a);
  for (let i = 1; i < 8; i++)
    pano('frente', 16.15, 18.35, i * 0.2, i * 0.2 + 0.03, 5.165, 'metal', 0x4a4f51);
  aviso('frente', 16.3, 18.2, 1.74, 2.02, 5.18, 'PARQUEADERO', {fondo: BL, tinta: 0xa8812c});

  // ---------- Low rear volume ----------
  caja(3.05, 18.98, 0, 4.4, 29.0, 34.0, 'concreto', BL2);
  techo(3.25, 18.78, 29.0, 33.8, 4.43, 'concreto', TEC);
  caja(3.05, 18.98, 4.4, 4.9, 33.8, 34.0, 'concreto', BL2);
  caja(3.05, 3.25, 4.4, 4.9, 29.0, 33.8, 'concreto', BL2);
  caja(18.78, 18.98, 4.4, 4.9, 29.0, 33.8, 'concreto', BL2);
  rejilla(4.0, 18.0, 1.3, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 34.0, {vidrio: VOSC, marco: OSC, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});

  // ---------- Rear facade and left side (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = 6.3 + f * 3.05;
    rejilla(0.9, 18.2, y, y + 1.3, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 29.0, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
    }, {margenX: 0.3, margenY: 0});
    rejilla(10.0, 27.5, y, y + 1.3, 5, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0, y1, 0.1, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    }, {margenX: 0.6, margenY: 0});
  }

  // ---------- Rooftop ----------
  caja(9.7, 15.8, 17.6, 19.8, 9.0, 13.5, 'concreto', BL2);
  techo(9.7, 15.8, 9.0, 13.5, 19.83, 'concreto', TEC);
  pano('frente', 13.6, 14.5, 17.83, 19.6, 8.98, 'metal', 0x6a6d6d);
  caja(4.0, 5.6, 17.6, 18.6, 18.0, 19.6, 'metal', 0xa5a8a8);
  caja(6.4, 8.0, 17.6, 18.6, 18.0, 19.6, 'metal', 0xa5a8a8);
}

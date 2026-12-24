export const medidas = { ancho: 12.2, fondo: 23.2, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e7e1, TEJA = 0xa9694b, TEJA2 = 0xbd7d5b, TEJA3 = 0x935a42;
  const MADERA = 0x3b2b23, MADERA2 = 0x4b372c, VID = 0x4d5960, CORT = 0x939a9b, HIERRO = 0x25221f;

  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const sube = (p, h) => [p[0], p[1] + h, p[2]];
  // clay tile slope: a-b is the eave, d-c is the ridge
  function tejado(a, b, c, d, n){
    cuad(a, b, c, d, 'liso', TEJA3);
    for (let i = 0; i < n; i++){
      const t0 = (i + 0.08) / n, t1 = (i + 0.5) / n, t2 = (i + 0.92) / n;
      const col = i % 3 === 1 ? TEJA2 : TEJA;
      const e0 = sube(mix(a, b, t0), 0.01), e1 = sube(mix(a, b, t1), 0.08), e2 = sube(mix(a, b, t2), 0.01);
      const r0 = sube(mix(d, c, t0), 0.01), r1 = sube(mix(d, c, t1), 0.08), r2 = sube(mix(d, c, t2), 0.01);
      cuad(e0, e1, r1, r0, 'liso', col);
      cuad(e1, e2, r2, r1, 'liso', col);
    }
  }
  function canes(x0, x1, y0, y1, z0, z1, n){
    for (let i = 0; i < n; i++){
      const x = x0 + (x1 - x0 - 0.1) * i / (n - 1);
      caja(x, x + 0.1, y0, y1, z0, z1, 'liso', MADERA2);
    }
  }

  // ---------- Volumes ----------
  caja(0, 8.9, 0, 5.78, 0.2, 13.3, 'concreto', BLANCO);        // main body
  caja(8.9, 12.1, 0, 4.8, 1.3, 3.8, 'concreto', BLANCO);       // lower recessed body
  caja(8.9, 12.1, 0, 5.78, 3.8, 13.3, 'concreto', BLANCO);     // tall body behind it
  caja(0, 6.8, 0, 5.0, 13.3, 23.0, 'concreto', BLANCO);        // rear wing

  // ---------- Main roof ----------
  tejado([0, 5.65, -0.5], [8.9, 5.65, -0.5], [8.9, 7.1, 6.8], [0, 7.1, 6.8], 34);
  tejado([0, 5.79, 13.3], [8.9, 5.79, 13.3], [8.9, 7.1, 6.8], [0, 7.1, 6.8], 34);
  caja(0, 8.9, 7.04, 7.22, 6.68, 6.92, 'liso', TEJA);
  for (const x of [0.01, 8.89])
    cuad([x, 5.76, 6.8], [x, 5.76, 0.2], [x, 7.1, 6.8], [x, 5.76, 13.3], 'concreto', BLANCO);
  canes(0.05, 8.85, 5.5, 5.64, -0.42, 0.2, 18);
  caja(0, 8.9, 5.58, 5.65, -0.48, -0.42, 'liso', MADERA2);

  // Roof of the tall right body
  tejado([8.9, 5.7, 3.4], [12.1, 5.7, 3.4], [12.1, 6.7, 8.5], [8.9, 6.7, 8.5], 12);
  tejado([8.9, 5.79, 13.3], [12.1, 5.79, 13.3], [12.1, 6.7, 8.5], [8.9, 6.7, 8.5], 12);
  caja(8.9, 12.1, 6.64, 6.82, 8.38, 8.62, 'liso', TEJA);
  cuad([12.09, 5.76, 8.5], [12.09, 5.76, 3.8], [12.09, 6.7, 8.5], [12.09, 5.76, 13.3], 'concreto', BLANCO);
  canes(8.95, 12.05, 5.57, 5.7, 3.45, 3.8, 7);

  // Lower tile roof over the recess
  tejado([8.9, 4.74, 0.85], [12.1, 4.74, 0.85], [12.1, 5.36, 3.8], [8.9, 5.36, 3.8], 12);
  cuad([12.09, 4.7, 1.3], [12.09, 4.83, 1.3], [12.09, 5.35, 3.8], [12.09, 4.7, 3.8], 'concreto', BLANCO);
  canes(8.95, 12.05, 4.6, 4.73, 0.92, 1.3, 7);

  // Rear wing roof, ridge running front to back
  tejado([0, 5.0, 13.3], [0, 5.0, 23.0], [3.4, 5.72, 23.0], [3.4, 5.72, 13.3], 30);
  tejado([6.8, 5.0, 13.3], [6.8, 5.0, 23.0], [3.4, 5.72, 23.0], [3.4, 5.72, 13.3], 30);
  caja(3.28, 3.52, 5.66, 5.84, 13.3, 23.0, 'liso', TEJA);
  cuad([3.4, 4.98, 22.99], [0, 4.98, 22.99], [3.4, 5.72, 22.99], [6.8, 4.98, 22.99], 'concreto', BLANCO);

  // ---------- Tile skirt between storeys ----------
  tejado([0, 2.4, -0.85], [8.9, 2.4, -0.85], [8.9, 2.88, 0.2], [0, 2.88, 0.2], 34);
  canes(0.05, 8.85, 2.26, 2.39, -0.78, 0.2, 14);
  caja(0, 8.9, 2.32, 2.4, -0.84, -0.78, 'liso', MADERA2);

  // ---------- Upper floor, main facade ----------
  // Balcony door with curtains
  ventana('frente', 1.0, 2.9, 3.0, 5.3, 0.2, {vidrio: CORT, marco: MADERA, grosor: 0.12, saliente: 0.08, nx: 2, ny: 1});
  // Dark timber balcony
  caja(0.8, 3.3, 2.86, 3.02, -0.65, 0.2, 'liso', MADERA);
  caja(0.8, 3.3, 3.82, 3.93, -0.65, -0.53, 'liso', MADERA);
  caja(0.8, 3.3, 3.2, 3.28, -0.63, -0.55, 'liso', MADERA);
  for (let i = 0; i <= 14; i++){
    const x = 0.8 + 2.42 * i / 14, g = i % 7 === 0 ? 0.08 : 0.06;
    caja(x, x + g, 3.0, 3.84, -0.63, -0.55, 'liso', MADERA2);
  }
  for (const x of [0.8, 3.22]){
    caja(x, x + 0.08, 3.82, 3.93, -0.55, 0.2, 'liso', MADERA);
    caja(x, x + 0.08, 3.2, 3.28, -0.55, 0.2, 'liso', MADERA);
    for (let k = 0; k < 4; k++)
      caja(x + 0.01, x + 0.07, 3.0, 3.84, -0.42 + k * 0.16, -0.36 + k * 0.16, 'liso', MADERA2);
  }
  // Small high window
  ventana('frente', 3.95, 5.4, 4.55, 5.2, 0.2, {vidrio: VID, marco: MADERA, grosor: 0.08, nx: 2, ny: 1});

  // Projecting glazed timber bay
  caja(6.2, 8.75, 2.85, 5.5, -0.35, 0.2, 'liso', MADERA);
  ventana('frente', 6.25, 8.7, 3.72, 5.38, -0.35, {vidrio: CORT, marco: MADERA, grosor: 0.1, nx: 3, ny: 1});
  ventana('frente', 6.25, 8.7, 2.98, 3.68, -0.35, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 3, ny: 1});
  for (const [c, p] of [['izq', 6.2], ['der', 8.75]]){
    ventana(c, -0.32, 0.18, 3.72, 5.38, p, {vidrio: CORT, marco: MADERA, grosor: 0.06, saliente: 0.03});
    ventana(c, -0.32, 0.18, 2.98, 3.68, p, {vidrio: VID, marco: MADERA, grosor: 0.06, saliente: 0.03});
  }

  // ---------- Upper floor, recess: window behind an iron grille ----------
  ventana('frente', 9.85, 11.35, 2.95, 4.45, 1.3, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 2, ny: 1});
  caja(9.75, 11.45, 2.82, 2.9, 0.98, 1.3, 'metal', HIERRO);
  for (const y of [3.4, 3.95, 4.48]) caja(9.75, 11.45, y, y + 0.03, 0.98, 1.01, 'metal', HIERRO);
  for (let i = 0; i <= 11; i++){
    const x = 9.75 + 1.675 * i / 11;
    caja(x, x + 0.025, 2.88, 4.5, 0.98, 1.005, 'metal', HIERRO);
  }
  for (const x of [9.75, 11.42]) for (const y of [3.4, 4.48])
    caja(x, x + 0.03, y, y + 0.03, 1.0, 1.3, 'metal', HIERRO);

  // ---------- Ground floor ----------
  ventana('frente', 0.9, 3.1, 0.75, 2.1, 0.2, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 3, ny: 1});
  for (let i = 0; i <= 14; i++){
    const x = 0.9 + 2.17 * i / 14;
    caja(x, x + 0.03, 0.72, 2.13, 0.07, 0.2, 'metal', 0xe4e4df);
  }
  caja(0.8, 3.2, 0.62, 0.72, 0.05, 0.2, 'concreto', 0xd9d6ce);
  ventana('frente', 3.95, 5.4, 0.75, 2.1, 0.2, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 2, ny: 1});
  caja(3.85, 5.5, 0.62, 0.72, 0.05, 0.2, 'concreto', 0xd9d6ce);
  ventana('frente', 6.2, 8.6, 0.15, 2.15, 0.2, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 4, ny: 2});

  // Entrance in the recess: panelled timber door and sidelight
  caja(9.3, 10.4, 0, 2.3, 1.2, 1.3, 'liso', MADERA);
  rejilla(9.38, 10.32, 0.12, 2.2, 2, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 1.16, 1.2, 'liso', 0x65432f);
  }, {margenX: 0.05, margenY: 0.06});
  ventana('frente', 10.65, 11.7, 0.8, 2.25, 1.3, {vidrio: VID, marco: MADERA, grosor: 0.08, nx: 2, ny: 1});
  caja(9.2, 10.5, 0, 0.12, 0.98, 1.3, 'concreto', 0xa7745b);

  // Stone plinth and downpipe
  caja(0, 6.1, 0, 0.35, 0.14, 0.2, 'concreto', 0xb5a68b);
  caja(0.12, 0.2, 2.8, 5.6, 0.1, 0.2, 'metal', 0xcfcdc7);

  // ---------- Patio side and back (inferred) ----------
  for (const y of [0.9, 3.4]){
    for (const z of [14.6, 17.6, 20.6])
      ventana('der', z, z + 1.5, y, y + 1.2, 6.8, {vidrio: VID, marco: MADERA, nx: 2, saliente: 0.04});
    ventana('fondo', 1.0, 2.6, y, y + 1.2, 23.0, {vidrio: VID, marco: MADERA, nx: 2});
    ventana('fondo', 4.2, 5.8, y, y + 1.2, 23.0, {vidrio: VID, marco: MADERA, nx: 2});
  }
  ventana('fondo', 9.4, 11.4, 3.5, 4.9, 13.3, {vidrio: VID, marco: MADERA, nx: 2, saliente: 0.03});
  ventana('fondo', 9.4, 11.4, 0.1, 2.3, 13.3, {vidrio: VID, marco: MADERA, nx: 3, saliente: 0.03});
}

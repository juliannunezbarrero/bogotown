export const medidas = { ancho: 16.5, fondo: 38.6, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa3a097, CON2 = 0x7d7b75, LAD = 0x96543c, LAD2 = 0x854936;
  const NEG = 0x1d1f21, GRIS = 0x4a4d50, VID = 0x222b30, ORO = 0x86703f;
  const OXI = 0x7a4a3a, ZINC = 0x9a9ea1, ACERO = 0xb4b9bb, AZUL = 0x66788c;

  // square-section bar between two points (runs mostly along y/z)
  function barra(a, b, r, mat, col){
    const c = [[-r,-r],[r,-r],[r,r],[-r,r]];
    for (let i = 0; i < 4; i++){
      const p = c[i], q = c[(i + 1) % 4];
      cuad([a[0]+p[0], a[1], a[2]+p[1]], [a[0]+q[0], a[1], a[2]+q[1]],
           [b[0]+q[0], b[1], b[2]+q[1]], [b[0]+p[0], b[1], b[2]+p[1]], mat, col);
    }
  }
  // round concrete column
  function columna(x, z, r, y0, y1){
    const n = 10;
    for (let i = 0; i < n; i++){
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a);
      const xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa,y0,za], [xb,y0,zb], [xb,y1,zb], [xa,y1,za], 'concreto', 0x8b8982);
    }
  }

  // ---------- front plinth / brick paving tying the front together ----------
  caja(0.05, 12.7, 0, 0.06, 0.2, 5.2, 'ladrillo', 0x9a5f4b);

  // ---------- A: main concrete hall ----------
  caja(0.05, 9, 0, 6.95, 1.2, 22, 'concreto', CON2);
  caja(0.02, 9.6, 6.95, 7.3, 0.15, 22.2, 'concreto', CON);
  caja(0.02, 9.6, 7.3, 7.75, 0.15, 0.4, 'concreto', CON);
  caja(9.35, 9.6, 7.3, 7.75, 0.4, 22.2, 'concreto', CON);
  caja(0.02, 0.27, 7.3, 7.75, 0.4, 22.2, 'concreto', CON);
  caja(0.27, 9.35, 7.3, 7.75, 21.95, 22.2, 'concreto', CON);
  techo(0.27, 9.35, 0.4, 21.95, 7.32, 'concreto', 0x77766f);
  for (let i = 0; i < 3; i++){
    const z = 5 + i * 5;
    caja(2.2, 6.8, 7.3, 7.6, z, z + 2, 'metal', ZINC);
    techo(2.35, 6.65, z + 0.15, z + 1.85, 7.62, 'vidrio', 0x71858e);
  }

  // upper glazing: two bays between round columns
  const cols = [0.28, 4.45, 8.6];
  for (let b = 0; b < 2; b++){
    const x0 = cols[b] + 0.22, x1 = cols[b + 1] - 0.22;
    ventana('frente', x0, x1, 4.4, 6.1, 1.2, {vidrio: VID, marco: ORO, nx: 5, ny: 2, grosor: 0.06});
    ventana('frente', x0, x1, 6.32, 6.93, 1.2, {vidrio: 0x34414a, marco: 0x4b4638, nx: 5, ny: 1, grosor: 0.05});
    pano('frente', x0, x1, 3.95, 4.4, 1.18, 'liso', 0x26282a);
    // tilted hopper panes along the sill
    const w = (x1 - x0) / 5;
    for (let i = 0; i < 5; i++){
      inclinado(x0 + i*w + 0.05, x0 + (i+1)*w - 0.05, 4.02, 0.9, 4.4, 1.17, 'liso', 0x9ba19f);
    }
  }
  // rusty horizontal beam
  caja(0.05, 8.75, 6.1, 6.32, 0.98, 1.2, 'metal', OXI);
  for (const x of cols) columna(x, 0.95, 0.22, 0, 6.95);

  // canopy over the ground floor
  inclinado(0.05, 9, 3.6, -1.2, 3.95, 1.2, 'metal', GRIS);
  cuad([0.05,3.5,-1.2], [9,3.5,-1.2], [9,3.8,1.2], [0.05,3.8,1.2], 'metal', 0x2a2c2e);
  caja(0.05, 9, 3.34, 3.62, -1.25, -1.15, 'metal', 0x34373a);
  cuad([9,3.5,-1.2], [9,3.5,1.2], [9,3.95,1.2], [9,3.6,-1.2], 'metal', 0x34373a);
  for (let i = 0; i <= 8; i++){
    const x = 0.15 + i * 1.08;
    cuad([x,3.35,-1.15], [x,3.55,-1.15], [x,3.86,1.2], [x,3.6,1.2], 'metal', NEG);
  }
  // paired diagonal steel struts
  const puntales = [[0.12,0.85], [0.5,0.85], [2.2,5.05], [3.75,5.05], [6.5,8.35], [7.4,8.35]];
  for (const p of puntales) barra([p[0], 3.55, -1.08], [p[1], 6.2, 1.08], 0.045, 'metal', 0x73777b);

  // dark ground floor and painted brick pier
  pano('frente', 0.06, 7.9, 0, 3.8, 1.18, 'liso', NEG);
  ventana('frente', 0.55, 4.2, 0.45, 3.1, 1.16, {vidrio: 0x192023, marco: 0x2b2d2f, nx: 4, ny: 1});
  ventana('frente', 4.7, 6.5, 0.45, 3.1, 1.16, {vidrio: 0x192023, marco: 0x2b2d2f, nx: 2, ny: 1});
  ventana('frente', 6.7, 7.75, 0.08, 2.7, 1.16, {vidrio: 0x192023, marco: 0x3a3d40, nx: 2, ny: 1});
  caja(7.9, 9.05, 0, 3.75, 1.0, 1.4, 'ladrillo', AZUL);
  pano('der', 1.4, 4.2, 0, 3.75, 9.04, 'ladrillo', AZUL);

  // return side of the hall, visible beside the pavilion
  ventana('der', 1.5, 4.0, 4.3, 6.1, 9, {vidrio: VID, marco: ORO, nx: 3, ny: 2});
  ventana('der', 1.5, 4.0, 6.32, 6.9, 9, {vidrio: 0x34414a, marco: 0x4b4638, nx: 3, ny: 1});

  // rooftop sign
  caja(0.35, 4.5, 7.95, 9.2, 0.75, 0.95, 'metal', 0x303438);
  for (const x of [0.7, 2.4, 4.1]) caja(x, x + 0.1, 7.3, 8.2, 0.95, 1.1, 'metal', GRIS);
  aviso('frente', 0.4, 4.45, 8.0, 9.15, 0.73, 'SPINNING CENTER GYM', {fondo: 0x303438, tinta: 0xe3c62f});

  // ---------- B: glazed pavilion ----------
  caja(9, 12.55, 0, 2.9, 4.2, 9, 'ladrillo', LAD);
  caja(9, 12.55, 2.9, 5.25, 4.2, 9, 'liso', 0x25292b);
  ventana('frente', 9.1, 12.5, 2.95, 5.0, 4.2, {vidrio: 0x2b3639, marco: 0x55595b, nx: 3, ny: 1, grosor: 0.06});
  ventana('der', 4.3, 8.8, 2.95, 5.0, 12.55, {vidrio: 0x2b3639, marco: 0x55595b, nx: 4, ny: 1, grosor: 0.06});
  inclinado(9, 12.75, 5.3, 3.1, 6.6, 9, 'metal', ZINC);
  cuad([9,5.2,3.1], [12.75,5.2,3.1], [12.75,5.25,9], [9,5.25,9], 'metal', 0x2a2c2e);
  caja(9, 12.75, 5.15, 5.32, 3.05, 3.13, 'metal', 0x3c4043);
  cuad([12.74,5.2,3.1], [12.74,5.2,9], [12.74,6.6,9], [12.74,5.3,3.1], 'metal', 0x3c4043);
  for (let i = 1; i < 5; i++){
    const x = 9 + i * 0.75;
    inclinado(x - 0.02, x + 0.02, 5.33, 3.1, 6.63, 9, 'metal', 0x73777a);
  }
  // sign on the brick base
  caja(9.1, 11.3, 1.75, 2.75, 4.06, 4.2, 'liso', NEG);
  aviso('frente', 9.15, 11.25, 1.8, 2.7, 4.04, 'SPINNING CENTER', {fondo: NEG, tinta: 0xf0f0ec});

  // ---------- gym kiosk ----------
  caja(10.3, 12.6, 0.05, 1.2, 0.35, 2.0, 'metal', NEG);
  caja(10.3, 12.6, 1.2, 2.2, 1.7, 2.0, 'liso', 0x121415);
  caja(10.3, 10.38, 1.2, 2.2, 0.35, 1.7, 'metal', NEG);
  caja(12.52, 12.6, 1.2, 2.2, 0.35, 1.7, 'metal', NEG);
  caja(10.25, 12.65, 2.2, 2.65, 0.3, 2.05, 'metal', 0x25282a);
  inclinado(10.25, 12.65, 2.08, -0.15, 2.22, 0.32, 'metal', 0x6b6f72);
  aviso('frente', 10.35, 12.55, 2.24, 2.61, 0.28, 'SPINNING CENTER GYM', {fondo: NEG, tinta: 0xe8d33a});
  aviso('frente', 11.0, 11.9, 0.5, 0.95, 0.33, 'SIQUE', {fondo: NEG, tinta: 0x4fc3a5});
  aviso('der', 0.45, 1.9, 0.3, 1.9, 12.62, 'DÉBITO AUTOMÁTICO', {fondo: 0x26292d, tinta: 0xf2f2f2});

  // ---------- C: brick volume along the side street ----------
  caja(9, 15.4, 0, 7.1, 9, 21.3, 'ladrillo', LAD);
  caja(9.6, 15.42, 7.1, 7.3, 8.97, 9.2, 'concreto', 0x6f6a64);
  caja(15.2, 15.42, 7.1, 7.3, 9.2, 21.3, 'concreto', 0x6f6a64);
  techo(9.6, 15.2, 9.2, 21.3, 7.12, 'concreto', 0x77746d);
  // main door and window beside the pavilion
  caja(12.75, 15.0, 2.75, 2.9, 8.0, 9, 'concreto', CON2);
  ventana('frente', 13.0, 14.7, 0.05, 2.6, 9, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 13.2, 14.6, 4.0, 5.7, 9, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  // side windows
  ventana('der', 9.8, 11.0, 5.4, 6.4, 15.4, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('der', 12.6, 13.9, 3.9, 5.0, 15.4, {vidrio: 0x59666b, marco: 0xd8d5ca, nx: 2, ny: 1});
  ventana('der', 15.6, 17.4, 3.5, 5.6, 15.4, {vidrio: VID, marco: NEG, nx: 2, ny: 2});
  ventana('der', 18.9, 20.2, 3.5, 5.6, 15.4, {vidrio: VID, marco: NEG, nx: 2, ny: 2});
  for (const z of [15.5, 18.8]) caja(15.38, 15.48, 3.38, 3.5, z, z + (z < 17 ? 2.0 : 1.5), 'concreto', CON2);

  // brick stair tower on the roof
  caja(10.6, 14.2, 7.1, 9.45, 13, 17, 'ladrillo', LAD2);
  caja(10.55, 14.25, 9.45, 9.6, 12.95, 17.05, 'concreto', CON2);
  ventana('frente', 11.4, 13.4, 8.3, 9.1, 13, {vidrio: VID, marco: NEG, nx: 3, ny: 1});

  // galvanised ventilation duct
  caja(9.62, 10.7, 7.3, 7.85, 8.45, 9.0, 'metal', ACERO);
  caja(10.2, 10.75, 6.45, 7.3, 8.45, 9.0, 'metal', ACERO);
  caja(10.75, 12.3, 6.45, 6.95, 8.45, 9.0, 'metal', ACERO);
  for (const x of [11.2, 11.75, 12.25]) caja(x, x + 0.05, 6.42, 6.98, 8.42, 9.0, 'metal', 0x8d9294);
  caja(10.17, 10.78, 7.0, 7.05, 8.42, 9.0, 'metal', 0x8d9294);

  // brick garden wall and gate enclosing the side entrance
  caja(15.15, 15.4, 0, 2.3, 5.4, 9, 'ladrillo', LAD);
  caja(14.2, 15.4, 0, 2.3, 5.2, 5.45, 'ladrillo', LAD);
  caja(12.55, 15.15, 0, 0.06, 5.2, 9, 'ladrillo', 0x9a5f4b);
  baranda('frente', 12.65, 14.2, 0.05, 5.3, {alto: 2.0, color: 0x3b2a22, cada: 0.14});

  // ---------- D: rear brick wing with terrace ----------
  caja(9, 16.35, 0, 4.1, 21.4, 32.9, 'ladrillo', LAD);
  caja(9, 15.4, 0, 4.1, 21.25, 21.45, 'ladrillo', LAD);
  caja(16.1, 16.35, 4.1, 4.6, 21.4, 32.9, 'ladrillo', LAD2);
  techo(9, 16.1, 21.4, 32.9, 4.12, 'concreto', 0x8a7a6e);
  baranda('der', 21.5, 32.8, 4.6, 16.25, {alto: 0.8, color: 0x2a2b2c, cada: 0.2});
  caja(9, 14.6, 4.1, 7.0, 21.3, 32.9, 'ladrillo', LAD2);
  caja(9, 15.6, 7.0, 7.35, 21.35, 32.9, 'concreto', CON);
  for (let i = 0; i < 4; i++){
    const z = 21.8 + i * 2.8;
    ventana('der', z, z + 2.3, 4.2, 6.7, 14.6, {vidrio: VID, marco: 0x393b3c, nx: 3, ny: 1});
    ventana('der', z + 0.3, z + 1.9, 1.1, 2.8, 16.35, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  }
  for (const z of [21.6, 27.1, 32.5]) caja(15.3, 15.5, 4.1, 7.0, z, z + 0.2, 'concreto', CON2);

  // ---------- E: back volumes ----------
  caja(0.05, 9, 0, 6.6, 22, 33, 'ladrillo', LAD2);
  techo(0.05, 9, 22.2, 33, 6.62, 'concreto', 0x77746d);
  caja(0.05, 13.8, 0, 6.6, 32.9, 38.35, 'ladrillo', LAD2);
  caja(0.05, 13.8, 6.6, 6.85, 38.1, 38.35, 'concreto', CON2);
  caja(13.55, 13.8, 6.6, 6.85, 32.9, 38.1, 'concreto', CON2);
  techo(0.05, 13.55, 32.9, 38.1, 6.62, 'concreto', 0x77746d);
  rejilla(0.8, 13.2, 0.9, 6.2, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 38.35, {vidrio: VID, marco: 0x3a3c3d, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.5});
  ventana('der', 34.2, 36.8, 4.0, 5.6, 13.8, {vidrio: VID, marco: NEG, nx: 3, ny: 1});
  ventana('der', 34.2, 36.8, 1.0, 2.7, 13.8, {vidrio: VID, marco: NEG, nx: 3, ny: 1});
}

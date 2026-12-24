export const medidas = { ancho: 19, fondo: 32.2, alto: 20.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8674a, BR2 = 0x95583f, BR3 = 0xb67655;
  const VERDE = 0x5d614e, VERDE2 = 0x7b7e68;
  const MARCO = 0x2b2521, OSC = 0x25282b, CLARO = 0xc3c7c6, GRIS = 0x70787c, MED = 0x4a5257;
  const ROOF = 0x77736c, COP = 0x5b4038;
  const S = 2.9, T = 18.95, P = 19.7, R = 18.9;
  const PASO = 2.6, SILL = 3.95, HV = 1.65;

  // ---------- Upper volumes ----------
  caja(0, 1.5, S, T, 0.9, 28.1, 'ladrillo', BR);
  caja(1.5, 14, S, T, 0, 28.1, 'ladrillo', BR);
  caja(14, R, S, T, 0, 7.8, 'ladrillo', BR);
  caja(14, R, S, T, 9.9, 28.1, 'ladrillo', BR);
  caja(1.5, 6.3, 0, T, 28.1, 32.1, 'ladrillo', BR);

  // ---------- Ground floor, set back under the overhang ----------
  caja(0.3, 14, 0, S, 3, 28.1, 'ladrillo', BR2);
  caja(14, R, 0, S, 3, 7.8, 'ladrillo', BR2);
  caja(14, R, 0, S, 9.9, 28.1, 'ladrillo', BR2);
  caja(0.3, 6.1, 0, S, 1.2, 3, 'ladrillo', BR);
  caja(8.4, R, 0, S, 1.2, 3, 'ladrillo', BR);
  caja(18.3, R, 0, S, 0.1, 1.2, 'ladrillo', BR);
  // soffits
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, S - 0.01, z0], [x1, S - 0.01, z0], [x1, S - 0.01, z1], [x0, S - 0.01, z1], 'concreto', 0x8b8177);
  sof(1.5, R, 0, 3);
  sof(0, 1.5, 0.9, 3);
  sof(0, 0.3, 3, 28.1);
  sof(3.9, 6.2, -0.3, 0);
  sof(11.3, 13.5, -0.3, 0);
  sof(17.2, R, -0.35, 0);

  // ---------- Ribbed green concrete strips ----------
  for (const [a, b] of [[3.9, 6.2], [11.3, 13.5]]) {
    caja(a, b, S, 19.95, -0.3, 0.3, 'concreto', VERDE);
    const n = 15, w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * w + w * 0.22, a + i * w + w * 0.78, S, 19.95, -0.37, -0.3, 'concreto', VERDE2);
    }
  }
  // Right-hand projecting brick pier with raised parapet
  caja(17.2, R, S, 20.02, -0.35, 0.3, 'ladrillo', BR);
  caja(17.17, R, 20.02, 20.1, -0.38, 0.33, 'liso', COP);

  // ---------- Parapets and copings ----------
  const par = (x0, x1, z0, z1, top) => {
    caja(x0, x1, T, top, z0, z1, 'ladrillo', BR);
    caja(x0, x1, top, top + 0.06, z0, z1, 'liso', COP);
  };
  par(1.5, 3.9, 0, 0.25, P);
  par(6.2, 11.3, 0, 0.25, P);
  par(13.5, 17.2, 0, 0.25, P);
  par(0, 1.5, 0.9, 1.15, 19.4);
  par(1.5, 1.75, 0.25, 1.15, P);
  par(0, 0.25, 1.15, 28.1, 19.4);
  par(R - 0.25, R, 0.3, 7.8, P);
  par(R - 0.25, R, 9.9, 28.1, P);
  par(14, R - 0.25, 7.55, 7.8, 19.4);
  par(14, R - 0.25, 9.9, 10.15, 19.4);
  par(13.75, 14, 7.55, 10.15, 19.4);
  par(6.3, R - 0.25, 27.85, 28.1, 19.4);
  par(0.25, 1.5, 27.85, 28.1, 19.4);
  par(1.5, 1.75, 28.1, 32.1, 19.4);
  par(6.05, 6.3, 28.1, 32.1, 19.4);
  par(1.75, 6.05, 31.85, 32.1, 19.4);

  // ---------- Roof ----------
  techo(0.25, 1.5, 1.15, 27.85, T + 0.02, 'concreto', ROOF);
  techo(1.5, 13.75, 0.25, 27.85, T + 0.02, 'concreto', ROOF);
  techo(13.75, R - 0.25, 0.25, 7.55, T + 0.02, 'concreto', ROOF);
  techo(13.75, R - 0.25, 10.15, 27.85, T + 0.02, 'concreto', ROOF);
  techo(1.75, 6.05, 27.85, 31.85, T + 0.02, 'concreto', ROOF);
  caja(7.5, 11.5, T, 19.95, 12, 17, 'ladrillo', BR2);
  techo(7.5, 11.5, 12, 17, 19.97, 'concreto', 0x8a867e);
  caja(3, 4.4, T, 19.5, 9, 11, 'metal', 0x8f9496);
  caja(14.8, 16.2, T, 19.45, 16, 17.4, 'metal', 0x8f9496);

  // ---------- Main facade windows, six storeys ----------
  // glass tones by floor (bottom to top): curtains, blinds or dark glass
  const cIzq = [GRIS, GRIS, CLARO, MED, MED, MED];
  const cDer = [0x75634b, MED, MED, 0x9da5a8, 0xa9b0b0, GRIS];
  const dIzq = [CLARO, CLARO, CLARO, CLARO, CLARO, GRIS];
  const dDer = [GRIS, MED, CLARO, 0xa9b0b0, CLARO, GRIS];
  const bCol = [CLARO, MED, CLARO, CLARO, MED, CLARO];
  const aCol = [CLARO, OSC, CLARO, CLARO, GRIS, CLARO];
  const travesano = (a, b, y, p) => caja(a, b, y, y + 0.05, p - 0.07, p, 'metal', MARCO);

  for (let f = 0; f < 6; f++) {
    const y0 = SILL + f * PASO, y1 = y0 + HV;
    // soldier courses above and below the openings
    for (const [a, b] of [[1.5, 3.9], [6.2, 11.3], [13.5, 17.2]]) {
      pano('frente', a, b, y1, y1 + 0.22, -0.012, 'ladrillo', BR3);
      pano('frente', a, b, y0 - 0.22, y0, -0.012, 'ladrillo', BR2);
    }
    pano('frente', 0, 1.5, y1, y1 + 0.22, 0.888, 'ladrillo', BR3);
    pano('frente', 0, 1.5, y0 - 0.22, y0, 0.888, 'ladrillo', BR2);

    // far-left set-back bay
    ventana('frente', 0.3, 1.38, y0, y1, 0.9, {vidrio: aCol[f], marco: MARCO, nx: 2});
    // bay beside the first strip
    ventana('frente', 2.55, 3.9, y0, y1, 0, {vidrio: bCol[f], marco: MARCO, nx: 2});
    // wide central bay
    caja(8.62, 8.88, y0, y1, -0.05, 0, 'metal', MARCO);
    ventana('frente', 6.22, 8.65, y0, y1, 0, {vidrio: cIzq[f], marco: MARCO, nx: 2});
    ventana('frente', 8.85, 11.28, y0, y1, 0, {vidrio: cDer[f], marco: MARCO, nx: 2});
    travesano(6.22, 11.28, y0 + 0.3, 0);
    // right bay
    caja(15.05, 15.25, y0, y1, -0.05, 0, 'metal', MARCO);
    ventana('frente', 13.52, 15.08, y0, y1, 0, {vidrio: dIzq[f], marco: MARCO, nx: 2});
    ventana('frente', 15.22, 16.8, y0, y1, 0, {vidrio: dDer[f], marco: MARCO, nx: 2});
    travesano(13.52, 16.8, y0 + 0.22, 0);
  }

  // Horizontal blinds on the 4th and 6th floors, central-left window
  for (const f of [2, 4]) {
    const y0 = SILL + f * PASO;
    for (let k = 0; k < 9; k++) {
      pano('frente', 6.32, 8.55, y0 + 0.42 + k * 0.125, y0 + 0.5 + k * 0.125, -0.03, 'liso', 0xd3d5d2);
    }
  }
  // White security grilles on the lowest apartments
  const rejaBlanca = (a, b, y0, y1, p, nx, ny, c) => {
    for (let i = 1; i < nx; i++) {
      const x = a + (b - a) * i / nx;
      pano('frente', x - 0.015, x + 0.015, y0, y1, p, 'metal', c);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      pano('frente', a, b, y - 0.015, y + 0.015, p, 'metal', c);
    }
  };
  rejaBlanca(6.3, 8.58, SILL + 0.06, SILL + HV - 0.06, -0.05, 11, 5, 0xdedfda);
  rejaBlanca(2.62, 3.86, SILL + 0.06, SILL + HV - 0.06, -0.05, 7, 5, 0xdedfda);
  rejaBlanca(0.37, 1.31, SILL + 0.06, SILL + HV - 0.06, 0.85, 6, 5, 0xdedfda);

  // Building name on the brick band above the entrance
  aviso('frente', 6.7, 7.5, 3.6, 3.75, -0.02, 'Edificio', {fondo: BR, tinta: 0x241a17});
  aviso('frente', 6.6, 8.4, 3.26, 3.6, -0.02, 'PAJARES', {fondo: BR, tinta: 0x1c1513});
  aviso('frente', 6.4, 8.6, 3.0, 3.24, -0.02, 'AV. 116 Nº 22 - 72', {fondo: BR, tinta: 0x1c1513});

  // ---------- Ground floor front ----------
  const G = 1.2, HIERRO = 0x4b4035;
  // left premises: lattice door and barred window
  ventana('frente', 1.1, 2.05, 0.05, 2.45, G, {vidrio: 0x8b7c62, marco: HIERRO});
  rejaBlanca(1.17, 1.98, 0.12, 2.38, G - 0.05, 5, 9, HIERRO);
  ventana('frente', 2.15, 5.1, 0.6, 2.45, G, {vidrio: 0x9a8a6c, marco: HIERRO, nx: 3});
  rejaBlanca(2.22, 5.03, 0.67, 2.38, G - 0.05, 14, 6, HIERRO);

  // recessed residential entrance
  caja(6.1, 8.4, 0, 0.1, 1.3, 3, 'concreto', 0x6a5a50);
  ventana('frente', 6.15, 8.35, 0.1, 2.75, 3, {vidrio: 0x2c3234, marco: 0x6f6a62, nx: 3});
  aviso('frente', 6.35, 8.15, 1.1, 1.3, 2.93, 'EDIFICIO PAJARES', {fondo: 0x3a3f40, tinta: 0xd8d8d2});

  // hardware store
  aviso('frente', 8.5, 11.75, 2.62, 2.87, G - 0.06, 'FERRETERIA', {fondo: 0xe3c21f, tinta: 0xb02a1c});
  aviso('frente', 8.5, 11.75, 2.4, 2.62, G - 0.06, 'MATERIALES PARA CONSTRUCCION', {fondo: 0xe3c21f, tinta: 0x2a2a22});
  ventana('frente', 8.55, 10.7, 0.45, 2.38, G, {vidrio: 0x5a5c55, marco: 0xb9b6ab, nx: 3});
  const prod = [0xb23a2c, 0xd8b83a, 0x3f6f9c, 0xd9d6cb, 0x4d7a4a, 0xc9772f];
  rejilla(8.65, 10.6, 0.55, 2.28, 9, 5, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, G - 0.03, 'liso', prod[(i * 2 + j * 3 + i * j) % 6]);
  }, {margenX: 0.04, margenY: 0.07});
  ventana('frente', 10.8, 11.7, 0.03, 2.38, G, {vidrio: 0x1e1d1c, marco: 0x8c887e});
  // orange vertical banner on the brick pier
  pano('frente', 11.9, 12.35, 0.85, 2.4, G - 0.03, 'liso', 0xe58a1f);
  for (let k = 0; k < 6; k++) {
    pano('frente', 12.0, 12.25, 1.0 + k * 0.22, 1.12 + k * 0.22, G - 0.04, 'liso', 0x7c2a18);
  }

  // blue-signed shop
  ventana('frente', 12.7, 14.4, 0.5, 2.75, G, {vidrio: 0x4a545c, marco: 0xc9c9c4, nx: 2});
  rejaBlanca(12.77, 14.33, 1.45, 2.3, G - 0.05, 10, 3, 0xd6d6d0);
  aviso('frente', 12.78, 14.32, 2.3, 2.68, G - 0.07, 'PAPELERIA', {fondo: 0x27345f, tinta: 0xf0f0ea});
  aviso('frente', 12.78, 14.32, 0.6, 1.4, G - 0.07, 'SERVICIOS', {fondo: 0x2f7fc4, tinta: 0xffffff});
  // white door with glazed upper half
  caja(14.5, 15.5, 0, 2.75, G - 0.04, G, 'metal', 0xc8cac8);
  ventana('frente', 14.6, 15.4, 1.1, 2.65, G - 0.04, {vidrio: 0x8d979a, marco: 0xd5d6d3, nx: 2});

  // dark doorway and last shop
  ventana('frente', 15.7, 16.85, 0.03, 2.75, G, {vidrio: 0x141516, marco: 0x2a2827, nx: 2});
  ventana('frente', 16.95, 18.28, 0.4, 2.75, G, {vidrio: 0x24282b, marco: 0x2a2827, nx: 2});
  aviso('frente', 17.02, 18.2, 2.15, 2.62, G - 0.07, 'MATEUS', {fondo: 0x1c1b1a, tinta: 0xd6b765});
  // base course
  caja(2.15, 5.1, 0, 0.12, G - 0.05, G, 'concreto', 0x7d6d62);
  caja(12.7, 14.4, 0, 0.12, G - 0.05, G, 'concreto', 0x7d6d62);

  // ---------- Left side, light well and back ----------
  for (let f = 0; f < 6; f++) {
    const y0 = SILL + f * PASO, y1 = y0 + HV;
    for (const [z, w] of [[8, 1.2], [12.5, 1.8], [17.5, 1.2], [22.5, 1.8]]) {
      ventana('izq', z, z + w, y0 + 0.2, y1, 0, {vidrio: (f + Math.round(z)) % 3 ? MED : CLARO, marco: MARCO, nx: 2});
    }
    ventana('der', 8.1, 9.6, y0 + 0.2, y1, 14, {vidrio: MED, marco: MARCO, nx: 2});
    ventana('fondo', 7.2, 9.8, y0, y1, 28.1, {vidrio: f % 2 ? GRIS : CLARO, marco: MARCO, nx: 3});
    ventana('fondo', 11, 13.6, y0, y1, 28.1, {vidrio: f % 3 ? MED : CLARO, marco: MARCO, nx: 3});
    ventana('fondo', 15, 17.6, y0, y1, 28.1, {vidrio: f % 2 ? CLARO : GRIS, marco: MARCO, nx: 3});
    ventana('fondo', 2.6, 5.2, y0, y1, 32.1, {vidrio: f % 3 ? GRIS : CLARO, marco: MARCO, nx: 3});
    pano('fondo', 6.3, R, y0 - 0.22, y0, 28.112, 'ladrillo', BR2);
    pano('fondo', 1.5, 6.3, y0 - 0.22, y0, 32.112, 'ladrillo', BR2);
    pano('izq', 0.9, 28.1, y0 - 0.22, y0, -0.012, 'ladrillo', BR2);
  }
  ventana('fondo', 8, 10.4, 0.9, 2.4, 28.1, {vidrio: MED, marco: MARCO, nx: 2});
  ventana('fondo', 12, 13, 0.05, 2.3, 28.1, {vidrio: OSC, marco: MARCO});
  ventana('fondo', 15, 17.4, 0.9, 2.4, 28.1, {vidrio: MED, marco: MARCO, nx: 2});
}

export const medidas = { ancho: 27.4, fondo: 21.7, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x20242b, BLANCO = 0xdedcd5, GRIS = 0x9a9d9f, BEIGE = 0xc9c1b2;
  const VID = 0x8fa8a4, VIDOSC = 0x3d4c4e, VIDCL = 0xa9c6bf, ACERO = 0xb4b8ba;
  const X1 = 27.36, ZB = 21.6;

  // ---------- main volumes ----------
  caja(0.04, X1, 0, 16.5, 3.2, ZB, 'concreto', GRIS);
  caja(0.04, X1, 0, 4.3, 1.8, 3.2, 'liso', BLANCO);
  // first floor band and top fascia
  caja(0, 27.4, 4.3, 5.3, 0, 3.2, 'liso', NEGRO);
  caja(0, 27.4, 15.5, 16.5, 0, 3.2, 'liso', NEGRO);
  // soffits
  cuad([0.5,4.28,0.05],[27,4.28,0.05],[27,4.28,1.8],[0.5,4.28,1.8], 'liso', 0xd2cfc7);
  cuad([0.5,15.48,0.05],[26.9,15.48,0.05],[26.9,15.48,3.2],[0.5,15.48,3.2], 'liso', 0x30242a);
  for (let i = 0; i < 9; i++) {
    const x = 2 + i * 2.9;
    caja(x, x + 0.16, 15.43, 15.5, 1.0, 1.16, 'liso', 0xfff3d0);
    caja(x, x + 0.14, 4.24, 4.3, 0.4, 0.54, 'liso', 0xfff3d0);
  }
  // side frames: black front edge, pale inner faces
  caja(0, 0.5, 0, 15.5, 0, 0.6, 'liso', NEGRO);
  caja(0.04, 0.5, 0, 15.5, 0.6, 3.2, 'concreto', GRIS);
  caja(26.9, 27.4, 4.3, 15.5, 0, 0.6, 'liso', NEGRO);
  caja(26.9, X1, 4.3, 15.5, 0.6, 3.2, 'concreto', GRIS);
  caja(27.0, X1, 0, 4.3, 0.3, 1.8, 'liso', BLANCO);
  pano('der', 0.1, 3.2, 5.3, 15.5, 0.52, 'liso', BLANCO);
  pano('izq', 0.1, 3.2, 5.3, 15.5, 26.88, 'liso', BLANCO);
  // joints in the black cladding
  for (let i = 1; i < 20; i++) pano('frente', i * 1.37 - 0.01, i * 1.37 + 0.01, 4.3, 5.3, -0.01, 'liso', 0x3a4048);
  for (let i = 1; i < 20; i++) pano('frente', i * 1.37 - 0.01, i * 1.37 + 0.01, 15.5, 16.5, -0.01, 'liso', 0x3a4048);
  for (let y = 6.5; y < 15.4; y += 1.2) {
    pano('frente', 0, 0.5, y, y + 0.02, -0.01, 'liso', 0x3a4048);
    pano('frente', 26.9, 27.4, y, y + 0.02, -0.01, 'liso', 0x3a4048);
  }

  // ---------- recessed glazing behind the balconies ----------
  const pisos = [[5.3, 8.3], [9.0, 11.8], [12.5, 15.5]];
  for (const [a, b] of pisos) {
    pano('frente', 0.5, 10.3, a, b, 3.18, 'liso', BEIGE);
    pano('frente', 15.3, 26.9, a, b, 3.18, 'liso', BEIGE);
    ventana('frente', 0.8, 10.1, a + 0.05, b - 0.5, 3.17, {vidrio: VID, marco: 0x8d9290, grosor: 0.06, nx: 7, ny: 1});
    ventana('frente', 16.1, 26.6, a + 0.05, b - 0.5, 3.17, {vidrio: VID, marco: 0x8d9290, grosor: 0.06, nx: 8, ny: 1});
    caja(15.3, 15.95, a, b, 2.6, 3.2, 'liso', BLANCO);
  }

  // ---------- chamfered balconies ----------
  const ZF = 0.25, ZC = 1.9;
  function balcon(xa, xq, xc, y0, y1) {
    // xa: side wall, xq: bend, xc: end against the glazed shaft
    const l = Math.min(xa, xq), r = Math.max(xa, xq);
    pano('frente', l, r, y0, y1, ZF, 'liso', 0xe6e5e1);
    cuad([xq,y0,ZF],[xc,y0,ZC],[xc,y1,ZC],[xq,y1,ZF], 'liso', 0xd6d6d2);
    for (const [y, c] of [[y0, 0xbdb5a7], [y1, 0xb9b6ae]]) {
      cuad([xa,y,ZF],[xq,y,ZF],[xq,y,3.2],[xa,y,3.2], 'liso', c);
      cuad([xq,y,ZF],[xc,y,ZC],[xc,y,3.2],[xq,y,3.2], 'liso', c);
    }
    const n = Math.round((r - l) / 1.25);
    for (let i = 1; i < n; i++) {
      const x = l + (r - l) * i / n;
      pano('frente', x - 0.01, x + 0.01, y0, y1, ZF - 0.01, 'liso', 0xb0b0ac);
    }
    baranda('frente', l, r, y1, ZF + 0.08, {alto: 1.05, color: ACERO, vidrio: VIDCL, cada: 1.25});
    const z0 = ZF + 0.08, z1 = ZC + 0.08;
    cuad([xq,y1,z0],[xc,y1,z1],[xc,y1+1.0,z1],[xq,y1+1.0,z0], 'vidrio', VIDCL);
    cuad([xq,y1+1.0,z0],[xc,y1+1.0,z1],[xc,y1+1.06,z1],[xq,y1+1.06,z0], 'metal', ACERO);
    caja(xq - 0.03, xq + 0.03, y1, y1 + 1.06, z0 - 0.03, z0 + 0.03, 'metal', ACERO);
    // downlights
    for (let i = 0; i < 3; i++) {
      const x = l + (r - l) * (i + 0.5) / 3;
      caja(x, x + 0.13, y0 - 0.04, y0 + 0.02, 1.5, 1.63, 'liso', 0xf5efdc);
    }
  }
  for (const [y0, y1] of [[8.3, 9.0], [11.8, 12.5]]) {
    balcon(0.5, 8.1, 10.3, y0, y1);
    balcon(26.9, 16.3, 15.3, y0, y1);
  }
  // continuous first floor balustrade
  baranda('frente', 0.5, 26.9, 5.3, 0.12, {alto: 1.1, color: ACERO, vidrio: VIDCL, cada: 1.5});

  // ---------- central glazed shaft ----------
  caja(10.3, 15.3, 5.3, 15.5, 1.9, 3.2, 'vidrio', VIDCL);
  const CL = 0xd3dfda;
  caja(10.85, 11.3, 5.3, 12.9, 1.86, 1.92, 'liso', CL);
  caja(14.65, 15.15, 5.3, 12.9, 1.86, 1.92, 'liso', CL);
  caja(11.3, 14.65, 8.2, 9.2, 1.86, 1.92, 'liso', CL);
  caja(11.3, 14.65, 12.0, 12.9, 1.86, 1.92, 'liso', CL);
  ventana('frente', 11.3, 14.65, 5.35, 8.2, 1.87, {vidrio: 0x5d7472, marco: CL, grosor: 0.06, nx: 3, ny: 2});
  ventana('frente', 11.3, 14.65, 9.2, 12.0, 1.87, {vidrio: 0x5d7472, marco: CL, grosor: 0.06, nx: 3, ny: 2});
  ventana('frente', 10.9, 15.1, 12.95, 15.4, 1.88, {vidrio: 0x86a09c, marco: 0xa5b8b3, grosor: 0.05, nx: 3, ny: 1});
  for (let i = 0; i <= 4; i++) {
    const x = 10.3 + i * 1.24;
    caja(x, x + 0.04, 5.3, 15.5, 1.76, 1.92, 'metal', 0x9fb5af);
  }
  for (let j = 1; j < 6; j++) {
    const y = 5.3 + j * 1.7;
    caja(10.3, 15.3, y, y + 0.03, 1.79, 1.92, 'metal', 0x9fb5af);
    for (let i = 1; i < 4; i++) {
      const x = 10.32 + i * 1.24;
      caja(x - 0.07, x + 0.07, y - 0.06, y + 0.08, 1.73, 1.8, 'metal', 0xc4c9c8);
    }
  }

  // ---------- ground floor: left shop ----------
  caja(0.5, 9.4, 0, 4.3, 1.0, 1.8, 'liso', BLANCO);
  caja(0.7, 9.4, 3.45, 4.3, 0.65, 1.0, 'liso', 0xe8e6df);
  ventana('frente', 0.8, 4.9, 0.92, 3.42, 1.0, {vidrio: 0xc9bd96, marco: 0x9c9a8c, grosor: 0.05, nx: 4, ny: 1});
  ventana('frente', 4.9, 9.3, 0.92, 3.42, 1.0, {vidrio: VIDOSC, marco: ACERO, grosor: 0.05, nx: 5, ny: 1});
  pano('frente', 4.98, 7.5, 1.85, 2.65, 0.92, 'liso', 0x9fb9b5);
  pano('frente', 8.4, 9.25, 1.85, 2.65, 0.92, 'liso', 0x9fb9b5);
  pano('frente', 6.6, 7.3, 1.95, 3.05, 0.91, 'liso', 0xd5e2e2);
  caja(7.75, 7.8, 1.3, 2.8, 0.87, 1.0, 'metal', 0xd0d3d4);
  caja(8.05, 8.1, 1.3, 2.8, 0.87, 1.0, 'metal', 0xd0d3d4);

  // main lobby
  ventana('frente', 10.9, 14.3, 0.92, 4.0, 1.8, {vidrio: 0x2f3b3d, marco: 0x8f9596, grosor: 0.07, nx: 4, ny: 1});
  caja(10.95, 14.25, 3.2, 3.34, 1.7, 1.8, 'metal', ACERO);
  for (let i = 0; i < 4; i++) pano('frente', 11.0, 14.2, 1.65 + i * 0.27, 1.83 + i * 0.27, 1.72, 'liso', 0x8ba09e);
  // side glass door
  ventana('frente', 15.3, 16.35, 0.92, 4.0, 1.8, {vidrio: VIDOSC, marco: ACERO, grosor: 0.06, nx: 2, ny: 1});
  caja(15.6, 15.65, 1.3, 2.9, 1.68, 1.8, 'metal', 0xd0d3d4);
  // black portal
  caja(16.4, 16.75, 0, 4.3, 1.1, 1.8, 'liso', 0x17191d);
  caja(19.95, 20.3, 0, 4.3, 1.1, 1.8, 'liso', 0x17191d);
  caja(16.75, 19.95, 3.6, 4.3, 1.1, 1.8, 'liso', 0x17191d);
  ventana('frente', 16.75, 19.95, 0.92, 3.6, 1.8, {vidrio: 0x20282b, marco: 0x15171a, grosor: 0.08, nx: 4, ny: 1});

  // garage entrance
  pano('frente', 20.5, 25.0, 0, 3.1, 1.78, 'liso', 0x24272a);
  for (let i = 1; i < 10; i++) pano('frente', 20.5, 25.0, i * 0.31, i * 0.31 + 0.03, 1.77, 'metal', 0x3a3e41);
  function persiana(a, b, y0, y1) {
    pano('frente', a, b, y0, y1, 1.77, 'metal', 0x70777a);
    const n = Math.round((y1 - y0) / 0.16);
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      caja(a, b, y, y + 0.08, 1.69, 1.8, 'metal', 0xa5abad);
    }
  }
  persiana(20.4, 25.1, 3.15, 4.2);
  persiana(25.3, 26.1, 0.2, 4.2);
  persiana(26.18, 26.95, 0.2, 4.2);
  // red casino parking sign
  const ROJO = 0xc5282f;
  caja(21.3, 24.8, 3.05, 4.2, 1.5, 1.72, 'liso', ROJO);
  aviso('frente', 21.5, 22.3, 3.22, 4.03, 1.48, 'P', {fondo: 0xf4f0ee, tinta: ROJO});
  aviso('frente', 22.4, 24.75, 3.7, 4.15, 1.48, "Rock 'n Jazz", {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 22.4, 24.75, 3.43, 3.7, 1.48, 'CASINO', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 22.4, 24.75, 3.1, 3.43, 1.48, 'PARQUEADERO CLIENTES', {fondo: ROJO, tinta: 0xffffff});

  // building name
  aviso('frente', 10.6, 13.8, 4.38, 5.22, -0.03, 'Torre Piegato', {fondo: NEGRO, tinta: 0xf2f2f2});

  // thin dark canopy at the left
  caja(0.05, 4.3, 5.02, 5.14, -1.2, 0.05, 'metal', 0x24282c);
  for (let i = 0; i < 4; i++) caja(0.3 + i * 1.25, 0.36 + i * 1.25, 4.93, 5.02, -1.15, 0.05, 'metal', 0x33383c);

  // ---------- entrance steps and sloping stone forecourt ----------
  for (let i = 0; i < 5; i++)
    caja(0.5, 9.0, i * 0.18, (i + 1) * 0.18, -1.5 + i * 0.5, 1.0, 'concreto', i % 2 ? 0xb5aa9b : 0xaca192);
  inclinado(9.0, 20.3, 0.15, -1.5, 0.9, 1.8, 'concreto', 0xc9c6bf);
  pano('frente', 9.0, 20.3, 0, 0.15, -1.5, 'concreto', 0x8d877d);
  for (const x of [9.0, 20.3])
    cuad([x,0,-1.5],[x,0.15,-1.5],[x,0.9,1.8],[x,0,1.8], 'concreto', 0xa29b90);
  inclinado(14.3, 14.9, 0.165, -1.5, 0.915, 1.8, 'concreto', 0xa39a8c);

  // ---------- glazed top storey ----------
  caja(0.2, 27.2, 16.5, 18.6, 0.9, 21.4, 'liso', 0x596265);
  ventana('frente', 0.25, 27.15, 16.6, 18.55, 0.9, {vidrio: VID, marco: 0x30363a, grosor: 0.07, nx: 22, ny: 2});
  baranda('frente', 0.05, 27.35, 16.5, 0.1, {alto: 1.05, color: 0x8b979a, vidrio: VIDCL, cada: 1.4});
  // side parapets with clerestory above
  caja(27.05, X1, 16.5, 17.2, 0.6, ZB, 'concreto', GRIS);
  caja(0.04, 0.35, 16.5, 17.2, 0.6, ZB, 'concreto', GRIS);
  ventana('der', 0.95, 21.3, 17.2, 18.55, 27.2, {vidrio: 0x7f9c97, marco: 0x30363a, grosor: 0.07, nx: 16, ny: 1});
  ventana('izq', 0.95, 21.3, 17.2, 18.55, 0.2, {vidrio: 0x7f9c97, marco: 0x30363a, grosor: 0.07, nx: 16, ny: 1});
  // corner posts
  for (const x of [0.1, 27.1]) caja(x, x + 0.2, 16.5, 18.65, 0.45, 0.65, 'metal', 0x353b40);
  // roof slab, edge beam and rooftop pieces
  caja(0.04, X1, 18.6, 18.85, 0.4, ZB, 'metal', 0x2b3035);
  techo(0.3, 27.1, 0.7, 21.3, 18.87, 'concreto', 0x777b7c);
  for (let i = 0; i < 4; i++) {
    caja(3 + i * 5.8, 6.6 + i * 5.8, 18.85, 19.0, 4, 9, 'metal', 0x3b4145);
    techo(3.12 + i * 5.8, 6.48 + i * 5.8, 4.12, 8.88, 19.02, 'vidrio', VID);
  }
  caja(10.5, 15, 18.85, 19.2, 14, 18, 'concreto', 0x8b8e8f);

  // ---------- right party wall: black return and concrete joints ----------
  for (const y of [4.8, 8.6, 12.1, 15.5]) pano('der', 0.65, ZB, y, y + 0.05, 27.38, 'concreto', 0x7d8183);
  for (let i = 1; i < 6; i++) pano('der', i * 3.6, i * 3.6 + 0.03, 0, 17.15, 27.38, 'concreto', 0x868a8c);
  pano('der', 14.4, ZB, 0.1, 4.75, 27.375, 'concreto', 0xa39682);
  // left party wall joints
  for (const y of [4.8, 8.6, 12.1, 15.5]) pano('izq', 0.65, ZB, y, y + 0.05, 0.02, 'concreto', 0x7d8183);

  // ---------- rear facade (inferred) ----------
  for (const y of [5.0, 8.6, 12.1, 15.8]) pano('fondo', 0.04, X1, y, y + 0.2, 21.62, 'liso', 0xc4c3be);
  for (const y of [5.9, 9.5, 13.0]) {
    rejilla(1.2, 26.2, y, y + 2.0, 6, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: 0x708583, marco: 0x4b5154, nx: 3, ny: 1});
    }, {margenX: 0.5, margenY: 0});
  }
  ventana('fondo', 1.0, 26.4, 17.0, 18.5, 21.4, {vidrio: VID, marco: 0x30363a, nx: 18, ny: 1});
  pano('fondo', 11.5, 13.0, 0, 2.4, 21.63, 'metal', 0x565d61);
  ventana('fondo', 3, 9, 1.4, 3.4, ZB, {vidrio: 0x708583, marco: 0x4b5154, nx: 4, ny: 1});
  ventana('fondo', 16, 24, 1.4, 3.4, ZB, {vidrio: 0x708583, marco: 0x4b5154, nx: 5, ny: 1});
}

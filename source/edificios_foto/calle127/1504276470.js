export const medidas = { ancho: 13.1, fondo: 23.3, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, D = 23.3, H = 9.8;
  const ROJO = 0xb3242b, ROJO_OSC = 0x8c1b21, GRIS = 0x8f9293, GRIS_CL = 0xb9bcbc;
  const OSCURO = 0x3b3e41, MARCO = 0xc3c7c8, VID = 0x46545a, VID2 = 0x3a474d;
  const G = 1.0;      // glazing plane, recessed under the red fascia
  const RT = 9.1;     // roof level
  const FB = 6.9;     // underside of fascia

  // ---- Massing ----
  caja(0, W, 0, RT, G, D, 'concreto', GRIS);
  caja(0, W, FB, H, 0, G, 'liso', ROJO);
  // soffit under the projecting fascia
  cuad([0, FB - 0.01, 0], [W, FB - 0.01, 0], [W, FB - 0.01, G], [0, FB - 0.01, G], 'liso', 0x6d7072);
  // entrance plinth
  caja(0, W, 0, 0.18, 0.05, G, 'concreto', 0x9c9a94);

  // ---- Parapets ----
  caja(0, 0.2, RT, H, G, D, 'concreto', GRIS);
  caja(W - 0.2, W, RT, H, G, D, 'concreto', GRIS);
  caja(0.2, W - 0.2, RT, H, D - 0.2, D, 'concreto', GRIS);

  // ---- Red fascia: panel joints, coping, lower trim ----
  for (let i = 1; i < 7; i++) {
    const x = i * W / 7;
    if (x < 8.4 || x > 12.7) pano('frente', x - 0.012, x + 0.012, FB + 0.12, H - 0.1, -0.012, 'liso', ROJO_OSC);
  }
  caja(0, W, H - 0.09, H, -0.05, 0, 'metal', ROJO_OSC);
  caja(0, W, FB, FB + 0.1, -0.04, 0, 'metal', 0x74777a);

  // ---- "Los Coches" lettering ----
  aviso('frente', 8.6, 12.6, 7.85, 8.75, -0.02, 'Los Coches', {fondo: ROJO, tinta: 0xf4f2ee});

  // ---- Front structure: columns and beams ----
  const cols = [[0, 0.28], [6.45, 7.05], [12.84, W]];
  for (const c of cols) caja(c[0], c[1], 0.18, FB, 0.55, G, 'concreto', GRIS_CL);
  // intermediate beam between both glazed levels
  for (const b of [[0.28, 6.45], [7.05, 12.84]]) {
    caja(b[0], b[1], 4.02, 4.3, 0.78, G, 'metal', 0xd0d3d3);
    caja(b[0], b[1], 6.72, FB, 0.85, G, 'metal', OSCURO);
    caja(b[0], b[1], 0.18, 0.34, 0.88, G, 'metal', OSCURO);
  }

  // ---- Curtain wall ----
  const op = {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07};
  const op2 = {vidrio: VID2, marco: MARCO, grosor: 0.06, saliente: 0.07};
  // upper level: three panes per structural bay
  rejilla(0.28, 6.45, 4.3, 6.72, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, G, op);
  }, {margenX: 0, margenY: 0});
  rejilla(7.05, 12.84, 4.3, 6.72, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, G, op);
  }, {margenX: 0, margenY: 0});
  // ground level, left bay: showroom glass with a horizontal transom
  rejilla(0.28, 6.45, 0.34, 4.02, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, 1.5, G, op2);
    ventana('frente', a0, a1, 1.5, y1, G, op2);
  }, {margenX: 0, margenY: 0});
  // ground level, right bay: two showroom panes, then the entrance
  const m = (12.84 - 7.05) / 3;
  for (let i = 0; i < 2; i++) {
    const a = 7.05 + i * m;
    ventana('frente', a, a + m, 0.34, 1.5, G, op2);
    ventana('frente', a, a + m, 1.5, 4.02, G, op2);
  }
  const d0 = 7.05 + 2 * m, d1 = 12.84;
  caja(d0, d0 + 0.14, 0.18, 4.02, 0.72, G, 'metal', 0xd8dad8);
  caja(d1 - 0.14, d1, 0.18, 4.02, 0.72, G, 'metal', 0xd8dad8);
  caja(d0 + 0.14, d1 - 0.14, 3.72, 4.02, 0.72, G, 'metal', 0xd8dad8);
  ventana('frente', d0 + 0.14, d1 - 0.14, 2.75, 3.72, G, {vidrio: 0x7d8a8c, marco: 0xd8dad8, grosor: 0.06, saliente: 0.08});
  ventana('frente', d0 + 0.14, d1 - 0.14, 0.34, 2.75, G, {vidrio: 0x66757a, marco: 0xd8dad8, grosor: 0.08, saliente: 0.08, nx: 2});
  const dc = (d0 + d1) / 2;
  caja(dc - 0.14, dc - 0.1, 1.1, 1.9, 0.86, G, 'metal', 0xe2e2e0);
  caja(dc + 0.1, dc + 0.14, 1.1, 1.9, 0.86, G, 'metal', 0xe2e2e0);

  // ---- Signs on the glass ----
  // octagonal MG emblem
  const mx = 1.3, my = 5.25, r = 0.62, k = r * 0.4142, zf = G - 0.09;
  caja(mx - k, mx + k, my - r, my + r, zf, G, 'liso', 0xe6e6e4);
  caja(mx - r, mx - k, my - k, my + k, zf, G, 'liso', 0xe6e6e4);
  caja(mx + k, mx + r, my - k, my + k, zf, G, 'liso', 0xe6e6e4);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    cuad([mx + sx * k, my + sy * k, zf], [mx + sx * r, my + sy * k, zf],
         [mx + sx * k, my + sy * r, zf], [mx + sx * k, my + sy * k, zf], 'liso', 0xe6e6e4);
  }
  aviso('frente', mx - 0.42, mx + 0.42, my - 0.3, my + 0.3, zf - 0.015, 'MG', {fondo: 0x2b2a2e, tinta: 0xf5f5f5});
  // small blue sign beside the central column
  caja(7.17, 7.63, 2.5, 3.05, 0.9, G, 'liso', 0x2f78b5);
  aviso('frente', 7.19, 7.61, 2.52, 3.03, 0.885, 'P', {fondo: 0x2f78b5, tinta: 0xffffff});

  // ---- Side walls: blank party walls with shallow pilasters and joints ----
  for (const s of [['izq', -0.0], ['der', W]]) {
    const p = s[0] === 'izq' ? -0.012 + 0.012 : W;
    const off = s[0] === 'izq' ? p - 0.008 : p + 0.008;
    for (let i = 1; i < 5; i++) {
      const z = G + i * (D - G) / 5;
      pano(s[0], z - 0.15, z + 0.15, 0, RT, off, 'concreto', 0x808384);
    }
    pano(s[0], G, D, 4.05, 4.25, off, 'concreto', 0x7b7e7f);
  }

  // ---- Back facade ----
  const zb = D;
  rejilla(0.6, W - 0.6, 5.0, 6.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, y0, y1, zb - 0.07, {vidrio: VID, marco: 0x8b8f91, nx: 2, saliente: 0.07});
    pano('fondo', a0 + 0.2, a1 - 0.2, y0, y1, zb + 0.004, 'vidrio', VID);
  }, {margenX: 0, margenY: 0});
  pano('fondo', 1.2, 5.2, 0, 3.6, zb + 0.006, 'metal', 0x9da1a3);
  for (let i = 1; i < 9; i++) {
    pano('fondo', 1.2, 5.2, i * 0.4 - 0.015, i * 0.4 + 0.015, zb + 0.009, 'metal', 0x6f7375);
  }
  pano('fondo', 9.8, 10.9, 0, 2.2, zb + 0.006, 'metal', 0x565b5e);

  // ---- Roof: standing-seam metal deck, skylights and equipment ----
  techo(0.2, W - 0.2, G, D - 0.2, RT + 0.02, 'metal', 0xa3a7a8);
  for (let i = 1; i < 12; i++) {
    const x = 0.2 + i * (W - 0.4) / 12;
    caja(x - 0.03, x + 0.03, RT, RT + 0.08, G, D - 0.2, 'metal', 0x8d9193);
  }
  for (let j = 0; j < 3; j++) {
    const z = 4.2 + j * 5.2;
    for (const x of [2.4, 8.7]) {
      caja(x, x + 2, RT, RT + 0.22, z, z + 2.4, 'metal', 0x8b8f91);
      techo(x + 0.12, x + 1.88, z + 0.12, z + 2.28, RT + 0.235, 'vidrio', 0x8fa3aa);
    }
  }
  caja(5.6, 7.2, RT, RT + 0.62, 17.6, 19.2, 'metal', 0xb4b7b6);
  caja(5.6, 7.2, RT, RT + 0.62, 19.8, 21.4, 'metal', 0xb4b7b6);
  techo(5.85, 6.95, 17.85, 18.95, RT + 0.635, 'metal', 0x4a4e50);
  techo(5.85, 6.95, 20.05, 21.15, RT + 0.635, 'metal', 0x4a4e50);
}

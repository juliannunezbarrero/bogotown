export const medidas = { ancho: 15.3, fondo: 28.8, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6f7883, PANEL = 0xa3a5a8, NEGRO = 0x17181a, BR = 0xb79f7b, BR2 = 0xa88f6b;
  const BLANCO = 0xd9dadb, VID = 0x46545c, MARCO = 0x2c3034, AMA = 0xf0d92c, ALU = 0xa9adb0;
  const W = 15.3, F = 27.8, SOF = 7.5, TOP = 15.5, ROOF = 16.6, H = 17.3;

  // ---------- main massing ----------
  caja(0, W, 3.4, ROOF, 0.1, F, 'liso', GRIS);
  caja(0, W, 0, 3.4, 1.0, F, 'liso', GRIS);
  // parapet and roof
  caja(0, W, ROOF, H, 0.1, 0.35, 'liso', GRIS);
  caja(0, W, ROOF, H, F - 0.25, F, 'liso', GRIS);
  caja(0, 0.25, ROOF, H, 0.35, F - 0.25, 'liso', GRIS);
  caja(W - 0.25, W, ROOF, H, 0.35, F - 0.25, 'liso', GRIS);
  techo(0.25, W - 0.25, 0.35, F - 0.25, ROOF + 0.02, 'concreto', 0x85868a);
  caja(0, W, H - 0.07, H, 0.04, 0.4, 'metal', 0x59616b);
  // low rooftop equipment, hidden behind the parapet
  caja(3, 5, ROOF, ROOF + 0.5, 12, 14, 'metal', 0x9a9da0);
  caja(9.5, 12, ROOF, ROOF + 0.4, 17, 19.5, 'vidrio', 0x7d8c94);

  // ---------- ground floor ----------
  // left panelled wall
  caja(0, 5.1, 0, 3.4, 0.08, 1.0, 'liso', NEGRO);
  const izqP = [0.03, 0.62, 1.36, 2.1, 2.84, 3.58, 4.32, 5.08];
  for (let i = 0; i < izqP.length - 1; i++) {
    caja(izqP[i] + (i ? 0.07 : 0), izqP[i + 1] - 0.07, 0.08, 3.5, 0, 0.1, 'liso', PANEL);
  }
  // dark garage door, slightly recessed
  caja(5.1, 8.5, 0, 3.4, 0.25, 1.0, 'liso', 0x24262a);
  for (let i = 0; i <= 5; i++) {
    const x = 5.2 + i * 0.62;
    caja(x, x + 0.05, 0.05, 3.25, 0.21, 0.26, 'metal', 0x393c41);
  }
  caja(5.1, 8.5, 3.25, 3.45, 0.05, 0.3, 'metal', NEGRO);
  caja(8.35, 8.65, 0, 3.4, 0.05, 1.0, 'liso', NEGRO);
  // shopfront
  caja(8.65, 12.15, 0, 3.4, 0.25, 1.0, 'liso', 0x55585b);
  caja(8.65, 12.15, 0, 0.25, 0.1, 0.3, 'concreto', 0x85868a);
  ventana('frente', 8.7, 12.1, 0.25, 3.3, 0.25, {vidrio: 0x73858c, marco: ALU, grosor: 0.09, saliente: 0.09, nx: 3, ny: 1});
  [[8.84, 9.76], [9.96, 10.84]].forEach(function (q, k) {
    pano('frente', q[0], q[1], 0.55, 3.1, 0.225, 'liso', 0xd8cf42);
    for (let j = 0; j < 6; j++) {
      const y = 0.62 + j * 0.41;
      aviso('frente', q[0] + 0.04, q[1] - 0.04, y, y + 0.32, 0.21,
        (j + k) % 2 ? 'OIKOS' : 'STORAGE', {fondo: 0xe6dc55, tinta: 0x8a7d1e});
    }
  });
  // recessed entrance
  ventana('frente', 12.3, 13.95, 0.05, 2.95, 1.0, {vidrio: 0x2b3337, marco: ALU, grosor: 0.08, nx: 2, ny: 1});
  pano('frente', 12.15, 14.05, 2.95, 3.4, 0.98, 'liso', 0x3a3d40);
  caja(12.1, 12.25, 0, 3.4, 0.05, 1.0, 'metal', ALU);
  caja(13.98, 14.1, 0, 3.4, 0.05, 1.0, 'metal', ALU);
  techo(12.25, 13.98, 0.05, 1.0, 0.04, 'concreto', 0x8d8d8b);
  // dark pier with the street number
  caja(14.1, W, 0, 3.4, 0.05, 1.0, 'liso', 0x26282b);
  aviso('frente', 14.25, 15.05, 2.85, 3.15, 0.035, '79-26', {fondo: 0x26282b, tinta: 0xe2e2e2});
  pano('frente', 14.5, 14.85, 1.9, 2.3, 0.035, 'liso', 0xd8d8d5);
  caja(5.1, W, 3.38, 3.5, 0, 0.3, 'metal', NEGRO);

  // ---------- double-height striped cladding ----------
  pano('frente', 0, W, 3.4, SOF, 0.09, 'liso', NEGRO);
  for (let i = 0; i < 13; i++) {
    const a = 5.05 + i * 0.79, b = Math.min(a + 0.63, W);
    caja(a, b, 3.5, SOF, 0, 0.1, 'liso', PANEL);
    pano('frente', a, b, 5.48, 5.5, -0.004, 'liso', 0x8c8f92);
  }
  // MINIBODEGAS sign above the shopfront
  caja(10.0, 11.95, 3.45, 3.83, -0.1, 0.1, 'metal', NEGRO);
  aviso('frente', 10.03, 11.92, 3.48, 3.8, -0.115, 'MINIBODEGAS', {fondo: 0x111111, tinta: 0xf4f4f4});

  // ---------- large yellow sign ----------
  caja(0.08, 4.95, 3.55, 7.4, -0.1, 0.1, 'liso', AMA);
  const T = {fondo: AMA, tinta: 0x141414};
  const zs = -0.115;
  // roof logo
  cuad([0.95, 6.62, zs], [2.1, 7.2, zs], [2.1, 7.03, zs], [1.22, 6.62, zs], 'liso', 0x141414);
  cuad([2.1, 7.2, zs], [3.75, 6.68, zs], [3.45, 6.62, zs], [2.1, 7.03, zs], 'liso', 0x141414);
  aviso('frente', 3.15, 3.42, 6.92, 7.18, zs, '®', T);
  aviso('frente', 2.4, 3.75, 6.23, 6.58, zs, 'OIKOS', T);
  aviso('frente', 1.0, 3.8, 5.55, 6.22, zs, 'storage', T);
  pano('frente', 1.03, 3.78, 5.46, 5.52, zs, 'liso', 0x141414);
  aviso('frente', 1.05, 3.78, 4.99, 5.38, zs, 'MINIBODEGAS', {fondo: 0x141414, tinta: AMA});
  aviso('frente', 1.28, 4.25, 4.2, 4.91, zs, '333 600 4000', T);
  // phone icon
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5, cx = 1.04, cy = 4.56;
    cuad([cx + 0.2 * Math.cos(a), cy + 0.2 * Math.sin(a), zs], [cx + 0.2 * Math.cos(b), cy + 0.2 * Math.sin(b), zs],
      [cx + 0.155 * Math.cos(b), cy + 0.155 * Math.sin(b), zs], [cx + 0.155 * Math.cos(a), cy + 0.155 * Math.sin(a), zs], 'liso', 0x141414);
  }
  cuad([0.95, 4.65, zs], [1.02, 4.67, zs], [1.15, 4.49, zs], [1.09, 4.44, zs], 'liso', 0x141414);
  aviso('frente', 1.1, 3.98, 3.85, 4.14, zs, 'WWW.OIKOS-STORAGE.COM', T);

  // ---------- projecting brick volume ----------
  const X0 = 0.4, X1 = 14.9, ZF = -0.95, ZI = -0.77;
  caja(X0, X1, SOF, TOP, ZI, 0.1, 'ladrillo', BR);
  const br = function (a, b, c, d) { caja(a, b, c, d, ZF, ZI, 'ladrillo', BR); };
  const G = [0.9, 5.75, 8.65, 12.5];            // large window opening
  const C1 = [8.35, 10.9], C2 = [11.7, 14.4];   // right-hand window columns
  const Y0 = 8.75, Y1 = 14.9;
  br(X0, X1, SOF, G[2]);
  br(X0, G[0], G[2], TOP);
  br(G[0], G[1], G[3], TOP);
  br(G[1], C1[0], G[2], TOP);
  br(C1[0], C1[1], G[2], Y0);
  br(C1[0], C1[1], Y1, TOP);
  br(C1[1], C2[0], G[2], TOP);
  br(C2[0], C2[1], G[2], Y0);
  br(C2[0], C2[1], Y1, TOP);
  br(C2[1], X1, G[2], TOP);
  // coping and soffit
  caja(X0 - 0.03, X1 + 0.03, TOP, TOP + 0.08, ZF - 0.04, 0.1, 'metal', 0x5c5a55);
  caja(X0, X1, SOF - 0.06, SOF, ZF + 0.03, 0.1, 'liso', 0x55534f);

  // rough brick: staggered courses in slight relief
  const zonas = [[X0, G[1], 12.7, 15.4], [G[1] + 0.1, C1[0] - 0.05, 8.7, 15.4], [X0, X1, 7.65, 8.55], [C1[1] + 0.05, C2[0] - 0.05, 8.8, 14.8]];
  zonas.forEach(function (z, k) {
    const n = Math.floor((z[3] - z[2]) / 0.24), w = z[1] - z[0];
    for (let j = 0; j < n; j++) {
      const m = Math.max(1, Math.round(w / 2.6));
      for (let i = 0; i < m; i++) {
        const s = w / m, f = ((i * 37 + j * 53 + k * 19) % 17) / 17;
        const a = z[0] + i * s + f * s * 0.4, y = z[2] + j * 0.24;
        caja(a, a + s * 0.55, y, y + 0.045, ZF - 0.022, ZF + 0.01, 'ladrillo', (i + j) % 2 ? BR2 : 0xc3ab87);
      }
    }
  });

  // large two-storey window with its intermediate slab band
  ventana('frente', G[0], G[1], G[2], 10.42, ZI, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 4, ny: 1});
  pano('frente', G[0], G[1], 10.42, 10.78, ZI - 0.02, 'vidrio', 0x7b8584);
  ventana('frente', G[0], G[1], 10.78, G[3], ZI, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 4, ny: 1});
  for (let i = 1; i < 4; i++) {
    const x = G[0] + i * (G[1] - G[0]) / 4;
    caja(x - 0.025, x + 0.025, 10.42, 10.78, ZI - 0.05, ZI, 'metal', MARCO);
  }

  // right-hand columns: three storeys with white spandrels
  [C1, C2].forEach(function (c) {
    pano('frente', c[0], c[1], Y0, Y1, ZI - 0.01, 'liso', BLANCO);
    [[8.75, 10.5], [11.2, 12.85], [13.5, 14.9]].forEach(function (v) {
      ventana('frente', c[0], c[1], v[0], v[1], ZI - 0.01, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
    });
    caja(c[0], c[1], Y0 - 0.06, Y0, ZF - 0.04, ZF + 0.05, 'concreto', 0xb5a184);
  });

  // floodlights under the overhang
  [1.6, 4.0, 6.4, 8.8, 11.2, 13.6].forEach(function (x) {
    caja(x, x + 0.35, SOF - 0.16, SOF - 0.05, -0.8, -0.55, 'metal', 0xc9cbcc);
  });
  // security camera on the right
  caja(14.6, 14.7, 4.7, 4.8, -0.35, 0.02, 'metal', 0xe4e4e4);

  // ---------- blank party walls with discreet joints ----------
  [3.5, 7.5, 10.6, 13.6].forEach(function (y) {
    pano('izq', 0.1, F, y, y + 0.04, -0.005, 'liso', 0x5d6670);
    pano('der', 0.1, F, y, y + 0.04, W + 0.005, 'liso', 0x5d6670);
  });
  for (let i = 1; i < 5; i++) {
    const z = i * F / 5;
    pano('izq', z, z + 0.04, 3.5, H - 0.1, -0.005, 'liso', 0x5d6670);
    pano('der', z, z + 0.04, 3.5, H - 0.1, W + 0.005, 'liso', 0x5d6670);
  }

  // ---------- rear facade ----------
  rejilla(0.8, W - 0.8, 7.8, 16.2, 4, 3, function (a, b, c, d) {
    ventana('fondo', a, b, c, d, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.55});
  pano('fondo', 1.2, 4.4, 0.05, 3.1, F + 0.01, 'metal', 0x3b3f44);
  pano('fondo', 11.8, 12.8, 0.05, 2.2, F + 0.01, 'metal', 0x3b3f44);
  pano('fondo', 0, W, 3.5, 3.56, F + 0.01, 'liso', 0x5d6670);
  pano('fondo', 0, W, 7.5, 7.56, F + 0.01, 'liso', 0x5d6670);
}

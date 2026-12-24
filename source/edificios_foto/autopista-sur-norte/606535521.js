export const medidas = { ancho: 17, fondo: 28, alto: 27.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x74736f, GRISC = 0x96948e, OSC = 0x4a4a49, AZUL = 0x1d3796, AZULD = 0x152a78;
  const CIAN = 0x2f7488, TEAL = 0x22596a, MALLA = 0x2b2a2b, MARCO = 0x34373a;
  const VID = 0x5d6b70, VIDC = 0xb4c0be, NAR = 0xe4683c;
  const N = 7, F = 3.1, B0 = 4.1, TOP = 26.3;
  const X0 = 1.95, X1 = 12.85, ZF = 0.3, ZB = 26;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 3.7, 1.1, ZB, 'concreto', GRIS);
  caja(X0, X1, 3.7, TOP, ZF, ZB, 'concreto', GRIS);

  // Parapet and roof
  techo(X0, X1, ZF, ZB, TOP + 0.01, 'concreto', 0x85837d);
  caja(1.7, 13.1, TOP - 0.45, TOP + 0.4, 0, 0.35, 'concreto', GRISC);
  caja(1.7, 2.0, TOP - 0.45, TOP + 0.4, 0.35, ZB, 'concreto', GRISC);
  caja(12.8, 13.1, TOP - 0.45, TOP + 0.4, 0.35, ZB, 'concreto', GRISC);
  caja(1.7, 13.1, TOP - 0.45, TOP + 0.4, ZB - 0.25, ZB + 0.05, 'concreto', GRISC);
  caja(5.2, 9.2, TOP, 27.8, 13, 18, 'concreto', GRISC);
  techo(5.2, 9.2, 13, 18, 27.8, 'concreto', 0x7d7b76);
  pano('frente', 6.6, 7.5, TOP + 0.02, 27.6 - 0.1, 12.98, 'metal', OSC);
  caja(3.4, 4.6, TOP, 27.1, 20, 21.6, 'metal', 0x9a9c9c);
  caja(9.8, 11.2, TOP, 27.0, 20, 21.6, 'metal', 0x9a9c9c);

  // Fascia over the ground floor
  caja(1.7, 13.1, 3.65, 4.3, -0.05, 1.5, 'concreto', GRISC);

  // ---------- Glazed corner bays and double bands ----------
  for (let i = 0; i < N; i++) {
    const b = B0 + i * F, g0 = b + 0.22, g1 = b + 2.38;
    // left bay
    ventana('frente', X0, 3.5, g0, g1, ZF, {vidrio: VIDC, marco: MARCO, grosor: 0.05});
    ventana('izq', ZF, 1.5, g0, g1, X0, {vidrio: VIDC, marco: MARCO, grosor: 0.05});
    // right bay
    ventana('frente', 11.95, X1, g0, g1, ZF, {vidrio: 0x9fb0b0, marco: MARCO, grosor: 0.05});
    ventana('der', ZF, 1.5, g0, g1, X1, {vidrio: 0x9fb0b0, marco: MARCO, grosor: 0.05});
    // intermediate rail
    const r = b + 0.95;
    caja(X0 - 0.06, 3.5, r, r + 0.06, ZF - 0.06, ZF + 0.02, 'metal', MARCO);
    caja(X0 - 0.06, X0 + 0.02, r, r + 0.06, ZF, 1.5, 'metal', MARCO);
    caja(11.95, X1 + 0.06, r, r + 0.06, ZF - 0.06, ZF + 0.02, 'metal', MARCO);
    caja(X1 - 0.02, X1 + 0.06, r, r + 0.06, ZF, 1.5, 'metal', MARCO);
    // window strip behind the mesh
    ventana('frente', 4.0, 11.95, g0, g1, ZF, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 9});
    caja(4.0, 11.95, r, r + 0.05, ZF - 0.05, ZF + 0.02, 'metal', MARCO);
    // double slab bands wrapping the corners
    const bandas = [];
    if (i > 0) bandas.push([b - 0.08, b + 0.22]);
    if (i < N - 1) bandas.push([b + 2.38, b + 2.68]);
    for (const [y0, y1] of bandas) {
      caja(1.7, 3.55, y0, y1, 0, 1.5, 'concreto', GRISC);
      caja(11.9, 13.1, y0, y1, 0, 1.5, 'concreto', GRISC);
    }
    // dark recess between the bands
    if (i < N - 1) {
      pano('frente', X0, X1, b + 2.68, b + 3.02, ZF - 0.02, 'liso', OSC);
      pano('izq', ZF, 1.5, b + 2.68, b + 3.02, X0 - 0.02, 'liso', OSC);
      pano('der', ZF, 1.5, b + 2.68, b + 3.02, X1 + 0.02, 'liso', OSC);
    }
  }

  // ---------- Light blue vertical fin ----------
  caja(3.5, 3.98, 3.55, TOP + 0.65, -0.4, 0.35, 'liso', CIAN);

  // ---------- Metal mesh screen: 6 vertical strips ----------
  const M0 = 4.05, M1 = 12.0, NP = 6, paso = (M1 - M0) / NP, hueco = 0.24;
  for (let k = 0; k < NP; k++) {
    const a = M0 + k * paso + hueco / 2, c = a + paso - hueco;
    caja(a, a + 0.06, 3.95, 27.1, -0.28, -0.18, 'metal', MALLA);
    caja(c - 0.06, c, 3.95, 27.1, -0.28, -0.18, 'metal', MALLA);
    caja(a, c, 27.02, 27.1, -0.28, -0.18, 'metal', 0x55565a);
    const ns = 6, w = (c - a - 0.12) / ns;
    for (let s = 0; s < ns; s++) {
      const x = a + 0.06 + w * (s + 0.5);
      caja(x - w * 0.31, x + w * 0.31, 3.95, TOP + 0.3, -0.25, -0.21, 'metal', s % 2 ? 0x343334 : MALLA);
    }
    for (let i = 0; i < N; i++) {
      const b = B0 + i * F;
      caja(a, c, b - 0.1, b - 0.03, -0.29, -0.19, 'metal', 0x3a3a3b);
      // diagonal bracing
      const xa = k % 2 ? a : c - 0.06, xb = k % 2 ? c - 0.06 : a;
      cuad([xa, b, -0.262], [xa + 0.06, b, -0.262], [xb + 0.06, b + 3, -0.262], [xb, b + 3, -0.262], 'metal', 0x232323);
    }
    caja(a, c, TOP + 0.24, TOP + 0.31, -0.29, -0.19, 'metal', 0x3a3a3b);
  }
  // Concrete stubs carrying the mesh, visible between strips
  for (let k = 0; k <= NP; k++) {
    const x = M0 + k * paso;
    const x0 = Math.max(3.98, x - 0.2), x1 = x + 0.2;
    for (let i = 0; i < N; i++) {
      const b = B0 + i * F;
      caja(x0, x1, b - 0.08, b + 0.18, -0.2, 0.32, 'concreto', 0xa3a19b);
      caja(x0, x1, b + 2.42, b + 2.66, -0.2, 0.32, 'concreto', 0xa3a19b);
    }
  }

  // ---------- Blue side walls and corner pillars ----------
  caja(1.65, X0 + 0.05, 0, TOP + 0.6, 1.5, 3.6, 'liso', AZUL);
  caja(X1 - 0.05, 13.15, 0, TOP + 0.6, 1.5, 3.6, 'liso', AZUL);
  caja(1.7, 2.75, 0, 3.65, 0.35, 1.6, 'liso', AZUL);
  caja(12.1, 13.1, 0, 3.65, 0.35, 1.6, 'liso', AZUL);
  for (let y = 4.6; y < TOP + 0.4; y += 0.62) {
    pano('izq', 1.5, 3.6, y, y + 0.03, 1.64, 'liso', AZULD);
    pano('der', 1.5, 3.6, y, y + 0.03, 13.16, 'liso', AZULD);
  }
  pano('izq', 2.53, 2.56, 4.3, TOP + 0.6, 1.638, 'liso', AZULD);
  pano('der', 2.53, 2.56, 4.3, TOP + 0.6, 13.162, 'liso', AZULD);
  for (let y = 0.6; y < 3.5; y += 0.6) {
    pano('frente', 1.7, 2.75, y, y + 0.025, 0.34, 'liso', AZULD);
    pano('frente', 12.1, 13.1, y, y + 0.025, 0.34, 'liso', AZULD);
  }
  // second blue fin on the left side
  caja(1.7, X0 + 0.05, 3.6, TOP + 0.5, 13.9, 14.9, 'liso', AZUL);

  // ---------- Side facades ----------
  const anchas = [[3.8, 7.6], [9.8, 13.6], [15.2, 19.0], [21.2, 25.0]];
  const angostas = [[8.0, 9.4], [19.4, 20.8]];
  for (const lado of ['izq', 'der']) {
    const iz = lado === 'izq', p = iz ? X0 : X1, s = iz ? -1 : 1;
    const bloque = (d, y0, y1, z0, z1, col) =>
      caja(iz ? p - d : p - 0.03, iz ? p + 0.03 : p + d, y0, y1, z0, z1, 'concreto', col);
    for (const [z0, z1] of angostas) {
      bloque(0.16, 3.7, TOP, z0 - 0.3, z0 - 0.05, GRIS);
      bloque(0.16, 3.7, TOP, z1 + 0.05, z1 + 0.3, GRIS);
    }
    bloque(0.16, 3.7, TOP, 25.5, 26, GRIS);
    if (!iz) bloque(0.16, 3.7, TOP, 14.2, 14.6, GRIS);
    for (let i = 0; i < N; i++) {
      const b = B0 + i * F;
      bloque(0.1, b - 0.12, b + 0.1, 3.6, 26, GRISC);
      for (const [z0, z1] of anchas) {
        ventana(lado, z0, z1, b + 0.85, b + 2.6, p, {vidrio: 0x9daaab, marco: MARCO, nx: 3});
        bloque(0.12, b + 0.73, b + 0.85, z0 - 0.1, z1 + 0.1, GRISC);
      }
      for (const [z0, z1] of angostas) {
        ventana(lado, z0, z1, b + 1.05, b + 2.95, p, {vidrio: 0x9daaab, marco: MARCO});
        pano(lado, z0, z1, b + 0.12, b + 1.03, p + s * 0.05, 'liso', TEAL);
      }
    }
  }

  // ---------- Back facade ----------
  rejilla(X0 + 0.3, X1 - 0.3, B0, B0 + N * F, 4, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.25, a1 - 0.25, y0 + 0.95, y0 + 2.55, ZB, {vidrio: 0x87959a, marco: MARCO, nx: 2});
  });
  for (let i = 0; i < N; i++) {
    caja(X0, X1, B0 + i * F - 0.12, B0 + i * F + 0.1, ZB - 0.05, ZB + 0.1, 'concreto', GRISC);
  }
  pano('fondo', 6.6, 8.2, 0, 2.3, ZB + 0.02, 'metal', OSC);

  // ---------- Ground floor ----------
  const ZL = 1.1;
  caja(1.7, 13.1, 0, 0.12, 0.3, 1.2, 'concreto', 0x8d8a84);
  // Cafe (Tostao)
  ventana('frente', 2.8, 4.45, 0.15, 2.85, ZL, {vidrio: 0x59605c, marco: 0x5c4a35, nx: 2});
  ventana('frente', 4.5, 5.55, 0.12, 2.85, ZL, {vidrio: 0x6b5a42, marco: 0x9a6b3c, nx: 2, grosor: 0.1});
  ventana('frente', 5.6, 6.55, 0.15, 2.85, ZL, {vidrio: 0x59605c, marco: 0x5c4a35});
  caja(2.75, 6.6, 2.9, 3.65, 0.95, 1.15, 'liso', 0x45403a);
  aviso('frente', 3.5, 5.8, 3.0, 3.55, 0.93, "TOSTAO'", {fondo: 0x45403a, tinta: 0xf0e6d2});
  pano('frente', 2.9, 3.55, 1.3, 2.6, 1.02, 'liso', 0xe6ddc8);
  pano('frente', 2.98, 3.47, 2.0, 2.5, 1.01, 'liso', 0xd2773f);
  pano('frente', 2.98, 3.47, 1.4, 1.9, 1.01, 'liso', 0x7fa06a);
  caja(4.92, 4.97, 0.9, 1.7, 0.98, 1.1, 'metal', 0xc8c8c4);
  // Pier between shops
  caja(6.6, 6.95, 0, 3.65, 0.75, 1.2, 'concreto', GRISC);
  // Dental clinic
  ventana('frente', 7.0, 8.75, 0.15, 2.9, ZL, {vidrio: 0x7d8886, marco: 0x8a8d8c});
  ventana('frente', 8.8, 10.3, 0.12, 2.9, ZL, {vidrio: 0x5e6968, marco: 0x8a8d8c, nx: 2});
  ventana('frente', 10.35, 12.05, 0.15, 2.9, ZL, {vidrio: 0x98a09c, marco: 0x8a8d8c});
  caja(9.45, 9.49, 0.8, 1.9, 0.98, 1.1, 'metal', 0xd0d2d2);
  pano('frente', 9.75, 10.05, 1.5, 1.85, 1.02, 'liso', 0xd8e8f0);
  pano('frente', 7.3, 7.9, 1.75, 2.1, 1.02, 'liso', 0x3c4142);
  caja(6.95, 12.1, 2.95, 3.65, 0.85, 1.15, 'liso', 0xa5a59d);
  aviso('frente', 8.0, 9.7, 3.0, 3.62, 0.83, 'Maryn', {fondo: 0xa5a59d, tinta: 0x1c3f7c});
  aviso('frente', 9.75, 12.0, 3.06, 3.42, 0.83, 'COSMÉTICA DENTAL', {fondo: 0xa5a59d, tinta: 0x1c4f9c});
  // Parking rates on the blue pillar
  aviso('frente', 12.2, 13.0, 1.95, 2.35, 0.32, 'easypunto', {fondo: NAR, tinta: 0xffffff});
  aviso('frente', 12.2, 13.0, 1.3, 1.95, 0.32, 'TARIFAS', {fondo: NAR, tinta: 0xffffff});

  // ---------- Left low volume (Masters) ----------
  caja(0, 1.95, 0, 3.0, 2.0, 28, 'concreto', 0xa3a29d);
  caja(0, 1.95, 3.0, 3.65, 0.7, 28, 'concreto', GRISC);
  techo(0, 1.68, 0.7, 28, 3.66, 'concreto', 0x8a8780);
  baranda('frente', 0.05, 1.65, 3.65, 0.8, {alto: 0.95, color: 0x3a3c3e, cada: 0.25});
  baranda('izq', 0.8, 27.8, 3.65, 0.06, {alto: 0.95, color: 0x3a3c3e, cada: 0.8});
  // Shield logo
  const zl = 1.97, LOG = 0x1f5fa8;
  cuad([0.42, 2.6, zl], [0.82, 2.32, zl], [0.82, 1.55, zl], [0.42, 1.88, zl], 'liso', LOG);
  cuad([1.22, 2.6, zl], [0.82, 2.32, zl], [0.82, 1.55, zl], [1.22, 1.88, zl], 'liso', 0x2c7cc4);
  cuad([0.6, 2.62, zl], [0.82, 2.76, zl], [1.04, 2.62, zl], [0.82, 2.46, zl], 'liso', 0x3b8fd0);
  aviso('frente', 0.2, 1.45, 1.12, 1.48, zl, 'Masters', {fondo: 0xa3a29d, tinta: 0x1f4f9a});

  // ---------- Right parking entrance (easypunto) ----------
  caja(12.85, 17, 3.3, 4.05, 3.0, 28, 'concreto', 0x858580);
  techo(13.1, 17, 3.0, 28, 4.06, 'concreto', 0x7e7c77);
  caja(16.65, 17, 0, 3.3, 3.0, 28, 'concreto', 0x9a9892);
  caja(12.85, 16.65, 0, 3.3, 7.2, 28, 'liso', 0x3b3d3f);
  caja(13.15, 13.4, 0, 3.3, 3.0, 3.5, 'concreto', 0x7a7a76);
  pano('frente', 13.2, 16.6, 0, 1.15, 7.17, 'liso', 0x0c0d0e);
  ventana('frente', 13.3, 16.0, 1.6, 3.15, 7.2, {vidrio: 0x7b8788, marco: 0x202224, nx: 2});
  aviso('frente', 14.5, 15.0, 1.2, 1.5, 7.14, '20', {fondo: 0x3b3d3f, tinta: 0xf0f0f0});
  // Orange sign
  caja(13.3, 16.95, 3.2, 4.1, 2.85, 3.05, 'liso', NAR);
  aviso('frente', 14.1, 16.0, 3.45, 4.02, 2.83, 'easypunto', {fondo: NAR, tinta: 0xffffff});
  aviso('frente', 14.6, 16.0, 3.23, 3.44, 2.83, 'Parqueadero público', {fondo: NAR, tinta: 0xffffff});
  aviso('frente', 16.2, 16.75, 3.4, 3.92, 2.83, 'P', {fondo: 0xf4f4f2, tinta: NAR});
  // Location pin
  cuad([13.72, 3.3, 2.82], [13.46, 3.85, 2.82], [13.72, 4.08, 2.82], [13.98, 3.85, 2.82], 'liso', 0xffffff);
  cuad([13.72, 3.68, 2.81], [13.61, 3.82, 2.81], [13.72, 3.95, 2.81], [13.83, 3.82, 2.81], 'liso', NAR);
  // Access post
  caja(16.35, 16.66, 0, 1.2, 3.1, 3.4, 'metal', NAR);
  // Side window beside the ramp
  ventana('der', 3.9, 6.8, 1.1, 3.0, X1, {vidrio: 0x9daaab, marco: MARCO, nx: 3});
  // Terrace balustrade above the entrance
  baranda('frente', 13.2, 16.95, 4.05, 3.12, {alto: 0.7, color: 0x5a5c5e, cada: 0.4});
}

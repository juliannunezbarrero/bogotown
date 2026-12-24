export const medidas = { ancho: 8.9, fondo: 20.6, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3202c, ROJO2 = 0x861720, GRIS = 0x8b929d, GRIS2 = 0x6d747f;
  const NEGRO = 0x23252a, LAMA = 0x4b4d53, VID = 0x62737f, MARCO = 0xaeb4b8, FONDO = 0x46525c;
  const F = 0.1;   // front plane of the red portal
  const L = 0.06;  // left plane of the red portal
  const GZ = 0.6;  // recessed glass plane, front
  const GX = 0.5;  // recessed glass plane, left side

  // ---------- Corner tower: core ----------
  caja(GX, 8.8, 0, 8.05, GZ, 5.8, 'liso', 0x777d85);
  // red crown
  caja(L, 8.88, 8, 9.65, F, 5.8, 'liso', ROJO);
  caja(L, 8.88, 9.65, 10, F, 0.35, 'liso', ROJO);
  caja(L, 8.88, 9.65, 10, 5.55, 5.8, 'liso', ROJO);
  caja(L, 0.31, 9.65, 10, 0.35, 5.55, 'liso', ROJO);
  caja(8.63, 8.88, 9.65, 10, 0.35, 5.55, 'liso', ROJO);
  techo(0.31, 8.63, 0.35, 5.55, 9.67, 'concreto', 0x85868a);
  // red legs
  caja(7.85, 8.88, 0, 8, F, 1.3, 'liso', ROJO);
  caja(L, 1.2, 2.55, 8, 4.6, 5.8, 'liso', ROJO);
  // red panel joints
  for (const x of [1.8, 3.6, 5.4, 7.2]) pano('frente', x, x + 0.02, 8, 10, F - 0.01, 'liso', ROJO2);
  pano('frente', L, 8.88, 8.95, 8.97, F - 0.008, 'liso', ROJO2);
  for (const z of [1.5, 3, 4.5]) pano('izq', z, z + 0.02, 8, 10, L - 0.01, 'liso', ROJO2);
  pano('izq', F, 5.8, 8.95, 8.97, L - 0.008, 'liso', ROJO2);
  for (const y of [1.6, 3.2, 4.8, 6.4]) pano('frente', 7.85, 8.88, y, y + 0.02, F - 0.01, 'liso', ROJO2);
  for (const y of [4.2, 5.9]) pano('izq', 4.6, 5.8, y, y + 0.02, L - 0.01, 'liso', ROJO2);

  // ---------- Socoda logos ----------
  aviso('frente', 3.6, 6.2, 8.72, 9.38, F - 0.025, 'Socoda', { fondo: ROJO, tinta: 0xffffff });
  aviso('izq', 1.45, 3.6, 8.72, 9.38, L - 0.025, 'Socoda', { fondo: ROJO, tinta: 0xffffff });
  const logo = (pt) => {
    const n = 26;
    for (let i = 0; i <= n; i++) {
      const a = (50 + 260 * i / n) * Math.PI / 180;
      const c = Math.cos(a), s = Math.sin(a), w = 0.013;
      cuad(pt(0.4 * c - w * s, 0.4 * s + w * c), pt(0.65 * c - w * s, 0.65 * s + w * c),
           pt(0.65 * c + w * s, 0.65 * s - w * c), pt(0.4 * c + w * s, 0.4 * s - w * c), 'liso', 0xe9c9cb);
    }
    const m = 14;
    for (let i = 0; i < m; i++) {
      const a = (50 + 260 * i / m) * Math.PI / 180, b = (50 + 260 * (i + 1) / m) * Math.PI / 180;
      cuad(pt(0.22 * Math.cos(a), 0.22 * Math.sin(a)), pt(0.38 * Math.cos(a), 0.38 * Math.sin(a)),
           pt(0.38 * Math.cos(b), 0.38 * Math.sin(b)), pt(0.22 * Math.cos(b), 0.22 * Math.sin(b)), 'liso', 0xdb2a35);
    }
  };
  logo((u, v) => [3.65 + u, 9.08 + v, F - 0.018]);
  logo((u, v) => [L - 0.018, 9.08 + v, 3.65 - u]);

  // ---------- Dark louvre band ----------
  caja(0.42, 4.15, 6.1, 8, 0.5, 4.6, 'metal', 0x2f3136);
  for (let i = 0; i < 15; i++) {
    const y = 6.12 + i * 0.125;
    caja(0.34, 4.15, y, y + 0.06, 0.42, 0.5, 'metal', LAMA);
    caja(0.34, 0.42, y, y + 0.06, 0.42, 4.6, 'metal', LAMA);
  }
  for (const x of [0.33, 1.28, 2.23, 3.18, 4.1]) caja(x, x + 0.05, 6.1, 8, 0.4, 0.5, 'metal', 0x3a3c41);
  for (const z of [1.4, 2.45, 3.5, 4.54]) caja(0.32, 0.42, 6.1, 8, z, z + 0.05, 'metal', 0x3a3c41);

  // ---------- Double-height corner glazing ----------
  ventana('frente', GX, 4.15, 2.65, 6.1, GZ, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1 });
  ventana('izq', GZ, 4.6, 2.65, 6.1, GX, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1 });
  caja(GX - 0.06, GX + 0.05, 0, 6.1, GZ - 0.06, GZ + 0.05, 'metal', 0xc3c8cb);
  // slab edge between floors
  caja(0.36, 4.15, 2.45, 2.65, 0.46, 0.7, 'liso', 0xa4a9ae);
  caja(0.36, 0.7, 2.45, 2.65, 0.46, 4.6, 'liso', 0xa4a9ae);

  // vinyl lettering on the glass
  const T = { fondo: FONDO, tinta: 0xffffff };
  aviso('frente', 0.62, 3.0, 4.72, 5.1, GZ - 0.065, 'Bienvenidos', T);
  aviso('frente', 0.9, 3.65, 4.27, 4.72, GZ - 0.065, 'al CORAZÓN', T);
  aviso('frente', 1.1, 3.95, 3.87, 4.27, GZ - 0.065, 'de tus espacios', T);
  aviso('izq', 2.1, 4.35, 4.72, 5.1, GX - 0.065, 'Bienvenidos', T);
  aviso('izq', 1.4, 4.05, 4.27, 4.72, GX - 0.065, 'al CORAZÓN', T);
  aviso('izq', 0.8, 3.65, 3.87, 4.27, GX - 0.065, 'de tus espacios', T);

  // ---------- Grey clad panel on the front ----------
  caja(4.15, 7.85, 2.55, 8, 0.25, 0.8, 'concreto', GRIS);
  for (let i = 1; i < 6; i++) {
    const y = 2.55 + i * 0.908;
    pano('frente', 4.15, 7.85, y, y + 0.025, 0.24, 'liso', GRIS2);
  }
  for (const x of [4.5, 6.9]) pano('frente', x, x + 0.02, 2.55, 8, 0.238, 'liso', GRIS2);

  // ---------- Ground floor, front ----------
  ventana('frente', GX, 4.15, 0.12, 2.45, GZ, { vidrio: 0x4e5c64, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1 });
  caja(0.4, 4.15, 0, 0.12, 0.45, 0.65, 'concreto', 0xb9b8b2);
  const T2 = { fondo: 0x3b464d, tinta: 0xffffff };
  aviso('frente', 0.6, 1.95, 1.4, 1.62, GZ - 0.065, 'Cocina nueva,', T2);
  aviso('frente', 0.6, 1.95, 1.15, 1.4, GZ - 0.065, 'corazón', T2);
  aviso('frente', 0.6, 1.95, 0.9, 1.15, GZ - 0.065, 'contento', T2);
  aviso('frente', 0.85, 1.65, 1.72, 1.9, GZ - 0.07, 'Socoda', { fondo: ROJO, tinta: 0xffffff });
  // dark gate bay below the grey panel, then blank wall
  ventana('frente', 4.25, 6.1, 0.1, 2.45, GZ, { vidrio: 0x353d43, marco: NEGRO, nx: 2, ny: 1 });
  baranda('frente', 4.15, 6.15, 0, 0.35, { alto: 2.55, color: NEGRO, cada: 0.13 });
  for (const x of [4.15, 5.1, 6.1]) caja(x, x + 0.07, 0, 2.56, 0.31, 0.39, 'metal', NEGRO);
  caja(6.17, 7.85, 0, 2.55, 0.35, 0.7, 'concreto', 0x7e8590);

  // ---------- Ground floor, left: glazing behind a black fence ----------
  ventana('izq', GZ, 4.6, 0.12, 2.45, GX, { vidrio: 0x434f57, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1 });
  pano('izq', 4.6, 5.8, 0, 2.55, GX - 0.02, 'metal', 0x2b2d31);
  baranda('izq', 0.45, 5.8, 0, 0.2, { alto: 2.5, color: NEGRO, cada: 0.12 });
  for (const z of [0.42, 1.75, 3.1, 4.45, 5.73]) caja(0.15, 0.24, 0, 2.55, z, z + 0.07, 'metal', NEGRO);
  caja(0.16, 0.24, 1.2, 1.26, 0.45, 5.8, 'metal', NEGRO);
  caja(0.16, 0.5, 2.47, 2.55, 0.42, 0.5, 'metal', NEGRO);

  // ---------- Long rear volume (L-shaped, following the lot) ----------
  caja(0.75, 8.8, 0, 2.55, 5.8, 15.9, 'concreto', 0x7b828c);
  caja(0.75, 4.85, 0, 2.55, 15.9, 20.2, 'concreto', 0x7b828c);
  caja(0.12, 8.8, 2.55, 6.5, 5.8, 15.9, 'liso', GRIS);
  caja(0.12, 4.85, 2.55, 6.5, 15.9, 20.2, 'liso', GRIS);
  // cladding joints
  for (const y of [3.53, 4.52, 5.5]) pano('izq', 5.8, 20.2, y, y + 0.025, 0.11, 'liso', GRIS2);
  for (let i = 1; i < 6; i++) pano('izq', 5.8 + i * 2.4, 5.82 + i * 2.4, 2.55, 6.5, 0.108, 'liso', GRIS2);
  // roller shutter and service door
  caja(0.68, 0.8, 0, 2.4, 7.4, 9.9, 'metal', 0x3a3d43);
  for (let i = 0; i < 15; i++) pano('izq', 7.5, 9.8, 0.08 + i * 0.15, 0.11 + i * 0.15, 0.67, 'metal', 0x565a61);
  caja(0.7, 0.8, 0, 2.15, 6.2, 7.1, 'metal', NEGRO);

  // ---------- Covered terrace over the rear volume ----------
  techo(0.12, 8.8, 5.8, 15.9, 6.51, 'concreto', 0x8a8b8d);
  techo(0.12, 4.85, 15.9, 20.2, 6.51, 'concreto', 0x8a8b8d);
  caja(1.0, 8.5, 6.5, 7.5, 5.8, 15.6, 'liso', 0x4a4d53);
  caja(1.0, 4.6, 6.5, 7.5, 15.6, 19.9, 'liso', 0x4a4d53);
  baranda('izq', 5.8, 20.15, 6.5, 0.25, { alto: 0.95, color: NEGRO, cada: 0.2 });
  for (let i = 0; i < 7; i++) {
    const z = 5.85 + i * 2.37;
    caja(0.2, 0.3, 6.5, 7.5, z, z + 0.08, 'metal', NEGRO);
  }
  caja(0.08, 8.75, 7.5, 7.62, 5.8, 15.85, 'metal', 0x9a9c9c);
  caja(0.08, 4.85, 7.5, 7.62, 15.85, 20.25, 'metal', 0x9a9c9c);
  for (let i = 0; i < 18; i++) {
    const z = 6.1 + i * 0.8;
    caja(0.08, z < 15.7 ? 8.75 : 4.85, 7.62, 7.66, z, z + 0.06, 'metal', 0x85888a);
  }

  // ---------- Back and right side ----------
  rejilla(0.5, 4.5, 3.2, 5.6, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.3, 20.2, { vidrio: 0x55636d, marco: 0x4a4d52, nx: 2 });
  }, { margenX: 0.35, margenY: 0.1 });
  caja(2.0, 3.0, 0, 2.15, 20.15, 20.25, 'metal', 0x45484e);
  ventana('fondo', 5.8, 7.8, 3.8, 5.2, 15.9, { vidrio: 0x55636d, marco: 0x4a4d52, nx: 2 });
  for (const y of [2.55, 4.5]) pano('der', 1.3, 15.9, y, y + 0.025, 8.81, 'liso', GRIS2);
}

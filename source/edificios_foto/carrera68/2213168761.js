export const medidas = { ancho: 10.3, fondo: 16.8, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9adb5, GRIS2 = 0x9da1a9, OSCURO = 0x2a2826, NEGRO = 0x14161a;
  const VID = 0x181b1f, CORT = 0x857e6c, TAN = 0xa58b6c, MURO = 0xab986f;
  const ZB = 16.7;

  // ---------- main volumes ----------
  caja(1.0, 10.0, 0, 3.1, 0.6, 16.6, 'liso', 0x55504b);            // recessed ground floor
  caja(0.35, 10.0, 3.1, 4.5, 0, ZB, 'concreto', GRIS);             // lower band
  caja(0.5, 10.0, 4.5, 5.95, 0.15, 16.6, 'liso', OSCURO);          // second storey
  caja(0.35, 10.0, 5.95, 7.5, 0, ZB, 'concreto', GRIS);            // upper band
  caja(0.55, 10.0, 7.5, 9.1, 0.2, 4.1, 'liso', OSCURO);            // third storey, glazed corner
  caja(0.9, 10.0, 7.5, 9.1, 4.1, 8.1, 'liso', OSCURO);
  caja(2.0, 10.0, 7.5, 9.1, 8.1, 10.8, 'liso', GRIS2);             // set back behind the terrace
  caja(0.5, 10.0, 7.5, 9.3, 10.8, 14.0, 'liso', GRIS2);
  caja(0.5, 10.0, 7.5, 8.8, 14.0, 16.6, 'liso', GRIS2);

  // ---------- roof ----------
  caja(0.4, 10.0, 9.1, 9.28, 0.05, 4.1, 'metal', 0x3a3a3a);
  caja(0.8, 10.0, 9.1, 9.28, 4.1, 8.1, 'concreto', 0x77756f);
  caja(1.8, 10.0, 9.1, 9.28, 8.1, 10.8, 'concreto', 0x77756f);
  techo(0.45, 9.98, 0.1, 4.1, 9.3, 'concreto', 0x7c7a74);
  inclinado(0.4, 10.0, 9.3, 14.0, 8.82, 16.65, 'metal', 0x6d6c69);
  cuad([0.5, 8.8, 14.0], [0.5, 8.8, 16.6], [0.5, 8.83, 16.6], [0.5, 9.3, 14.0], 'liso', GRIS2);

  // ---------- right party wall, with sloping top ----------
  caja(10.0, 10.3, 0, 9.2, 0, ZB, 'concreto', MURO);
  cuad([10.3, 9.2, 0], [10.3, 9.2, ZB], [10.3, 9.24, ZB], [10.3, 9.8, 0], 'concreto', MURO);
  cuad([10.0, 9.2, 0], [10.0, 9.2, ZB], [10.0, 9.24, ZB], [10.0, 9.8, 0], 'concreto', MURO);
  cuad([10.0, 9.2, 0], [10.3, 9.2, 0], [10.3, 9.8, 0], [10.0, 9.8, 0], 'concreto', MURO);
  cuad([10.0, 9.8, 0], [10.3, 9.8, 0], [10.3, 9.24, ZB], [10.0, 9.24, ZB], 'concreto', 0x8c7c5c);

  // ---------- main facade, upper storeys ----------
  const c3 = [0.6, 1.25, 1.9, 2.75, 3.55, 4.4, 5.4, 6.4, 7.4, 8.4, 9.95];
  for (let i = 0; i < c3.length - 1; i++) {
    ventana('frente', c3[i], c3[i + 1], 7.5, 9.1, 0.2, {vidrio: CORT, marco: OSCURO, grosor: 0.06});
  }
  const c2 = [0.55, 1.7, 3.3, 5.0, 6.5, 8.1, 9.95];
  for (let i = 0; i < c2.length - 1; i++) {
    ventana('frente', c2[i], c2[i + 1], 4.5, 5.95, 0.15, {vidrio: VID, marco: 0x201f1f, grosor: 0.05, nx: i % 2 ? 2 : 1});
  }

  // ---------- main sign ----------
  caja(0.85, 5.05, 3.33, 4.32, -0.1, 0, 'liso', 0x2b1b1a);
  aviso('frente', 1.55, 4.15, 4.02, 4.27, -0.12, 'RESTAURANTE', {fondo: 0x3a2220, tinta: 0xc98a6a});
  aviso('frente', 1.55, 4.15, 3.4, 4.02, -0.12, 'CLUB FU JAO', {fondo: 0x3a2220, tinta: 0xd59a78});
  aviso('frente', 4.2, 4.98, 3.85, 4.27, -0.12, '富豪', {fondo: 0x3a2220, tinta: 0xc9b8a8});
  aviso('frente', 4.2, 4.98, 3.4, 3.82, -0.12, '酒家', {fondo: 0x3a2220, tinta: 0xc9b8a8});
  cuad([0.92, 3.83, -0.12], [1.2, 3.55, -0.12], [1.48, 3.83, -0.12], [1.2, 4.11, -0.12], 'liso', 0xb98a4e);
  cuad([1.0, 3.63, -0.125], [1.4, 3.63, -0.125], [1.4, 4.03, -0.125], [1.0, 4.03, -0.125], 'liso', 0xa8743f);

  // ---------- main facade, ground floor ----------
  caja(0.4, 0.8, 0, 3.1, 0.1, 0.6, 'liso', TAN);
  caja(0.8, 1.0, 0, 3.1, 0.35, 0.6, 'liso', TAN);
  ventana('frente', 1.2, 3.1, 0.9, 2.45, 0.6, {vidrio: 0x2a2d30, marco: 0x77736c, nx: 3});
  ventana('frente', 3.3, 5.2, 0.9, 2.45, 0.6, {vidrio: 0x2a2d30, marco: 0x77736c, nx: 3});
  ventana('frente', 5.4, 7.2, 0.05, 2.45, 0.6, {vidrio: 0x202326, marco: 0x4c4945, nx: 2, ny: 2});
  pano('frente', 1.0, 7.3, 0, 0.8, 0.58, 'ladrillo', 0x8a5a45);
  ventana('frente', 7.8, 9.6, 0.05, 2.5, 0.6, {vidrio: 0x1c1e20, marco: 0x35302c, nx: 2, ny: 3});
  // corrugated canopy
  inclinado(0.4, 7.3, 2.5, -1.4, 2.95, 0.6, 'metal', 0xb4bab9);
  for (let i = 0; i <= 14; i++) {
    const x = 0.42 + i * 0.488;
    inclinado(x, x + 0.06, 2.52, -1.4, 2.97, 0.6, 'metal', 0x8f9695);
  }
  caja(0.4, 7.3, 2.4, 2.5, -1.4, -1.32, 'metal', 0x8b8f8e);
  for (const x of [0.4, 2.7, 5.0, 7.22]) caja(x, x + 0.08, 0, 2.5, -1.4, -1.32, 'metal', 0x4a4a48);
  // curved dark awning above the right entrance
  inclinado(7.4, 9.95, 2.45, -1.0, 2.8, -0.5, 'metal', 0x38332f);
  inclinado(7.4, 9.95, 2.8, -0.5, 2.98, 0.6, 'metal', 0x38332f);
  for (const x of [7.4, 9.88]) caja(x, x + 0.07, 0, 2.47, -1.0, -0.93, 'metal', 0x2c2927);
  // kitchen flue
  caja(6.95, 7.25, 2.6, 3.85, -0.32, 0, 'metal', 0xa3a7a8);
  caja(6.8, 7.4, 3.85, 4.0, -0.42, 0, 'metal', 0xb5b9ba);

  // ---------- left facade, second storey ----------
  rejilla(0.2, 10.75, 4.5, 5.95, 7, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.5, {vidrio: VID, marco: 0x201f1f, grosor: 0.05, nx: 2});
  }, {margenX: 0, margenY: 0});
  ventana('izq', 14.05, 16.5, 4.5, 5.95, 0.5, {vidrio: VID, marco: 0x201f1f, grosor: 0.05, nx: 3});

  // ---------- left facade, third storey ----------
  ventana('izq', 0.25, 4.05, 7.5, 9.1, 0.55, {vidrio: 0x3b352e, marco: OSCURO, grosor: 0.06, nx: 5, ny: 2});
  // projecting solid fascia, window recessed beneath it
  caja(0.2, 1.0, 8.45, 9.5, 4.1, 8.1, 'concreto', GRIS);
  caja(0.4, 0.95, 7.5, 8.45, 7.75, 8.1, 'concreto', GRIS2);
  ventana('izq', 4.2, 7.7, 7.5, 8.45, 0.9, {vidrio: 0x24231f, marco: OSCURO, nx: 3});
  // recessed terrace
  ventana('izq', 8.3, 10.6, 7.55, 9.0, 2.0, {vidrio: 0x4a3a35, marco: OSCURO, nx: 3});
  techo(0.4, 2.0, 8.1, 10.8, 7.52, 'concreto', 0x85827c);
  baranda('izq', 8.1, 10.8, 7.5, 0.45, {alto: 0.45, color: 0x3a3a3a, cada: 0.3});
  // rear bay
  ventana('izq', 14.1, 16.5, 7.5, 8.75, 0.5, {vidrio: CORT, marco: OSCURO, nx: 3});

  // ---------- black glazed tower ----------
  caja(0.08, 0.6, 3.0, 9.45, 10.8, 14.0, 'liso', NEGRO);
  pano('izq', 10.85, 13.95, 3.05, 9.4, 0.065, 'vidrio', 0x15171b);
  pano('frente', 0.1, 0.5, 3.05, 9.4, 10.785, 'vidrio', 0x15171b);
  for (let i = 0; i <= 4; i++) {
    const z = 10.8 + i * 0.785;
    caja(0.02, 0.08, 3.0, 9.45, z, z + 0.06, 'metal', 0x4b4d50);
  }
  rejilla(10.85, 13.95, 3.05, 9.4, 8, 14, (a0, a1, y0, y1) => {
    const a = (a0 + a1) / 2, y = (y0 + y1) / 2;
    pano('izq', a - 0.035, a + 0.035, y - 0.035, y + 0.035, 0.05, 'liso', 0xb9bbbd);
  }, {margenX: 0, margenY: 0});

  // ---------- left sign ----------
  caja(0.25, 0.35, 3.33, 4.32, 3.9, 8.0, 'liso', 0x2b1b1a);
  aviso('izq', 4.75, 7.3, 4.02, 4.27, 0.23, 'RESTAURANTE', {fondo: 0x3a2220, tinta: 0xc98a6a});
  aviso('izq', 4.75, 7.3, 3.4, 4.02, 0.23, 'CLUB FU JAO', {fondo: 0x3a2220, tinta: 0xd59a78});
  aviso('izq', 3.97, 4.7, 3.85, 4.27, 0.23, '富豪', {fondo: 0x3a2220, tinta: 0xc9b8a8});
  aviso('izq', 3.97, 4.7, 3.4, 3.82, 0.23, '酒家', {fondo: 0x3a2220, tinta: 0xc9b8a8});
  cuad([0.23, 3.83, 7.37], [0.23, 3.55, 7.65], [0.23, 3.83, 7.93], [0.23, 4.11, 7.65], 'liso', 0xb98a4e);

  // ---------- left facade, ground floor ----------
  for (const z of [3.6, 7.1, 10.3, 13.6, 16.25]) caja(0.4, 0.8, 0, 3.1, z, z + 0.35, 'liso', TAN);
  ventana('izq', 0.9, 3.5, 0.9, 2.8, 1.0, {vidrio: 0x3a3d40, marco: 0x8c8a85, nx: 3, ny: 2});
  // roller shutter
  pano('izq', 4.1, 7.0, 0, 2.6, 0.97, 'metal', 0x77716a);
  for (let k = 1; k < 13; k++) pano('izq', 4.1, 7.0, k * 0.2, k * 0.2 + 0.03, 0.955, 'metal', 0x4f4b46);
  ventana('izq', 7.6, 10.2, 0.05, 2.7, 1.0, {vidrio: 0x1c1e20, marco: 0x3a332d, nx: 4, ny: 2});
  ventana('izq', 10.8, 13.4, 0.05, 2.7, 1.0, {vidrio: 0x1c1e20, marco: 0x3a332d, nx: 4, ny: 2});
  pano('izq', 14.1, 16.2, 0, 2.6, 0.97, 'metal', 0x3b3733);
  for (let k = 1; k < 7; k++) pano('izq', 14.1 + k * 0.3, 14.13 + k * 0.3, 0, 2.6, 0.955, 'metal', 0x5a544d);

  // ---------- rear facade (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const x = 1.3 + i * 2.9;
    ventana('fondo', x, x + 2.0, 4.6, 5.85, 16.6, {vidrio: VID, marco: OSCURO, nx: 2});
    ventana('fondo', x, x + 2.0, 7.6, 8.65, 16.6, {vidrio: 0x4a463e, marco: OSCURO, nx: 2});
  }
  ventana('fondo', 1.6, 3.4, 1.0, 2.4, 16.6, {vidrio: VID, marco: OSCURO, nx: 2});
  pano('fondo', 6.0, 7.0, 0, 2.2, 16.62, 'metal', 0x4a4642);
}

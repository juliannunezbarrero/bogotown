export const medidas = { ancho: 16.2, fondo: 29.5, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.2, B = 29.4;
  const BL = 0xe9e9ea, TAU = 0xa39a8e, OSC = 0x26282c, MARCO = 0x1d1f22;
  const VID = 0x2c333b, GRIS = 0x6f7370, INT = 0xd2d0ca, PIER = 0xb0a798;

  // ---------- Main volumes ----------
  caja(0, W, 5.5, 9.75, 0, B, 'liso', BL);            // upper floor and fascia
  caja(0, W, 9.75, 10.5, 0.9, B, 'liso', BL);         // roof base
  caja(0, W, 2.7, 5.5, 4.4, B, 'liso', INT);          // recessed mezzanine
  caja(7.3, W, 0, 2.7, 4.4, B, 'liso', INT);          // ground floor, right
  caja(0, 7.3, 0, 2.7, 9, B, 'liso', 0x55534f);       // ground floor, end of passage
  caja(0, 0.25, 0, 5.5, 0.45, 9, 'liso', BL);         // left side wall
  caja(15.95, W, 0, 5.5, 0.45, 4.4, 'liso', BL);      // right side wall

  // Dark soffits
  cuad([0.02, 5.48, 0.03], [W - 0.02, 5.48, 0.03], [W - 0.02, 5.48, 4.4], [0.02, 5.48, 4.4], 'liso', OSC);
  cuad([0.25, 2.69, 4.4], [7.3, 2.69, 4.4], [7.3, 2.69, 9], [0.25, 2.69, 9], 'liso', OSC);

  // ---------- Two-tone columns ----------
  const cols = [[0, 0.48], [5.05, 5.5], [10.7, 11.12], [15.72, W]];
  for (const [a, b] of cols) {
    caja(a, b, 0, 3.0, 0.02, 0.55, 'concreto', TAU);
    caja(a, b, 3.0, 5.5, 0.02, 0.55, 'liso', BL);
  }

  // ---------- Fascia and lettering ----------
  caja(0, W, 5.5, 5.56, -0.04, 0, 'liso', 0xd6d6d6);
  aviso('frente', 5.0, 11.1, 6.3, 7.02, -0.03, 'ORBICENTRO', {fondo: BL, tinta: 0x969ca3});
  aviso('frente', 7.2, 8.8, 5.64, 5.94, -0.03, 'CRA 15 No 118-45', {fondo: BL, tinta: 0x25262a});

  // ---------- Upper ribbon window ----------
  const wx = [0.55, 3.1, 5.5, 8.1, 10.8, 13.3, 15.68];
  for (let i = 0; i < 6; i++) {
    ventana('frente', wx[i], wx[i + 1], 7.2, 9.4, 0,
      {vidrio: i === 2 ? 0x4a4a4c : VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: i > 2 ? 2 : 1, ny: 1});
  }
  aviso('frente', 6.9, 7.55, 8.0, 8.45, -0.06, 'ARRIENDA', {fondo: 0xb5393a, tinta: 0xffffff});
  aviso('frente', 5.75, 6.4, 8.02, 8.3, -0.06, 'ARRIENDA', {fondo: 0xd8d8d2, tinta: 0x44464a});

  // Louvres above the windows
  pano('frente', 0.55, 15.68, 9.4, 9.73, -0.02, 'metal', 0x202225);
  for (let k = 0; k < 4; k++) {
    caja(0.55, 15.68, 9.42 + k * 0.08, 9.45 + k * 0.08, -0.07, 0, 'metal', 0x4b4e50);
  }
  for (let i = 0; i <= 12; i++) {
    const x = 0.55 + i * (15.09 / 12);
    caja(x, x + 0.04, 9.4, 9.73, -0.08, 0, 'metal', MARCO);
  }

  // Sloped metal canopy
  const cx0 = 0.28, cx1 = 15.92;
  caja(cx0, cx1, 9.72, 9.8, -0.32, 0.1, 'metal', 0x4e524f);
  cuad([cx0, 9.715, -0.32], [cx1, 9.715, -0.32], [cx1, 9.715, 0], [cx0, 9.715, 0], 'metal', 0x3c3f3e);
  inclinado(cx0, cx1, 9.8, -0.32, 10.4, 0.9, 'metal', GRIS);
  for (const x of [cx0, cx1]) {
    cuad([x, 9.75, -0.32], [x, 9.75, 0.9], [x, 10.4, 0.9], [x, 9.8, -0.32], 'metal', GRIS);
  }
  for (let i = 1; i < 14; i++) {
    const x = cx0 + i * (cx1 - cx0) / 14;
    inclinado(x - 0.025, x + 0.025, 9.82, -0.32, 10.42, 0.9, 'metal', 0x969a96);
  }

  // ---------- Set-back parapet, side fins and roof ----------
  caja(0, W, 10.4, 11.5, 0.9, 1.12, 'liso', BL);
  caja(0, 0.2, 10.5, 11.3, 1.12, B, 'liso', BL);
  caja(W - 0.2, W, 10.5, 11.3, 1.12, B, 'liso', BL);
  caja(0.2, W - 0.2, 10.5, 11.3, B - 0.2, B, 'liso', BL);
  for (const [a, b] of [[0, 0.27], [W - 0.27, W]]) {
    for (const x of [a, b]) {
      cuad([x, 9.75, 0.02], [x, 9.75, 1.12], [x, 11.7, 1.12], [x, 11.7, 0.6], 'liso', BL);
    }
    inclinado(a, b, 9.75, 0.02, 11.7, 0.6, 'liso', 0xdededf);
    techo(a, b, 0.6, 1.12, 11.7, 'liso', BL);
    pano('fondo', a, b, 10.5, 11.7, 1.13, 'liso', BL);
  }
  techo(0.2, W - 0.2, 1.12, B - 0.2, 10.53, 'concreto', 0x85847f);
  // Low skylights and equipment, hidden behind the parapet
  for (const z of [8, 15]) {
    caja(5.5, 10.7, 10.5, 10.8, z, z + 3.6, 'metal', 0x8d9193);
    techo(5.65, 10.55, z + 0.15, z + 3.45, 10.82, 'vidrio', 0x5d6d78);
  }
  caja(2, 3.4, 10.5, 11.2, 22, 23.4, 'metal', 0xa5a8a8);

  // ---------- Recessed mezzanine ----------
  const M = 4.4;
  aviso('frente', 0.4, 3.0, 3.6, 5.35, M - 0.05, 'SERVICIO TECNICO', {fondo: 0x3a4246, tinta: 0xf0eeee});
  aviso('frente', 1.35, 2.9, 4.95, 5.25, M - 0.08, 'SERVICIO TECNICO', {fondo: 0xb8433a, tinta: 0xffffff});
  const mz = [[3.1, 4.95, 3], [5.35, 8.15, 3], [8.5, 10.7, 2], [10.8, 13.15, 2], [13.5, 15.85, 2]];
  for (const [a, b, n] of mz) {
    ventana('frente', a, b, 3.65, 5.4, M, {vidrio: 0x343b40, marco: MARCO, grosor: 0.05, nx: n, ny: 1});
  }
  for (let i = 1; i < 9; i++) {
    const x = 3.1 + i * 1.85 / 9;
    caja(x - 0.012, x + 0.012, 3.65, 5.4, M - 0.08, M, 'metal', MARCO);
  }
  aviso('frente', 8.65, 10.55, 3.85, 5.2, M - 0.08, 'EL TABACO ALMACEN', {fondo: 0x241f20, tinta: 0xb98a4b});
  aviso('frente', 11.0, 11.85, 4.1, 5.1, M - 0.08, 'ARRIENDA', {fondo: 0xe4e2dc, tinta: 0xb02f2f});
  aviso('frente', 11.95, 12.95, 4.0, 5.0, M - 0.08, 'SE ARRIENDA', {fondo: 0xd0d0cc, tinta: 0x2a2c30});
  caja(5.0, 5.3, 0, 5.48, M - 0.2, M + 0.1, 'liso', PIER);
  caja(8.2, 8.45, 3.4, 5.48, M - 0.15, M, 'liso', PIER);
  caja(13.2, 13.45, 3.4, 5.48, M - 0.15, M, 'liso', PIER);

  // ---------- Passage and entrance, left ----------
  ventana('frente', 0.6, 4.7, 1.3, 2.55, 9, {vidrio: 0x22282c, marco: MARCO, nx: 4, ny: 1});
  pano('frente', 0.25, 4.95, 0, 1.2, 8.98, 'liso', 0x1c1d1f);
  ventana('frente', 5.3, 7.2, 0.72, 2.6, 9, {vidrio: 0x2a3238, marco: MARCO, nx: 2, ny: 1});
  for (let s = 0; s < 4; s++) {
    caja(5.3, 7.3, s * 0.18, (s + 1) * 0.18, 5.6 + s * 0.32, 9, 'concreto', 0xa9a398);
  }
  caja(4.95, 5.2, 0, 2.7, 6.6, 6.9, 'liso', PIER);
  // Tenant directory on the left side wall
  caja(0.25, 0.3, 0.75, 3.1, 1.3, 2.9, 'metal', 0x3a3c3e);
  aviso('der', 1.36, 2.84, 0.8, 2.7, 0.32, 'DIRECTORIO', {fondo: 0xdedfdd, tinta: 0x55585a});
  aviso('der', 1.36, 2.84, 2.72, 3.05, 0.32, 'ORBICENTRO', {fondo: 0x3a3c3e, tinta: 0xe8e8e8});

  // ---------- Shops, projecting from the mezzanine ----------
  const S = 2.6;
  caja(7.3, 15.95, 0, 3.0, S, M, 'liso', 0xb9b2a6);
  caja(7.25, 15.95, 2.98, 3.06, S - 0.2, S + 0.05, 'metal', 0x4a4d4d);
  inclinado(7.25, 15.95, 3.06, S - 0.2, 3.5, M, 'metal', 0x5c5f5e);
  cuad([7.3, 3.0, S], [7.3, 3.0, M], [7.3, 3.5, M], [7.3, 3.08, S], 'metal', 0x4a4d4d);

  // Bellino
  aviso('frente', 7.32, 10.8, 2.15, 2.96, S - 0.08, 'Bellino', {fondo: 0xb9ae35, tinta: 0x2a2618});
  caja(7.32, 10.0, 0, 0.35, S - 0.05, S, 'liso', 0xb56a4c);
  ventana('frente', 7.4, 10.0, 0.35, 2.12, S, {vidrio: 0x56605f, marco: 0xc9c9c5, grosor: 0.05, nx: 3, ny: 1});
  aviso('frente', 8.0, 8.8, 0.65, 1.95, S - 0.09, 'BELLEZA', {fondo: 0xc8d3cb, tinta: 0x7a4a44});
  ventana('frente', 10.05, 10.8, 0.02, 2.12, S, {vidrio: 0x1d2022, marco: MARCO, nx: 1, ny: 1});
  // Shelves seen as horizontal bands on the shop window
  for (let k = 0; k < 4; k++) {
    caja(8.9, 9.9, 0.65 + k * 0.35, 0.69 + k * 0.35, S - 0.05, S, 'liso', 0xd9d3c8);
  }

  // Distribuidor de Belleza
  aviso('frente', 10.86, 13.7, 2.15, 2.96, S - 0.08, 'Distribuidor de Belleza', {fondo: 0x6ba3c4, tinta: 0xffffff});
  ventana('frente', 10.9, 12.05, 0.02, 2.12, S, {vidrio: 0x23282b, marco: MARCO, nx: 1, ny: 1});
  caja(12.1, 13.6, 0, 0.35, S - 0.05, S, 'liso', 0x8fb5c8);
  ventana('frente', 12.1, 13.6, 0.35, 2.12, S, {vidrio: 0x5c6263, marco: 0xd6d6d2, grosor: 0.05, nx: 2, ny: 1});
  for (let k = 0; k < 4; k++) {
    caja(12.2, 13.5, 0.65 + k * 0.35, 0.69 + k * 0.35, S - 0.05, S, 'liso', k % 2 ? 0xc05a50 : 0xd9d3c8);
  }
  caja(13.65, 13.82, 0, 2.96, S - 0.1, S, 'liso', 0xe6e4df);

  // Wood-slatted phone repair shop
  pano('frente', 13.82, 15.72, 0, 2.97, S - 0.02, 'liso', 0x4b3020);
  for (let i = 0; i < 19; i++) {
    const x = 13.84 + i * 0.1;
    caja(x, x + 0.055, 2.12, 2.96, S - 0.08, S, 'liso', 0xa06f3f);
  }
  for (let i = 0; i < 3; i++) {
    caja(13.84 + i * 0.1, 13.895 + i * 0.1, 0, 2.12, S - 0.08, S, 'liso', 0xa06f3f);
  }
  aviso('frente', 14.0, 15.55, 2.28, 2.52, S - 0.1, 'SERVICIO TECNICO', {fondo: 0x7d2a22, tinta: 0xff5a48});
  ventana('frente', 14.15, 15.05, 0.3, 2.1, S - 0.02, {vidrio: 0x1f2528, marco: MARCO, nx: 1, ny: 1});
  caja(14.15, 15.05, 0, 0.3, S - 0.07, S, 'liso', 0xa06f3f);
  ventana('frente', 15.08, 15.7, 0.02, 2.1, S - 0.02, {vidrio: 0x2b3236, marco: MARCO, nx: 1, ny: 1});
  // Apple-shaped logos: window and sign
  const logo = (cx, cy, r, z) => {
    const c = 0xeef4f8;
    cuad([cx - r, cy - r * 0.4, z], [cx - r * 0.45, cy - r, z], [cx - r * 0.45, cy + r * 0.8, z], [cx - r, cy + r * 0.45, z], 'liso', c);
    cuad([cx - r * 0.45, cy - r, z], [cx + r * 0.45, cy - r, z], [cx + r * 0.45, cy + r * 0.8, z], [cx - r * 0.45, cy + r * 0.8, z], 'liso', c);
    cuad([cx + r * 0.45, cy - r, z], [cx + r * 0.9, cy - r * 0.4, z], [cx + r * 0.6, cy + r * 0.1, z], [cx + r * 0.45, cy + r * 0.8, z], 'liso', c);
    cuad([cx, cy + r * 0.9, z], [cx + r * 0.3, cy + r, z], [cx + r * 0.4, cy + r * 1.5, z], [cx + r * 0.05, cy + r * 1.25, z], 'liso', c);
  };
  logo(14.6, 1.4, 0.2, S - 0.1);
  logo(14.8, 2.66, 0.09, S - 0.1);

  // Side railing by the right-hand wall
  baranda('der', 0.6, 2.5, 0, 15.9, {alto: 1.7, color: MARCO, cada: 0.14});

  // ---------- Inferred rear facade ----------
  rejilla(0.8, W - 0.8, 5.9, 9.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, 7.1, 8.9, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.2});
  rejilla(0.8, W - 0.8, 3.2, 5.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, 3.7, 5.1, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.2});
  ventana('fondo', 7.2, 9.0, 0.02, 2.4, B, {vidrio: 0x30363a, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 2, 4.6, 0, 2.5, B + 0.02, 'metal', 0x8a8d8d);
}

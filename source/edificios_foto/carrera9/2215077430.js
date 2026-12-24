export const medidas = { ancho: 26.5, fondo: 21.3, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9487, GRIS2 = 0xa39b8c, LAD = 0x9a5f48, LAD2 = 0x8a5340;
  const ROJO = 0x7c2f29, ROJO2 = 0x672520, ZINC = 0x8d9499, ZINC2 = 0x767d82;
  const MURO = 0x96938a, OSC = 0x34312e, VID = 0x2f3a40, MARCO = 0x5b4a3e;
  const XI = 0.1, XD = 26.4, ZF = 21.2;

  // ---------- Two-storey house: lower left bay ----------
  caja(XI, 2.7, 0, 5.7, 0.15, 14, 'concreto', GRIS2);
  caja(XI, 2.7, 5.7, 5.88, -0.25, 14, 'metal', OSC);
  caja(XI, 2.7, 3.0, 3.16, 0.08, 0.15, 'concreto', 0x87817a);
  ventana('frente', 0.35, 1.2, 4.0, 5.1, 0.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 1.35, 2.1, 4.0, 5.1, 0.15, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 0.6, 2.0, 1.1, 2.3, 0.15, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- Two-storey house: main plastered body ----------
  caja(2.7, 9.7, 0, 6.5, 0, 14, 'concreto', GRIS);
  caja(2.65, 9.75, 6.5, 6.64, -0.12, 14, 'concreto', 0x77726a);
  caja(2.7, 9.7, 3.0, 3.16, -0.07, 0, 'concreto', 0x858077);
  caja(2.7, 9.7, 0, 0.35, -0.04, 0, 'concreto', 0x6f6b64);
  ventana('frente', 3.75, 5.0, 4.05, 5.15, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 7.1, 8.55, 4.05, 5.15, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(3.65, 5.1, 3.93, 4.0, -0.1, 0, 'concreto', 0x858077);
  caja(7.0, 8.65, 3.93, 4.0, -0.1, 0, 'concreto', 0x858077);
  // white notice under the upper windows
  caja(5.4, 6.5, 3.25, 4.1, -0.06, 0, 'liso', 0xe4e4df);
  aviso('frente', 5.44, 6.46, 3.3, 4.05, -0.08, 'SE ARRIENDA', {fondo: 0xe8e8e3, tinta: 0x4a4a4a});
  // barred entrance
  ventana('frente', 5.35, 6.75, 0.05, 2.6, 0, {vidrio: 0x23282a, marco: 0xb7b4aa, nx: 2, ny: 1});
  for (let i = 1; i < 9; i++) {
    const x = 5.35 + i * 1.4 / 9;
    caja(x - 0.015, x + 0.015, 0.05, 2.6, -0.05, 0, 'metal', 0xc2c0b8);
  }
  caja(5.35, 6.75, 1.3, 1.36, -0.06, 0, 'metal', 0xc2c0b8);
  ventana('frente', 3.4, 4.7, 1.1, 2.3, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  // blue graffiti
  aviso('frente', 7.0, 9.65, 0.5, 2.35, -0.03, 'SKOR', {fondo: 0x8fa3a3, tinta: 0x3f9fc0});

  // ---------- Set-back unfinished brick storey on the house roof ----------
  caja(1.0, 8.6, 5.88, 7.75, 7, 13.9, 'ladrillo', LAD);
  caja(0.9, 8.7, 7.75, 7.9, 6.8, 14, 'metal', ZINC2);
  for (let i = 0; i < 4; i++) {
    const x = 1.0 + i * 2.45;
    caja(x, x + 0.25, 5.88, 7.75, 6.94, 7, 'concreto', GRIS2);
  }
  ventana('frente', 3.9, 5.1, 6.85, 7.55, 7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 6.4, 7.6, 6.85, 7.55, 7, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Brick bay with roof falling to the right ----------
  caja(9.7, 13.7, 0, 3.0, 0, 14, 'concreto', 0x9d978b);
  caja(9.7, 13.7, 3.0, 4.75, 0, 14, 'ladrillo', LAD);
  caja(9.7, 13.7, 2.95, 3.12, -0.07, 0, 'concreto', 0x858077);
  caja(13.45, 13.7, 0, 4.75, -0.05, 0, 'concreto', GRIS2);
  cuad([9.7, 4.75, 0], [13.7, 4.75, 0], [13.7, 4.8, 0], [9.7, 6.3, 0], 'ladrillo', LAD);
  cuad([9.7, 4.75, 14], [13.7, 4.75, 14], [13.7, 4.8, 14], [9.7, 6.3, 14], 'ladrillo', LAD2);
  cuad([9.7, 6.42, -0.4], [13.95, 4.82, -0.4], [13.95, 4.82, 14.1], [9.7, 6.42, 14.1], 'metal', ZINC);
  cuad([9.7, 6.22, -0.4], [13.95, 4.62, -0.4], [13.95, 4.82, -0.4], [9.7, 6.42, -0.4], 'metal', 0x4a4b4c);
  cuad([13.95, 4.62, -0.4], [13.95, 4.62, 14.1], [13.95, 4.82, 14.1], [13.95, 4.82, -0.4], 'metal', 0x4a4b4c);
  ventana('frente', 10.1, 11.6, 3.85, 5.05, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  // orange graffiti
  aviso('frente', 9.8, 13.35, 0.45, 2.45, -0.03, 'KOES', {fondo: 0x9a8f7c, tinta: 0xe39a2c});

  // ---------- Red sheet-metal gate ----------
  caja(13.7, 19.0, 0, 4.85, 0.05, 0.25, 'metal', ROJO);
  caja(13.7, 13.88, 0, 4.95, -0.04, 0.3, 'metal', ROJO2);
  caja(18.82, 19.0, 0, 4.95, -0.04, 0.3, 'metal', ROJO2);
  caja(13.7, 19.0, 4.8, 4.98, -0.04, 0.3, 'metal', ROJO2);
  caja(13.88, 18.82, 2.95, 3.05, 0, 0.05, 'metal', ROJO2);
  for (let i = 1; i < 12; i++) {
    const x = 13.88 + i * 4.94 / 12;
    const g = i === 6 ? 0.04 : 0.018;
    caja(x - g, x + g, 0.05, 4.8, 0.01, 0.05, 'metal', ROJO2);
  }
  // wicket door outline and handle
  caja(16.45, 17.4, 2.1, 2.16, 0, 0.05, 'metal', ROJO2);
  caja(16.55, 16.65, 1.0, 1.15, -0.03, 0.05, 'metal', 0x2a2a2a);
  aviso('frente', 14.6, 16.2, 0.4, 1.9, -0.01, 'ANR', {fondo: 0x7c2f29, tinta: 0xc9c5c2});
  // red panel stepping over the wall
  caja(19.0, 20.1, 3.1, 4.85, 0.05, 0.25, 'metal', ROJO);

  // ---------- Block wall with graffiti ----------
  caja(19.0, XD, 0, 3.1, 0, 0.25, 'concreto', MURO);
  caja(19.0, XD, 3.1, 3.2, -0.04, 0.29, 'concreto', 0x7d7a73);
  for (let i = 0; i < 4; i++) {
    const x = 19.0 + i * 2.383;
    caja(x, x + 0.25, 0, 3.1, -0.05, 0, 'concreto', 0x88857d);
  }
  aviso('frente', 19.5, 22.9, 0.5, 2.4, -0.07, 'ANDS', {fondo: 0x96938a, tinta: 0x1f1f24});
  aviso('frente', 23.95, 26.1, 0.5, 2.4, -0.07, 'EKS', {fondo: 0x96938a, tinta: 0x1f1f24});

  // white board mounted over the wall
  caja(20.4, 20.52, 3.1, 5.9, 0.1, 0.2, 'metal', 0x55585a);
  caja(22.5, 22.62, 3.1, 5.9, 0.1, 0.2, 'metal', 0x55585a);
  caja(20.2, 22.8, 3.25, 5.95, 0.02, 0.1, 'liso', 0xd9dad6);
  aviso('frente', 20.3, 22.7, 4.7, 5.8, 0, 'DEPOSITO', {fondo: 0xdedfdb, tinta: 0x55585c});
  aviso('frente', 20.3, 22.7, 3.4, 4.6, 0, 'DE MADERAS', {fondo: 0xdedfdb, tinta: 0x55585c});

  // ---------- Right boundary: patched corrugated sheets ----------
  for (let i = 0; i < 4; i++) {
    const z0 = 0.25 + i * 2.19, z1 = z0 + 2.19;
    const h = [3.1, 2.95, 3.2, 3.0][i];
    const c = [0x8f979c, 0x9aa1a5, 0x858d92, 0x949686][i];
    caja(26.24, 26.34, 0, h, z0, z1, 'metal', c);
    for (let k = 1; k < 9; k++) {
      const y = k * h / 9;
      caja(26.34, 26.39, y - 0.035, y + 0.035, z0, z1, 'metal', k % 3 ? 0xa3aaae : ZINC2);
    }
    caja(26.1, 26.24, 0, h + 0.1, z0, z0 + 0.14, 'concreto', 0x5e4d3f);
  }

  // ---------- Yard and timber stack ----------
  caja(13.7, 26.24, 0, 0.06, 0.25, 9, 'concreto', 0x77705f);
  for (let r = 0; r < 12; r++) {
    const n = 12 - Math.floor(r / 2);
    for (let k = 0; k < n; k++) {
      const z = 4.6 + (12 - n) * 0.16 + k * 0.32;
      const x1 = 25.3 + ((r * 7 + k * 5) % 6) * 0.12;
      const y = 0.06 + r * 0.3;
      caja(20.9 + ((r * 3 + k) % 4) * 0.12, x1, y, y + 0.3, z, z + 0.29, 'liso', (r + k) % 2 ? 0x5d4634 : 0x4c3a2d);
      pano('der', z + 0.03, z + 0.26, y + 0.03, y + 0.27, x1 + 0.01, 'liso', (r + k) % 3 ? 0xb48a5c : 0x9c744b);
    }
  }

  // ---------- Corrugated shed behind the yard ----------
  caja(13.7, XD - 0.08, 0, 4.9, 9, ZF - 0.08, 'metal', ZINC);
  cuad([13.7, 4.9, 9], [26.32, 4.9, 9], [26.32, 5.1, 9], [13.7, 5.1, 9], 'metal', ZINC);
  cuad([13.7, 4.9, 21.12], [26.32, 4.9, 21.12], [26.32, 6.1, 21.12], [13.7, 6.1, 21.12], 'metal', ZINC);
  cuad([26.32, 4.9, 9], [26.32, 4.9, 21.12], [26.32, 6.1, 21.12], [26.32, 5.1, 9], 'metal', ZINC);
  cuad([13.7, 4.9, 9], [13.7, 4.9, 21.12], [13.7, 6.1, 21.12], [13.7, 5.1, 9], 'metal', ZINC);
  inclinado(13.6, XD, 5.08, 8.6, 6.12, ZF, 'metal', 0x7b7f80);
  caja(13.7, XD, 4.9, 5.09, 8.6, 9, 'metal', 0xb9b8b0);
  // open loading bays, in shadow
  for (let i = 0; i < 3; i++) {
    const x = 14.2 + i * 4.1;
    pano('frente', x, x + 3.5, 0.06, 3.9, 8.98, 'liso', 0x2b2a28);
    caja(x - 0.3, x - 0.1, 0, 4.9, 8.85, 9, 'metal', 0x5e6163);
  }
  // vertical ribs on side and back
  for (let i = 0; i < 30; i++) {
    const z = 9.2 + i * 0.405;
    caja(26.32, 26.38, 2.2, 4.9, z - 0.04, z + 0.04, 'metal', i % 4 ? 0x9da4a7 : ZINC2);
  }
  pano('der', 9, 21.1, 0, 2.2, 26.34, 'concreto', 0x8f8b82);
  for (let i = 0; i < 26; i++) {
    const x = 13.95 + i * 0.485;
    caja(x - 0.04, x + 0.04, 0, 4.9, 21.12, 21.18, 'metal', i % 4 ? 0x9da4a7 : ZINC2);
  }
  // roof seams
  for (let i = 0; i < 13; i++) {
    const x = 13.9 + i;
    cuad([x, 5.11, 8.6], [x + 0.08, 5.11, 8.6], [x + 0.08, 6.15, ZF], [x, 6.15, ZF], 'metal', 0x62676a);
  }

  // ---------- Single-storey rear annex ----------
  caja(XI, 13.7, 0, 3.3, 14, ZF, 'ladrillo', LAD2);
  caja(XI, 13.7, 3.3, 3.42, 14, ZF, 'metal', ZINC2);
  for (let i = 0; i < 3; i++) {
    const x = 1.6 + i * 4.1;
    ventana('fondo', x, x + 1.4, 1.2, 2.3, ZF, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // rear upper windows of the house
  ventana('fondo', 3.8, 5.1, 4.1, 5.2, 14, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.1, 8.4, 4.1, 5.2, 14, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 10.4, 11.7, 3.7, 4.6, 14, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Left party wall ----------
  pano('izq', 0.15, 14, 2.98, 3.16, 0.07, 'concreto', 0x858077);
  ventana('izq', 3.2, 4.4, 4.05, 5.1, XI, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 8.6, 9.8, 4.05, 5.1, XI, {vidrio: VID, marco: MARCO, nx: 2});
}

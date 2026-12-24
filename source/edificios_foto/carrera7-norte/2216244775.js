export const medidas = { ancho: 22, fondo: 11, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4dfd6, ROJO = 0xb8564f, LADR = 0xc48e6c, LADR2 = 0xa8694c;
  const OXIDO = 0x8a5a48, OSCURO = 0x37322f, VERDE = 0x35573f, BEIGE = 0x8f7c66;
  const REJA = 0xf0f0ec, GRIS = 0xa7a39b, ZINC = 0x9c9a95, VID = 0x35444d;

  // ---------- Paved yards ----------
  caja(0.05, 5.05, 0, 0.06, 0.14, 3.1, 'concreto', GRIS);
  caja(5.05, 11.1, 0, 0.06, 0.2, 8.2, 'concreto', GRIS);
  caja(11.1, 21.8, 0, 0.06, 0.45, 2.7, 'concreto', GRIS);

  // ---------- Left house: white walls, red pitched roof ----------
  caja(0.05, 5, 0, 4.4, 3, 10.85, 'liso', BLANCO);
  caja(0.05, 5, 0, 0.5, 2.95, 3, 'liso', 0x9a5148);
  inclinado(0.02, 5.05, 4.34, 2.6, 5.1, 6.9, 'metal', ROJO);
  inclinado(0.02, 5.05, 5.1, 6.9, 4.38, 10.9, 'metal', ROJO);
  caja(0.02, 5.05, 4.2, 4.36, 2.58, 2.66, 'metal', 0xc8726a);
  caja(0.02, 5.05, 4.24, 4.36, 2.6, 3.02, 'liso', 0xd8cfc4);
  caja(0.02, 5.05, 5.04, 5.16, 6.78, 7.02, 'metal', 0xa34a44);
  for (const x of [0.05, 5]) {
    cuad([x, 4.4, 3], [x, 4.4, 6.9], [x, 5.08, 6.9], [x, 4.4, 10.85], 'liso', BLANCO);
    cuad([x, 4.36, 2.62], [x, 4.4, 3], [x, 5.08, 6.9], [x, 4.4, 3.05], 'liso', BLANCO);
  }
  for (let i = 0; i <= 10; i++) {
    const x = 0.05 + i * 0.49;
    inclinado(x, x + 0.05, 4.37, 2.6, 5.13, 6.9, 'metal', 0xcb7970);
  }
  ventana('frente', 0.5, 2.1, 2.5, 3.9, 3, {vidrio: VID, marco: 0xf2f2ee, nx: 3, ny: 2});
  ventana('frente', 2.9, 4.5, 2.5, 3.9, 3, {vidrio: VID, marco: 0xf2f2ee, nx: 3, ny: 2});
  ventana('frente', 0.5, 2.1, 0.8, 1.9, 3, {vidrio: VID, marco: 0xf2f2ee, nx: 2});
  caja(3.2, 4.2, 0.06, 2.15, 2.94, 3, 'metal', 0x6b4438);
  ventana('der', 4, 5.4, 1.1, 2.4, 5, {vidrio: VID, marco: 0xf2f2ee, nx: 2});

  // ---------- Rear connecting wing around the yard ----------
  caja(5, 7.2, 0, 3.8, 6.75, 10.85, 'liso', 0xd9d1c5);
  caja(7.2, 11.1, 0, 3.8, 8.15, 10.85, 'liso', 0xd9d1c5);
  caja(5, 7.25, 3.8, 3.95, 6.7, 10.87, 'metal', ZINC);
  caja(7.25, 11.1, 3.8, 3.95, 8.1, 10.87, 'metal', ZINC);
  caja(5.6, 6.6, 0.06, 2.2, 6.7, 6.75, 'metal', 0x6b4438);
  ventana('frente', 5.5, 6.7, 2.5, 3.4, 6.75, {vidrio: VID, marco: REJA, nx: 2});
  ventana('frente', 7.7, 9.1, 1.1, 3.1, 8.15, {vidrio: VID, marco: REJA, nx: 2, ny: 2});
  ventana('frente', 9.5, 10.8, 1.1, 3.1, 8.15, {vidrio: VID, marco: REJA, nx: 2, ny: 2});

  // ---------- Right building ----------
  caja(11.1, 21.75, 0, 4.1, 2.6, 10.8, 'liso', 0xd6d2c9);
  caja(11.1, 21.75, 0, 0.7, 2.54, 2.6, 'ladrillo', LADR2);
  // parapets
  caja(11.1, 21.75, 4.1, 4.65, 2.6, 2.78, 'liso', 0xc9c5bd);
  caja(11.1, 11.28, 4.1, 4.65, 2.78, 10.8, 'ladrillo', LADR2);
  caja(21.57, 21.75, 4.1, 4.65, 2.78, 10.8, 'ladrillo', LADR2);
  caja(11.1, 21.75, 4.1, 4.85, 10.62, 10.8, 'ladrillo', LADR2);
  caja(11.1, 21.78, 4.65, 4.72, 2.52, 2.82, 'concreto', 0xb5b0a7);
  // corrugated roof
  inclinado(11.28, 21.57, 4.2, 2.78, 4.6, 10.62, 'metal', ZINC);
  for (let i = 0; i < 20; i++) {
    const x = 11.5 + i * 0.51;
    inclinado(x, x + 0.08, 4.24, 2.78, 4.64, 10.62, 'metal', 0x827f7a);
  }
  // long pale sign boards, lettering not legible in the photos
  caja(11.4, 15.2, 3.75, 4.6, 2.48, 2.6, 'liso', 0xc9cbd0);
  caja(15.5, 20.9, 3.75, 4.6, 2.48, 2.6, 'liso', 0xe6e5e2);
  caja(11.8, 14.6, 4.15, 4.38, 2.46, 2.48, 'liso', 0x7d8390);
  caja(16.1, 20.3, 4.24, 4.42, 2.46, 2.48, 'liso', 0x70747c);
  caja(16.9, 19.5, 3.93, 4.05, 2.46, 2.48, 'liso', 0x8b8f96);
  // facade openings
  for (const x of [11.6, 14, 18.2, 20]) {
    const w = x === 20 ? 1.3 : 1.5;
    ventana('frente', x, x + w, 1.3, 3.3, 2.6, {vidrio: VID, marco: REJA, nx: 2, ny: 2});
    caja(x - 0.08, x + w + 0.08, 1.16, 1.27, 2.46, 2.6, 'concreto', 0xb5b0a7);
  }
  caja(16.2, 17.5, 0.06, 2.5, 2.52, 2.6, 'metal', 0x65605a);
  ventana('frente', 16.2, 17.5, 2.65, 3.3, 2.6, {vidrio: VID, marco: REJA, nx: 2});
  // back windows
  ventana('fondo', 12.6, 14, 1.6, 2.9, 10.8, {vidrio: VID, marco: REJA, nx: 2});
  ventana('fondo', 18.4, 19.8, 1.6, 2.9, 10.8, {vidrio: VID, marco: REJA, nx: 2});

  // ---------- Street fence, left: rusty sheets ----------
  caja(0.05, 5.1, 0, 0.25, 0.12, 0.3, 'concreto', 0x8e887f);
  caja(0.05, 5.1, 0.25, 2.8, 0.18, 0.24, 'metal', OXIDO);
  for (let i = 0; i < 17; i++) {
    const x = 0.15 + i * 0.29;
    caja(x, x + 0.1, 0.25, 2.8, 0.14, 0.18, 'metal', i % 3 === 0 ? 0x74483a : 0x9a6852);
  }
  for (const x of [0.05, 1.7, 3.35, 4.98]) {
    caja(x, x + 0.12, 0, 3, 0.11, 0.27, 'metal', OSCURO);
  }
  caja(0.05, 5.1, 2.75, 2.85, 0.12, 0.26, 'metal', OSCURO);
  // dark braced gate at the far left
  cuad([0.17, 0.3, 0.125], [0.32, 0.3, 0.125], [1.7, 2.75, 0.125], [1.55, 2.75, 0.125], 'metal', OSCURO);
  caja(0.17, 1.7, 1.45, 1.55, 0.12, 0.18, 'metal', OSCURO);

  // ---------- Street fence, centre: green mesh gate + beige panel ----------
  caja(5.1, 11.15, 0, 0.2, 0.3, 0.46, 'concreto', 0x8e887f);
  caja(5.1, 8.3, 0.2, 2.9, 0.36, 0.41, 'liso', VERDE);
  for (let i = 1; i < 8; i++) {
    const x = 5.1 + i * 0.4;
    caja(x, x + 0.03, 0.2, 2.9, 0.33, 0.36, 'metal', 0x54705a);
  }
  for (const y of [0.25, 1.5, 2.82]) {
    caja(5.1, 8.3, y, y + 0.06, 0.32, 0.36, 'metal', 0x4c5f50);
  }
  caja(8.3, 11.15, 0.2, 3, 0.36, 0.42, 'liso', BEIGE);
  for (let i = 1; i < 6; i++) {
    const x = 8.3 + i * 0.47;
    caja(x, x + 0.03, 0.2, 3, 0.34, 0.36, 'liso', 0x786651);
  }
  for (const x of [5.05, 6.65, 8.24, 9.7]) {
    caja(x, x + 0.1, 0, 3.05, 0.28, 0.44, 'metal', 0xb9b4a9);
  }
  caja(5.02, 5.14, 0, 2.8, 0.14, 0.46, 'metal', OSCURO);

  // ---------- Street wall, right: brick with white grilles ----------
  const z0 = 0.44, z1 = 0.62;
  caja(11.1, 21.8, 0, 1.15, z0, z1, 'ladrillo', LADR);
  caja(11.1, 21.8, 0, 0.18, z0 - 0.03, z0, 'concreto', 0x9c9388);
  const rejas = [[11.35, 13.75], [16, 18.4], [20, 21.6]];
  const muros = [[11.1, 11.35], [13.75, 16], [18.4, 20], [21.6, 21.8]];
  for (const m of muros) {
    caja(m[0], m[1], 1.15, 3, z0, z1, 'ladrillo', LADR);
    caja(m[0], m[1], 3, 3.07, z0 - 0.03, z1 + 0.03, 'concreto', 0xb9a48e);
  }
  for (const r of rejas) {
    caja(r[0], r[1], 1.15, 1.21, z0 - 0.02, z1 + 0.02, 'concreto', 0xb9a48e);
    for (const y of [1.3, 2.05, 2.75]) {
      caja(r[0], r[1], y, y + 0.05, 0.51, 0.55, 'metal', REJA);
    }
    const n = Math.round((r[1] - r[0]) / 0.16);
    const p = (r[1] - r[0]) / n;
    for (let i = 0; i < n; i++) {
      const x = r[0] + (i + 0.5) * p;
      caja(x - 0.025, x + 0.025, 1.21, i % 2 ? 2.95 : 3.08, 0.48, 0.52, 'metal', REJA);
    }
  }

  // ---------- Side walls closing the front yards ----------
  caja(0.05, 0.2, 0, 2.8, 0.24, 3, 'ladrillo', LADR2);
  caja(21.62, 21.78, 0, 3, 0.62, 2.6, 'ladrillo', LADR);
  caja(11.12, 11.28, 0, 3, 0.62, 2.6, 'ladrillo', LADR);
}

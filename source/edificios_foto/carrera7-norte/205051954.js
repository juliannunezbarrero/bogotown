export const medidas = { ancho: 17.0, fondo: 35.2, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5634b, LAD2 = 0x8a4f3c, LADC = 0xb0705a, CON = 0xb5a698, GRIS = 0x8d8a84;
  const VID = 0x39444a, MAR = 0x2b2826, AZUL = 0x14245c, BLANCO = 0xd9dcd8, OSC = 0x24262a;
  const L = 0.35, R = 16.9, F = 0.6, C = 0.9;
  const T = 14.3, P = 14.75;

  // ---------- main volumes ----------
  caja(L, R, 0, 4.6, 1.5, 11.8, 'ladrillo', LAD);
  caja(L, R, 4.6, T, C, 11.8, 'ladrillo', LAD);
  caja(8.05, R, 0, T, 11.8, 22.65, 'ladrillo', LAD);
  caja(0.15, R, 0, T, 22.65, 34.7, 'ladrillo', LAD);
  techo(L + 0.25, R - 0.25, C, 11.6, T + 0.02, 'concreto', GRIS);
  techo(8.3, R - 0.25, 11.6, 22.9, T + 0.02, 'concreto', GRIS);
  techo(0.4, R - 0.25, 22.9, 34.45, T + 0.02, 'concreto', GRIS);

  // ---------- front facade, windows truly recessed ----------
  const pisos = [[5.95, 7.6], [8.9, 10.55], [11.7, 13.3]];
  const vanos = [[0.9, 2.25, 2], [3.3, 6.75, 3], [7.05, 10.3, 2], [11.7, 15.2, 3]];
  const bandas = [[4.6, 5.95], [7.6, 8.9], [10.55, 11.7], [13.3, P]];
  for (const b of bandas) caja(L, R, b[0], b[1], F, C, 'ladrillo', LAD);
  for (const y of pisos) {
    let x = L;
    for (const v of vanos) {
      caja(x, v[0], y[0], y[1], F, C, 'ladrillo', LAD);
      x = v[1];
      ventana('frente', v[0], v[1], y[0], y[1], C, {vidrio: VID, marco: MAR, nx: v[2], ny: 1, grosor: 0.06});
      // pale sill and shaded lintel
      caja(v[0] - 0.05, v[1] + 0.05, y[0] - 0.1, y[0] + 0.02, F - 0.05, C, 'concreto', CON);
      pano('frente', v[0] - 0.05, v[1] + 0.05, y[1], y[1] + 0.14, F - 0.01, 'ladrillo', LAD2);
    }
    caja(x, R, y[0], y[1], F, C, 'ladrillo', LAD);
    // blinds of the third bay
    for (let k = 1; k < 5; k++) {
      const yy = y[0] + (y[1] - y[0]) * k / 5;
      pano('frente', 7.15, 10.2, yy, yy + 0.05, C - 0.03, 'liso', 0x8d9692);
    }
  }
  // soffit of the overhang, joint and brick courses
  cuad([L, 4.59, F], [R, 4.59, F], [R, 4.59, 1.5], [L, 4.59, 1.5], 'concreto', CON);
  pano('frente', 11.0, 11.05, 4.6, P, F - 0.01, 'liso', 0x6b3f31);
  pano('frente', L, R, 14.2, 14.28, F - 0.01, 'ladrillo', LAD2);

  // ---------- ground floor: Banco de Bogota ----------
  const G = 0.85;
  caja(L, R, 0, G, 0.3, 1.5, 'concreto', 0x8c7a6c);
  for (let i = 0; i < 4; i++) {
    caja(1.6, R, 0, G - 0.17 * (i + 1), 0.3 - 0.3 * (i + 1), 0.3 - 0.3 * i, 'concreto', i % 2 ? 0x77706a : 0x857c74);
  }
  caja(L, R, 3.85, 4.58, 1.0, 1.5, 'ladrillo', LAD);
  const muros = [[L, 0.5], [1.6, 6.6], [12.8, 13.1], [14.9, R]];
  for (const m of muros) caja(m[0], m[1], G, 3.85, 1.0, 1.5, 'ladrillo', LADC);
  // recessed side entrance on the left
  ventana('frente', 0.5, 1.6, G, 3.85, 1.5, {vidrio: 0x25292c, marco: MAR, nx: 2, ny: 1});
  pano('frente', 0.95, 1.55, 1.3, 2.75, 1.42, 'liso', BLANCO);
  // glazed bank front with door
  caja(6.6, 10.4, G, 3.85, 1.2, 1.5, 'liso', OSC);
  ventana('frente', 6.6, 8.3, G, 3.0, 1.2, {vidrio: 0x2d383c, marco: 0x3b3e40, nx: 2, ny: 1});
  ventana('frente', 6.6, 8.3, 3.0, 3.85, 1.2, {vidrio: 0x2d383c, marco: 0x3b3e40, nx: 2, ny: 1});
  ventana('frente', 8.3, 10.4, G, 3.85, 1.2, {vidrio: 0x35444a, marco: 0x3b3e40, nx: 2, ny: 2});
  // frosted panes
  caja(10.4, 12.8, G, 3.85, 1.2, 1.5, 'liso', BLANCO);
  ventana('frente', 10.4, 12.8, G, 3.85, 1.2, {vidrio: 0xb9c4c2, marco: 0x9a9d9c, nx: 2, ny: 1});
  caja(13.1, 14.9, G, 3.85, 1.2, 1.5, 'liso', BLANCO);
  ventana('frente', 13.1, 14.9, G, 3.85, 1.2, {vidrio: 0xb9c4c2, marco: 0x9a9d9c, nx: 2, ny: 1});
  // blue fascia, lettering and round emblem
  caja(L, 14.9, 3.87, 4.57, 0.72, 1.0, 'liso', AZUL);
  cuad([L, 3.87, 0.72], [14.9, 3.87, 0.72], [14.9, 3.87, 1.0], [L, 3.87, 1.0], 'liso', AZUL);
  aviso('frente', 5.8, 9.3, 3.92, 4.52, 0.7, 'Banco de Bogotá', {fondo: AZUL, tinta: 0xffffff});
  const disco = (cx, cy, r, z, c1, c2) => {
    const pt = (i) => [cx + r * Math.cos(i * Math.PI / 6), cy + r * Math.sin(i * Math.PI / 6), z];
    for (let i = 0; i < 12; i += 2) cuad([cx, cy, z], pt(i), pt(i + 1), pt(i + 2), 'liso', i < 6 ? c1 : c2);
  };
  disco(9.62, 4.22, 0.28, 0.7, 0xd3353a, 0xe9b23c);
  disco(9.58, 4.22, 0.13, 0.685, AZUL, AZUL);

  // ---------- parapets and copings ----------
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, T, P, z0, z1, 'ladrillo', LAD);
    caja(x0 - 0.03, x1 + 0.03, P, P + 0.15, z0 - 0.03, z1 + 0.03, 'ladrillo', LAD2);
  };
  caja(L - 0.03, R + 0.05, P, P + 0.15, F - 0.1, C + 0.03, 'ladrillo', LAD2);
  pretil(R - 0.25, R, C + 0.06, 34.42);
  pretil(L, L + 0.25, C + 0.06, 11.52);
  pretil(L, 8.05, 11.55, 11.8);
  pretil(8.05, 8.3, 11.86, 22.59);
  pretil(0.15, 8.3, 22.65, 22.9);
  pretil(0.15, 0.4, 22.96, 34.42);
  pretil(0.15, R, 34.45, 34.7);

  // ---------- set-back top floor ----------
  caja(1.3, 16.2, T, 16.95, 3.5, 11.0, 'ladrillo', LAD);
  caja(1.2, 16.3, 16.95, 17.1, 3.4, 11.1, 'ladrillo', LAD2);
  techo(1.4, 16.1, 3.6, 10.9, 17.12, 'concreto', GRIS);
  const atico = [[1.8, 4.2, 2], [5.6, 6.9, 2], [8.1, 10.4, 2], [12.1, 14.9, 3]];
  for (const a of atico) ventana('frente', a[0], a[1], 14.5, 16.35, 3.5, {vidrio: VID, marco: MAR, nx: a[2], ny: 1});
  ventana('der', 5.0, 7.0, 14.9, 16.3, 16.2, {vidrio: VID, marco: MAR, nx: 2});
  for (const a of [[2.5, 4.5], [6.5, 8.5], [11, 13.5]]) {
    ventana('fondo', a[0], a[1], 14.9, 16.3, 11.0, {vidrio: VID, marco: MAR, nx: 2});
  }
  // planter behind the front parapet
  caja(1.3, 4.0, T, 14.85, 0.95, 1.5, 'concreto', CON);
  for (let i = 0; i < 9; i++) {
    caja(1.35 + i * 0.29, 1.64 + i * 0.29, 14.8, 15.05 + 0.07 * ((i * 5) % 4), 1.0, 1.45, 'liso', i % 2 ? 0x566b33 : 0x6a7d40);
  }

  // ---------- chimneys ----------
  const chimenea = (x0, x1, z0, z1, h) => {
    caja(x0, x1, T, h - 0.35, z0, z1, 'ladrillo', LADC);
    caja(x0 + 0.1, x1 - 0.1, h - 0.35, h - 0.12, z0 + 0.1, z1 - 0.1, 'liso', 0x4a332b);
    caja(x0 - 0.05, x1 + 0.05, h - 0.12, h, z0 - 0.05, z1 + 0.05, 'ladrillo', LAD2);
    for (const x of [x0, x1 - 0.14]) for (const z of [z0, z1 - 0.14]) {
      caja(x, x + 0.14, h - 0.35, h - 0.12, z, z + 0.14, 'ladrillo', LAD);
    }
  };
  chimenea(6.98, 7.78, 2.1, 3.38, 17.8);
  chimenea(11.05, 11.85, 2.1, 3.38, 18.5);
  chimenea(14.6, 15.6, 21.0, 22.0, 16.9);

  // ---------- rear roof volumes ----------
  caja(9.6, 14.2, T, 16.7, 15.0, 20.0, 'ladrillo', LAD);
  caja(9.5, 14.3, 16.7, 16.85, 14.9, 20.1, 'concreto', CON);
  ventana('der', 16.2, 18.6, 15.0, 16.3, 14.2, {vidrio: VID, marco: MAR, nx: 3});
  caja(3.0, 14.0, T, 16.7, 25.0, 32.0, 'ladrillo', LAD);
  caja(2.9, 14.1, 16.7, 16.85, 24.9, 32.1, 'concreto', CON);
  ventana('der', 26.0, 30.5, 14.9, 16.4, 14.0, {vidrio: VID, marco: 0xb8bab8, nx: 4});
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 4 + i * 3.3, 6 + i * 3.3, 14.9, 16.3, 32.0, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- right side ----------
  const lado = [[2.2, 3.6, 2], [5.2, 8.2, 3], [9.6, 11.2, 2], [13.0, 15.6, 3], [17.0, 18.4, 2], [20.0, 21.6, 2], [23.8, 27.6, 4], [29.2, 33.0, 4]];
  for (const y of pisos) {
    for (const v of lado) {
      ventana('der', v[0], v[1], y[0], y[1], R, {vidrio: VID, marco: MAR, nx: v[2], ny: 1, saliente: 0.05});
      caja(R - 0.05, R + 0.07, y[0] - 0.11, y[0] - 0.01, v[0] - 0.05, v[1] + 0.05, 'concreto', CON);
    }
  }
  for (const v of [[5.2, 8.2, 3], [13.0, 15.6, 3], [23.8, 27.6, 4]]) {
    ventana('der', v[0], v[1], 1.9, 3.5, R, {vidrio: VID, marco: MAR, nx: v[2], saliente: 0.05});
  }
  pano('der', 19.9, 21.1, 0, 2.5, R + 0.02, 'metal', 0x3a3532);
  for (const y of [4.5, 7.95, 10.95]) pano('der', 1.5, 34.7, y, y + 0.1, R + 0.015, 'concreto', CON);

  // ---------- courtyard on the left ----------
  const niveles = [[1.5, 3.2], pisos[0], pisos[1], pisos[2]];
  for (const y of niveles) {
    for (const a of [[1.6, 3.4], [5.0, 7.0]]) {
      ventana('fondo', a[0], a[1], y[0], y[1], 11.8, {vidrio: VID, marco: MAR, nx: 2});
      ventana('frente', a[0], a[1], y[0], y[1], 22.65, {vidrio: VID, marco: MAR, nx: 2});
    }
    for (const a of [[13.0, 15.0], [16.2, 18.2], [19.4, 21.4]]) {
      ventana('izq', a[0], a[1], y[0], y[1], 8.05, {vidrio: VID, marco: MAR, nx: 2});
    }
    // back facade
    for (const a of [[1.2, 3.2], [4.8, 7.6], [9.2, 12.0], [13.6, 15.8]]) {
      ventana('fondo', a[0], a[1], y[0], y[1], 34.7, {vidrio: VID, marco: MAR, nx: 2});
      caja(a[0] - 0.05, a[1] + 0.05, y[0] - 0.11, y[0] - 0.01, 34.65, 34.77, 'concreto', CON);
    }
  }
}

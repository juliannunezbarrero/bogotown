export const medidas = { ancho: 15, fondo: 16.5, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 3.0;
  const STONE = 0x82765f, TERRA = 0xa4604a, DARK = 0x23262b, WHITE = 0xc9c7c4;
  const PINK = 0xb9696a, RED = 0x9e3038, SLATE = 0x3d4754, BLACK = 0x17161a;

  // ---------- Raised stone and brick base ----------
  caja(0, 14.95, 0, H, 0.3, 16.5, 'concreto', STONE);
  caja(0, 14.95, 0, H, 0, 0.3, 'ladrillo', PINK);
  caja(0, 14.95, H, H + 0.1, 0, 0.35, 'concreto', 0x4a4340);
  techo(0.05, 14.9, 0.35, 16.45, H + 0.02, 'liso', 0x5f7a38);
  techo(12.6, 14.9, 0.35, 16.45, H + 0.04, 'concreto', 0x9a9484);

  // Irregular stone masonry on the right side
  const tones = [0x8d8069, 0x766b57, 0x9b8a68, 0x6a6151, 0x857a66, 0xa08c63];
  const rows = 8, rh = H / rows;
  for (let r = 0; r < rows; r++) {
    let z = 0.03, k = 0;
    while (z < 16.4) {
      const w = 0.55 + ((r * 5 + k * 7) % 6) * 0.09;
      const e = Math.min(z + w, 16.47);
      if (e - z > 0.1) {
        pano('der', z, e - 0.04, r * rh + 0.02, (r + 1) * rh - 0.02, 14.975,
          'concreto', tones[(r * 3 + k * 5 + ((r * k) % 4)) % 6]);
      }
      z = e;
      k++;
    }
  }

  // ---------- Mural on the street wall ----------
  const q = (pts, d, color) => cuad(
    [pts[0][0], pts[0][1], -d], [pts[1][0], pts[1][1], -d],
    [pts[2][0], pts[2][1], -d], [pts[3][0], pts[3][1], -d], 'liso', color);
  const r = (a, b, c, e, d, color) => pano('frente', a, b, c, e, -d, 'liso', color);

  // Left: slate background with white block letters
  r(0, 5.6, 0.12, 2.72, 0.02, SLATE);
  r(0, 11, 2.72, 2.98, 0.02, RED);
  r(0.1, 0.4, 0.5, 2.6, 0.04, WHITE);
  r(0.4, 1.3, 0.5, 0.85, 0.04, WHITE);
  r(1.3, 1.6, 0.5, 2.6, 0.04, WHITE);
  r(2.1, 2.45, 0.5, 2.6, 0.04, WHITE);
  r(2.45, 3.5, 2.25, 2.6, 0.04, WHITE);
  r(2.45, 3.3, 1.4, 1.72, 0.04, WHITE);
  r(2.45, 3.5, 0.5, 0.85, 0.04, WHITE);
  r(4.0, 5.3, 0.5, 2.6, 0.04, WHITE);
  r(4.4, 4.95, 1.75, 2.2, 0.06, SLATE);
  r(4.4, 4.95, 0.9, 1.3, 0.06, SLATE);

  // Centre: white shapes and lightning bolt outlined in black
  r(5.6, 11, 0.12, 2.72, 0.02, RED);
  q([[5.6, 0.15], [7.5, 0.15], [7.3, 2.7], [5.6, 2.7]], 0.04, BLACK);
  q([[5.75, 0.3], [6.8, 0.3], [7.0, 2.5], [5.75, 2.5]], 0.06, WHITE);
  q([[7.2, 1.25], [10.0, 1.6], [11.5, 2.85], [7.5, 2.85]], 0.08, BLACK);
  q([[7.0, 0.2], [10.9, 1.8], [8.6, 2.1], [7.7, 1.3]], 0.08, BLACK);
  q([[7.5, 1.42], [9.7, 1.75], [10.9, 2.7], [7.9, 2.7]], 0.1, WHITE);
  q([[7.3, 0.45], [10.2, 1.7], [8.7, 1.85], [8.0, 1.3]], 0.1, WHITE);
  q([[8.4, 0.12], [11.2, 0.12], [10.7, 1.15], [9.2, 1.15]], 0.04, BLACK);
  q([[8.7, 0.12], [10.8, 0.12], [10.4, 0.95], [9.4, 0.95]], 0.06, WHITE);
  aviso('frente', 8.3, 9.5, 2.2, 2.55, -0.12, 'TBKG', {fondo: WHITE, tinta: 0xa3202c});

  // Right: pink field with blue and white lettering
  r(11.2, 14.9, 0.1, 2.95, 0.02, 0xb8706f);
  aviso('frente', 12.2, 14.4, 2.3, 2.85, -0.04, 'SOLI', {fondo: 0xb8706f, tinta: 0x39499a});
  aviso('frente', 12.5, 14.2, 1.55, 2.25, -0.04, 'TP', {fondo: 0xb8706f, tinta: 0x7fa6cc});
  aviso('frente', 11.4, 14.8, 0.9, 1.5, -0.04, 'COLOMBIA', {fondo: 0xb07078, tinta: 0xd8cfc8});
  aviso('frente', 12.2, 14.6, 0.2, 0.85, -0.04, 'UEB', {fondo: 0xa8646c, tinta: 0x4f78ad});

  // ---------- Fences ----------
  baranda('der', 0.15, 16.35, H, 14.8, {alto: 2.5, color: 0x39332f, cada: 0.2});
  baranda('fondo', 0.15, 14.8, H, 16.35, {alto: 2.2, color: 0x39332f, cada: 0.4});
  baranda('frente', 0.1, 12.6, H + 0.1, 0.18, {alto: 0.8, color: 0x30353d, cada: 1.1});
  for (let i = 0; i < 7; i++) {
    const z = 0.2 + i * 2.65;
    caja(14.72, 14.84, H, H + 2.6, z, z + 0.12, 'metal', 0x2e2a28);
  }

  // ---------- Low terracotta building ----------
  const F = 6.0, B = 15.2, T = 5.7;
  caja(0.3, 10.2, H, T, F, B, 'liso', TERRA);
  caja(0.2, 10.3, T, T + 0.14, F - 0.1, B + 0.1, 'concreto', 0x8a5141);
  techo(0.35, 10.15, F, B, T + 0.16, 'concreto', 0x85807a);
  pano('frente', 0.3, 10.2, H, H + 0.3, F - 0.02, 'concreto', 0x74483b);
  for (let i = 0; i < 6; i++) {
    const x = 0.3 + i * 1.94;
    caja(x, x + 0.2, H, T, F - 0.06, F, 'liso', 0x94533f);
  }
  rejilla(0.5, 10.0, H + 1.05, H + 2.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: 0x46545c, marco: DARK, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  rejilla(F + 0.4, B - 0.4, H + 1.1, H + 2.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.3, {vidrio: 0x46545c, marco: DARK, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  rejilla(0.6, 9.9, H + 1.1, H + 2.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x46545c, marco: DARK, nx: 2});
  }, {margenX: 0.5, margenY: 0});

  // Dark water tank on the roof
  caja(1.0, 2.2, T + 0.1, T + 0.25, 8.0, 9.2, 'concreto', 0x77736c);
  caja(1.1, 2.1, T + 0.25, T + 0.9, 8.1, 9.1, 'liso', 0x292c30);
  caja(1.05, 2.15, T + 0.9, 6.7, 8.05, 9.15, 'liso', 0x3a3e43);

  // ---------- Pale gatehouse with overhanging roof ----------
  caja(10.2, 12.5, H, 5.65, 5.2, 8.4, 'liso', 0xb4b5b0);
  caja(10.0, 12.75, 5.65, 5.8, 4.8, 8.6, 'metal', 0xc3c8ca);
  inclinado(10.0, 12.75, 5.82, 4.8, 6.05, 8.6, 'metal', 0xaeb5b8);
  cuad([10.0, 5.8, 8.6], [12.75, 5.8, 8.6], [12.75, 6.05, 8.6], [10.0, 6.05, 8.6], 'metal', 0xaeb5b8);
  cuad([10.0, 5.8, 4.8], [10.0, 5.8, 8.6], [10.0, 6.05, 8.6], [10.0, 5.82, 4.8], 'metal', 0xaeb5b8);
  cuad([12.75, 5.8, 4.8], [12.75, 5.8, 8.6], [12.75, 6.05, 8.6], [12.75, 5.82, 4.8], 'metal', 0xaeb5b8);
  caja(10.4, 11.25, H, 5.2, 5.15, 5.2, 'metal', 0x353a40);
  ventana('frente', 11.4, 12.35, 4.0, 5.2, 5.2, {vidrio: 0x46545c, marco: DARK});
  ventana('der', 5.6, 7.6, 4.0, 5.2, 12.5, {vidrio: 0x46545c, marco: DARK, nx: 2});

  // Dark blue metal gate in front of the gatehouse
  caja(8.4, 8.52, H, 4.5, 3.6, 3.72, 'metal', 0x2b3344);
  caja(10.4, 10.52, H, 4.5, 3.6, 3.72, 'metal', 0x2b3344);
  baranda('frente', 8.5, 10.42, H, 3.66, {alto: 1.35, color: 0x2b3344, cada: 0.18});
}

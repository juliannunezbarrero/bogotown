export const medidas = { ancho: 25.6, fondo: 14.1, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5664c, BR2 = 0x8c523d, SOF = 0xd6d2c9, NEG = 0x1d1e20, MAD = 0xa8622f;
  const MW = 0x6b3d22, MB = 0x4b3b30, VG = 0x74898a, VO = 0x3d4a50, TEJA = 0x6d4a3d, PISO = 0x8d7f74;
  const S = 4.8, T = 10.6, P = 11.1, R = 25.35, G = 24.6;
  const L = 'ladrillo';

  // window with a wide pane and a narrow, transomed casement on the right
  function vent(x0, x1, y0, y1, p, marco, vidrio){
    const m = x0 + (x1 - x0) * 0.74;
    ventana('frente', x0, m, y0, y1, p, {vidrio, marco});
    ventana('frente', m, x1, y0, y0 + (y1 - y0) * 0.68, p, {vidrio, marco});
    ventana('frente', m, x1, y0 + (y1 - y0) * 0.68, y1, p, {vidrio, marco});
    caja(x0 - 0.05, x1 + 0.05, y0 - 0.08, y0, p - 0.08, p + 0.02, L, BR2);
  }

  // ---------- LOW ANNEX (left) ----------
  caja(0.1, 4.7, 0, 6.0, 1.0, 13.6, L, BR);
  caja(0.1, 4.7, 5.85, 6.06, 0.96, 1.2, L, BR2);
  vent(2.75, 4.68, 3.4, 4.7, 1.0, MW, VG);
  caja(1.85, 2.05, 5.2, 5.32, 0.86, 1.02, 'metal', 0xd9d9d6);
  ventana('fondo', 1.2, 3.4, 3.2, 4.6, 13.6, {vidrio: VG, marco: MB, nx: 2});

  // ---------- GROUND FLOOR, LEFT WING ----------
  caja(4.7, 13, 0, 2.7, 1.0, 13.6, L, BR);
  caja(4.7, 8.8, 2.7, S, 1.0, 13.6, L, BR);
  caja(8.8, 13, 2.7, S, 2.6, 13.6, L, BR2);
  caja(9.9, 10.7, 2.7, S, 1.0, 2.6, L, BR);
  vent(6.3, 8.1, 3.4, 4.65, 1.0, MW, VG);
  // planter niche
  caja(8.85, 9.35, 2.7, 2.9, 1.05, 1.45, 'concreto', 0xa9a59b);
  caja(9.4, 9.88, 2.7, 2.9, 1.05, 1.45, 'concreto', 0xa9a59b);
  caja(8.92, 9.28, 2.9, 3.3, 1.1, 1.4, 'liso', 0x4c6336);
  caja(9.46, 9.8, 2.9, 3.15, 1.1, 1.4, 'liso', 0x566d3c);
  ventana('frente', 9.0, 9.7, 3.9, 4.5, 2.6, {vidrio: VO, marco: MW});
  // entrance door
  ventana('frente', 10.8, 11.8, 2.72, 4.6, 2.6, {vidrio: VO, marco: MW, nx: 3, ny: 5, grosor: 0.06});
  // building name
  aviso('frente', 9.98, 10.62, 4.12, 4.36, 0.98, 'La Colina', {fondo: BR, tinta: 0x1a1512});
  aviso('frente', 9.98, 10.62, 3.86, 4.06, 0.98, 'Cra 7 118-77', {fondo: BR, tinta: 0x1a1512});

  // garage: three leaves of vertical timber slats
  function garaje(x0, x1, y1, n, p){
    caja(x0, x1, 0, y1, p - 0.05, p + 0.02, 'metal', NEG);
    const w = (x1 - x0) / n;
    for (let k = 0; k < n; k++){
      const a = x0 + k * w + 0.12, b = x0 + (k + 1) * w - 0.12;
      const c = (b - a) / 10;
      for (let i = 0; i < 10; i++)
        caja(a + i * c + 0.02, a + (i + 1) * c - 0.02, 0.1, y1 - 0.16, p - 0.09, p - 0.04, 'liso', MAD);
    }
  }
  garaje(4.9, 10.65, 2.1, 3, 1.0);

  // ---------- GROUND FLOOR, CENTRE AND STAIRS ----------
  caja(13, 17.6, 0, S, 2.0, 9.95, L, BR);
  ventana('frente', 14.5, 16.7, 3.2, 4.5, 2.0, {vidrio: VG, marco: MW, nx: 3});
  caja(10.7, 13, 0, 2.7, 0.2, 1.0, L, BR);
  const N = 14, dx = 0.31, dy = 2.7 / N;
  for (let i = 0; i < N - 1; i++){
    const x = 13 + i * dx, y = 2.7 - (i + 1) * dy;
    caja(x, x + dx, 0, y, 0.2, 2.0, L, BR2);
    techo(x, x + dx, 0.22, 2.0, y + 0.01, 'concreto', 0x6f6660);
  }
  const xf = 13 + (N - 1) * dx;
  cuad([13, 0, 0.19], [xf, 0, 0.19], [xf, 0.35, 0.19], [13, 2.85, 0.19], L, BR);
  for (let i = 0; i <= 26; i++){
    const x = 13.02 + i * (xf - 13.06) / 26;
    const y = 2.85 - 2.5 * (x - 13) / (xf - 13);
    caja(x, x + 0.03, y - 0.15, y + 0.95, 0.2, 0.23, 'metal', NEG);
  }
  for (const h of [0.08, 0.85])
    cuad([13, 2.85 + h, 0.19], [xf, 0.35 + h, 0.19], [xf, 0.42 + h, 0.19], [13, 2.92 + h, 0.19], 'metal', NEG);
  baranda('frente', 10.7, 13, 2.7, 0.24, {alto: 1.0, color: NEG, cada: 0.17});

  // ---------- GROUND FLOOR, RIGHT WING ----------
  caja(17.6, G, 0, S, 1.0, 13.7, L, BR);
  garaje(17.75, 19.3, 1.9, 1, 1.0);
  ventana('frente', 19.7, 20.4, 3.8, 4.5, 1.0, {vidrio: VO, marco: MW});
  ventana('frente', 23.6, 24.3, 2.9, 4.5, 1.0, {vidrio: VG, marco: MB, ny: 2});
  // barred openings to the side street
  ventana('der', 1.4, 3.2, 1.9, 4.5, G, {vidrio: VO, marco: MB, nx: 5, ny: 3, grosor: 0.05});
  ventana('der', 5.5, 8.4, 2.5, 4.4, G, {vidrio: VO, marco: MB, nx: 6, ny: 3, grosor: 0.05});
  ventana('der', 10.6, 12.6, 2.5, 4.4, G, {vidrio: VO, marco: MB, nx: 4, ny: 3, grosor: 0.05});

  // ---------- UPPER VOLUMES ----------
  caja(4.7, 13, S, T, 0.1, 13.6, L, BR);
  caja(13, 17.6, S, T, 2.0, 9.95, L, BR);
  caja(17.6, 24.1, S, T, 0.1, 13.7, L, BR);
  caja(24.1, R, S, 7.85, 0.1, 13.7, L, BR);
  caja(24.1, R, 7.85, T, 0.1, 3.6, L, BR);
  caja(24.1, R, 7.85, T, 6.6, 13.7, L, BR);
  caja(24.1, R, 10.25, T, 3.6, 6.6, L, BR);
  cuad([24.1, 10.25, 3.6], [R, 10.25, 3.6], [R, 10.25, 6.6], [24.1, 10.25, 6.6], 'liso', SOF);

  // white soffits and their exposed edge
  caja(4.7, 13, 4.7, 4.82, 0.05, 1.0, 'liso', SOF);
  cuad([4.7, 4.7, 0.05], [13, 4.7, 0.05], [13, 4.7, 2.6], [4.7, 4.7, 2.6], 'liso', SOF);
  caja(17.6, R + 0.04, 4.7, 4.82, 0.05, 1.0, 'liso', SOF);
  cuad([17.6, 4.7, 0.05], [R, 4.7, 0.05], [R, 4.7, 1.0], [17.6, 4.7, 1.0], 'liso', SOF);
  caja(G, R + 0.04, 4.7, 4.82, 1.0, 13.7, 'liso', SOF);
  cuad([G, 4.7, 1.0], [R, 4.7, 1.0], [R, 4.7, 13.7], [G, 4.7, 13.7], 'liso', SOF);

  // ---------- MAIN FACADE WINDOWS, FLOORS 2 AND 3 ----------
  for (const y of [6.05, 8.7]){
    vent(6.2, 8.6, y, y + 1.3, 0.1, MB, y < 7 ? 0x9aa9a9 : VG);
    vent(22.4, 24.4, y, y + 1.3, 0.1, MB, VG);
    // recessed bay with narrow windows wrapping onto both wings
    ventana('frente', 13.08, 14.1, y, y + 1.35, 2.0, {vidrio: VO, marco: MB});
    ventana('frente', 14.1, 16.7, y, y + 1.35, 2.0, {vidrio: 0x9aa9a9, marco: MB});
    ventana('frente', 16.7, 17.52, y, y + 1.35, 2.0, {vidrio: VO, marco: MB});
    ventana('izq', 0.55, 1.9, y + 0.7, y + 1.35, 17.6, {vidrio: VO, marco: MB, nx: 2});
    ventana('der', 0.55, 1.9, y + 0.7, y + 1.35, 13, {vidrio: VO, marco: MB, nx: 2});
  }

  // ---------- RIGHT FACADE (side street) ----------
  for (const y of [6.0, 8.65]){
    ventana('der', 2.3, 3.0, y + 0.1, y + 1.35, R, {vidrio: VO, marco: MB, ny: 2});
    ventana('der', 6.7, 9.6, y, y + 1.4, R, {vidrio: VG, marco: MB, nx: 3});
    ventana('der', 10.8, 12.8, y, y + 1.3, R, {vidrio: VG, marco: MB, nx: 2});
  }
  // floor 2: glazed-in balcony over a dark balustrade
  ventana('der', 3.6, 6.6, 5.9, 7.45, R, {vidrio: VG, marco: MB, nx: 3});
  pano('der', 3.6, 6.6, 5.2, 5.85, R + 0.02, 'metal', 0x2c2523);
  baranda('der', 3.6, 6.6, 5.15, R + 0.04, {alto: 0.75, color: 0x3a2a24, cada: 0.15});
  // floor 3: open loggia
  ventana('der', 3.75, 6.45, 7.9, 10.0, 24.1, {vidrio: VO, marco: MB, nx: 4});
  baranda('der', 3.6, 6.6, 7.85, R - 0.06, {alto: 0.85, color: 0x3a2a24, cada: 0.13});

  // ---------- LEFT FACADE (above the annex) ----------
  ventana('izq', 2.6, 3.2, 9.0, 9.8, 4.7, {vidrio: VO, marco: MB});
  ventana('izq', 1.9, 2.5, 6.5, 7.3, 4.7, {vidrio: VO, marco: MW, nx: 2});
  ventana('izq', 4.6, 7.2, 7.9, 10.1, 4.7, {vidrio: VG, marco: MB, nx: 3, ny: 2});
  ventana('izq', 7.4, 9.4, 7.9, 9.3, 4.7, {vidrio: VG, marco: MB, nx: 2});
  ventana('izq', 4.6, 7.2, 6.2, 7.3, 4.7, {vidrio: VG, marco: MB, nx: 3});
  ventana('izq', 10.8, 12.4, 8.5, 9.8, 4.7, {vidrio: VO, marco: MB, nx: 2});
  ventana('izq', 10.8, 12.4, 6.2, 7.3, 4.7, {vidrio: VO, marco: MB, nx: 2});

  // ---------- BACK ----------
  for (const y of [3.0, 6.05, 8.7]){
    ventana('fondo', 5.8, 8.0, y, y + 1.3, 13.6, {vidrio: VG, marco: MB, nx: 3});
    ventana('fondo', 9.6, 11.8, y, y + 1.3, 13.6, {vidrio: VG, marco: MB, nx: 3});
    ventana('fondo', 14.2, 16.4, y, y + 1.3, 9.95, {vidrio: VO, marco: MB, nx: 2});
    ventana('fondo', 18.8, 20.8, y, y + 1.3, 13.7, {vidrio: VG, marco: MB, nx: 2});
    ventana('fondo', 22.0, 24.0, y, y + 1.3, 13.7, {vidrio: VG, marco: MB, nx: 2});
  }

  // ---------- PARAPETS AND TERRACE RAILINGS ----------
  techo(4.9, 12.8, 0.3, 13.4, T + 0.02, 'concreto', PISO);
  techo(13, 17.6, 2.0, 9.9, T + 0.02, 'concreto', PISO);
  techo(17.8, 25.1, 0.3, 13.5, T + 0.02, 'concreto', PISO);
  caja(4.7, 13, T, P, 0.1, 0.35, L, BR);
  caja(4.7, 4.95, T, P, 0.35, 7.5, L, BR);
  caja(12.75, 13, T, P, 0.35, 3.0, L, BR);
  caja(17.6, R, T, P, 0.1, 0.35, L, BR);
  caja(17.6, 17.85, T, P, 0.35, 3.0, L, BR);
  caja(R - 0.25, R, T, P, 0.35, 13.7, L, BR);
  caja(17.6, R - 0.25, T, P, 13.45, 13.7, L, BR);
  caja(17.6, 17.85, T, P, 9.95, 13.45, L, BR);
  const RL = {alto: 0.85, color: 0x3b3431, cada: 0.17};
  baranda('frente', 4.75, 12.95, P, 0.22, RL);
  baranda('izq', 0.22, 7.5, P, 4.82, RL);
  baranda('der', 0.22, 3.0, P, 12.88, RL);
  baranda('frente', 13, 17.6, T, 2.08, {alto: 0.95, color: 0x3b3431, cada: 0.17});
  baranda('frente', 17.65, R - 0.05, P, 0.22, RL);
  baranda('izq', 0.22, 3.0, P, 17.72, RL);
  baranda('der', 0.22, 3.0, P, R - 0.12, RL);

  // ---------- ATTIC: stepped asymmetrical gable ----------
  const zf = 3.0;
  cuad([8, T, zf], [13, T, zf], [13, 13.5, zf], [8, T, zf], L, BR);
  cuad([13, T, zf], [21.5, T, zf], [21.5, 11.2, zf], [13, 13.1, zf], L, BR);
  cuad([8, T, zf], [13, 13.5, zf], [13, 13.5, 13.5], [8, T, 13.5], L, TEJA);
  cuad([13, 13.1, zf], [21.5, 11.2, zf], [21.5, 11.2, 9.9], [13, 13.1, 9.9], L, TEJA);
  cuad([13, T, zf], [13, T, 13.5], [13, 13.5, 13.5], [13, 13.5, zf], L, BR);
  cuad([21.5, T, zf], [21.5, T, 9.9], [21.5, 11.2, 9.9], [21.5, 11.2, zf], L, BR);
  cuad([13, T, 9.9], [21.5, T, 9.9], [21.5, 11.2, 9.9], [13, 13.1, 9.9], L, BR);
  cuad([8, T, 13.5], [13, T, 13.5], [13, 13.5, 13.5], [8, T, 13.5], L, BR);
  // dark coping along the gable
  cuad([8, T, zf - 0.02], [13, 13.4, zf - 0.02], [13, 13.52, zf - 0.02], [8, T + 0.12, zf - 0.02], L, BR2);
  cuad([13, 13.0, zf - 0.02], [21.5, 11.1, zf - 0.02], [21.5, 11.22, zf - 0.02], [13, 13.12, zf - 0.02], L, BR2);
  ventana('frente', 13.8, 16.0, 11.1, 12.15, zf, {vidrio: VG, marco: MB, nx: 4});
  ventana('frente', 16.4, 17.3, 11.1, 11.9, zf, {vidrio: VO, marco: MB});

  // rear left attic block with low hipped roof
  caja(4.7, 8.9, T, 12.6, 7.5, 13.5, L, BR);
  caja(4.55, 9.05, 12.6, 12.75, 7.35, 13.6, 'liso', 0x54433b);
  const e = 12.75, c = 13.35;
  cuad([4.55, e, 7.35], [9.05, e, 7.35], [6.8, c, 9.4], [6.8, c, 9.4], L, TEJA);
  cuad([4.55, e, 13.6], [9.05, e, 13.6], [6.8, c, 11.6], [6.8, c, 11.6], L, TEJA);
  cuad([4.55, e, 7.35], [4.55, e, 13.6], [6.8, c, 11.6], [6.8, c, 9.4], L, TEJA);
  cuad([9.05, e, 7.35], [9.05, e, 13.6], [6.8, c, 11.6], [6.8, c, 9.4], L, TEJA);
  ventana('izq', 8.0, 10.0, 11.1, 12.3, 4.7, {vidrio: VG, marco: MB, nx: 2});
  ventana('izq', 11.0, 12.4, 11.1, 12.3, 4.7, {vidrio: VO, marco: MB, nx: 2});
  ventana('frente', 5.6, 7.6, 10.7, 12.3, 7.5, {vidrio: VG, marco: MB, nx: 2});
  ventana('fondo', 5.8, 8.0, 11.1, 12.3, 13.5, {vidrio: VG, marco: MB, nx: 3});

  // ---------- TERRACE CONSERVATORY / PERGOLA ON THE RIGHT ----------
  caja(22.6, 25.15, T, 12.1, 3.2, 10.2, 'vidrio', 0x9fb0b2);
  ventana('der', 3.2, 10.2, P, 12.1, 25.15, {vidrio: 0x9fb0b2, marco: MB, nx: 6});
  ventana('frente', 22.6, 25.15, P, 12.1, 3.2, {vidrio: 0x9fb0b2, marco: MB, nx: 3});
  cuad([21.5, 12.45, 3.1], [25.2, 12.12, 3.1], [25.2, 12.12, 10.2], [21.5, 12.45, 10.2], 'vidrio', 0xa9b8b9);
  for (let i = 0; i <= 8; i++){
    const z = 3.15 + i * 0.86;
    caja(22.5, 25.5, 12.1, 12.26, z, z + 0.1, 'liso', 0x4a332a);
  }
  caja(25.05, 25.2, 12.0, 12.14, 3.1, 10.25, 'liso', 0x4a332a);

  // brick fin with raking top
  caja(22.4, R, T, 12.4, 10.25, 10.55, L, BR);
  for (const z of [10.25, 10.55])
    cuad([22.4, 12.4, z], [R, 12.4, z], [R, 13.35, z], [22.4, 12.4, z], L, BR);
  cuad([22.4, 12.4, 10.25], [R, 13.35, 10.25], [R, 13.35, 10.55], [22.4, 12.4, 10.55], L, BR2);
  cuad([R, 12.4, 10.25], [R, 12.4, 10.55], [R, 13.35, 10.55], [R, 13.35, 10.25], L, BR);

  // steel and glass room at the far corner
  caja(22.7, 25.15, T, 12.75, 10.55, 13.4, 'vidrio', 0xa9b8b9);
  ventana('der', 10.55, 13.4, P, 12.75, 25.15, {vidrio: 0xa9b8b9, marco: MB, nx: 3, ny: 2});
  ventana('fondo', 22.7, 25.15, P, 12.75, 13.4, {vidrio: 0xa9b8b9, marco: MB, nx: 3, ny: 2});
  ventana('izq', 10.55, 13.4, T + 0.05, 12.75, 22.7, {vidrio: 0xa9b8b9, marco: MB, nx: 3});
  caja(22.6, 25.3, 12.75, 12.88, 10.55, 13.55, 'metal', 0x4a3c35);

  // chimneys
  caja(20.4, 21.1, 11.0, 12.9, 8.3, 9.0, L, BR);
  caja(20.33, 21.17, 12.9, 13.0, 8.23, 9.07, 'concreto', 0x8a7a70);
  caja(9.3, 10.0, T, 13.1, 12.2, 12.9, L, BR);
  caja(9.23, 10.07, 13.1, 13.2, 12.13, 12.97, 'concreto', 0x8a7a70);
}

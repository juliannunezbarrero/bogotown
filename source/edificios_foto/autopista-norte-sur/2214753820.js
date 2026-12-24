export const medidas = { ancho: 23.8, fondo: 25.4, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa56e50, BR2 = 0x98634a, TRIM = 0x6e4636, TERRA = 0x9c4f35, MARCO = 0x2a2523;
  const TONOS = [0x5c686e, 0x8a9394, 0x6d787c, 0x4b565c, 0x7d8789];
  const PB = 3.0, H = 2.65, N = 6, ROOF = PB + H * N, TOP = 19.5;
  const L = 0.2, R = 19.6, ZB = 21.8, C = 9.9;
  const ZF = 0.6; // body front plane; the front slab projects from here to z=0
  const tono = (i, j) => TONOS[(i * 3 + j * 2) % TONOS.length];
  const fy = (i) => PB + H * i;

  // ---------- MAIN MASSING ----------
  caja(0.7, 19.1, PB, ROOF, ZF, ZB, 'ladrillo', BR);
  techo(0.7, 19.1, ZF, ZB, ROOF + 0.02, 'concreto', 0x8b8782);
  // ground floor, set back under the front and left overhangs
  caja(1.7, R, 0, PB, 2.0, ZB, 'liso', TERRA);
  // rear wing, following the lot
  caja(14.9, 23.6, 0, ROOF, ZB, 25.3, 'ladrillo', BR2);
  caja(14.9, 23.6, ROOF, TOP, 25.05, 25.3, 'ladrillo', BR2);
  caja(23.35, 23.6, ROOF, TOP, ZB, 25.05, 'ladrillo', BR2);
  caja(14.9, 15.15, ROOF, TOP, ZB, 25.05, 'ladrillo', BR2);
  caja(R, 23.35, ROOF, TOP, ZB, ZB + 0.25, 'ladrillo', BR2);
  techo(15.15, 23.35, ZB + 0.25, 25.05, ROOF + 0.02, 'concreto', 0x8b8782);
  // back parapet
  caja(0.7, 19.1, ROOF, TOP, ZB - 0.3, ZB, 'ladrillo', BR);
  // soffits of the overhangs
  cuad([L, 2.98, ZF], [R, 2.98, ZF], [R, 2.98, 2.0], [L, 2.98, 2.0], 'liso', 0xd8d2c6);
  cuad([0.55, 2.98, 0], [19.25, 2.98, 0], [19.25, 2.98, ZF], [0.55, 2.98, ZF], 'liso', 0xd8d2c6);
  cuad([L, 2.98, 2.0], [1.7, 2.98, 2.0], [1.7, 2.98, ZB], [L, 2.98, ZB], 'liso', 0xd8d2c6);

  // ---------- FRONT SLAB (projects 0.6 m from the body) ----------
  // solid brick panels on both sides of the central bay
  caja(C - 8.1, C - 3.2, PB, TOP, 0, ZF, 'ladrillo', BR);
  caja(C + 3.2, C + 8.1, PB, TOP, 0, ZF, 'ladrillo', BR);
  // recessed back of the central bay
  caja(C - 3.2, C + 3.2, PB, ROOF, 0.35, ZF, 'ladrillo', BR2);

  for (let i = 0; i <= N; i++) {
    // central spandrels
    const b0 = i === 0 ? PB : fy(i - 1) + 2.45;
    const b1 = i === N ? TOP : fy(i) + 0.65;
    caja(C - 3.2, C + 3.2, b0, b1, 0, i === N ? ZF : 0.36, 'ladrillo', BR);
    // projecting corner spandrels
    const c0 = i === 0 ? PB : fy(i - 1) + 2.35;
    const c1 = i === N ? TOP : fy(i) + 0.95;
    caja(C + 8.1, C + 9.35, c0, c1, 0, ZF, 'ladrillo', BR);
    caja(C - 9.35, C - 8.1, c0, c1, 0, ZF, 'ladrillo', BR);
    // undersides of the spandrels above the corner windows
    if (i > 0) {
      cuad([C + 8.1, c0 - 0.01, 0], [C + 9.35, c0 - 0.01, 0], [C + 9.35, c0 - 0.01, ZF], [C + 8.1, c0 - 0.01, ZF], 'ladrillo', TRIM);
      cuad([C - 9.35, c0 - 0.01, 0], [C - 8.1, c0 - 0.01, 0], [C - 8.1, c0 - 0.01, ZF], [C - 9.35, c0 - 0.01, ZF], 'ladrillo', TRIM);
      cuad([C - 3.2, b0 - 0.01, 0], [C + 3.2, b0 - 0.01, 0], [C + 3.2, b0 - 0.01, 0.36], [C - 3.2, b0 - 0.01, 0.36], 'ladrillo', TRIM);
    }
  }
  // brick hood over the top-floor central windows
  caja(C - 3.3, C + 3.3, fy(5) + 2.45, fy(5) + 2.75, -0.2, 0.02, 'ladrillo', BR2);
  cuad([C - 3.3, fy(5) + 2.44, -0.2], [C + 3.3, fy(5) + 2.44, -0.2], [C + 3.3, fy(5) + 2.44, 0], [C - 3.3, fy(5) + 2.44, 0], 'ladrillo', TRIM);

  for (let i = 0; i < N; i++) {
    const y = fy(i);
    // terracotta panel between the wide windows
    caja(C - 0.6, C + 0.6, y + 0.65, y + 2.45, 0.2, 0.36, 'liso', TERRA);
    for (let s = -1; s <= 1; s += 2) {
      const k = s > 0 ? 1 : 0;
      const span = (d0, d1) => s > 0 ? [C + d0, C + d1] : [C - d1, C - d0];
      // wide window: low fixed strip and two tall panes
      const w = span(0.62, 3.18);
      ventana('frente', w[0], w[1], y + 0.66, y + 1.22, 0.33, {vidrio: 0x4f5b60, marco: MARCO, nx: 2, ny: 1});
      ventana('frente', w[0], w[1], y + 1.22, y + 2.44, 0.33, {vidrio: tono(i, k), marco: MARCO, nx: 2, ny: 1});
      // single window
      const v = span(4.1, 5.4);
      ventana('frente', v[0], v[1], y + 0.95, y + 2.35, 0, {vidrio: tono(i, k + 2), marco: MARCO, nx: 2, ny: 1});
      // wrap-around corner window
      const q = span(8.1, 9.1);
      caja(q[0], q[1], y + 0.95, y + 2.35, 0.09, ZF, 'liso', 0x3a3431);
      ventana('frente', q[0], q[1], y + 0.95, y + 2.35, 0.09, {vidrio: tono(i, k + 1), marco: MARCO});
      ventana(s > 0 ? 'der' : 'izq', 0.09, ZF, y + 0.95, y + 2.35, C + s * 9.1, {vidrio: tono(i, k + 1), marco: MARCO, grosor: 0.05});
    }
  }

  // ---------- SIDE FACADES ----------
  for (let s = 0; s < 2; s++) {
    const cara = s ? 'der' : 'izq';
    const wall = s ? R : L;
    const at = (d) => s ? R - d : L + d; // d = depth into the wall
    const bx = (d0, d1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(at(d0), at(d1)), Math.max(at(d0), at(d1)), y0, y1, z0, z1, m, c);
    bx(0, 0.5, PB, TOP, ZF, 6.4, 'ladrillo', BR);
    bx(0, 0.5, PB, TOP, 7.3, 10.8, 'ladrillo', BR);
    bx(0, 0.5, PB, TOP, 16.4, ZB, 'ladrillo', BR);
    bx(0.22, 0.5, PB, TOP, 10.8, 16.4, 'ladrillo', BR2);
    for (let i = 0; i <= N; i++) {
      const a = i === 0 ? PB : fy(i - 1) + 2.45;
      bx(0, 0.5, a, i === N ? TOP : fy(i) + 0.6, 6.4, 7.3, 'ladrillo', BR);
      bx(0, 0.23, a, i === N ? TOP : fy(i) + 0.75, 10.8, 16.4, 'ladrillo', BR);
      if (i > 0) {
        cuad([at(0), a - 0.01, 6.4], [at(0.5), a - 0.01, 6.4], [at(0.5), a - 0.01, 7.3], [at(0), a - 0.01, 7.3], 'ladrillo', TRIM);
        cuad([at(0), a - 0.01, 10.8], [at(0.23), a - 0.01, 10.8], [at(0.23), a - 0.01, 16.4], [at(0), a - 0.01, 16.4], 'ladrillo', TRIM);
      }
    }
    for (let i = 0; i < N; i++) {
      const y = fy(i);
      // small bathroom window
      ventana(cara, 3.6, 4.2, y + 1.45, y + 2.05, wall, {vidrio: 0x3b4448, marco: MARCO, grosor: 0.05});
      // glass inside the deep slot
      ventana(cara, 6.45, 7.25, y + 0.95, y + 2.4, at(0.5), {vidrio: 0x3b4448, marco: MARCO});
      // single window
      ventana(cara, 8.4, 9.75, y + 0.95, y + 2.35, wall, {vidrio: tono(i, 1 + s), marco: MARCO, nx: 2, ny: 1});
      // group of three
      ventana(cara, 10.85, 12.15, y + 0.77, y + 2.43, at(0.22), {vidrio: tono(i, 2), marco: MARCO, nx: 2, ny: 1});
      ventana(cara, 12.6, 14.35, y + 0.77, y + 2.43, at(0.22), {vidrio: tono(i, 3 + s), marco: MARCO, nx: 2, ny: 1});
      ventana(cara, 14.8, 16.35, y + 0.77, y + 2.43, at(0.22), {vidrio: tono(i, 4), marco: MARCO, nx: 2, ny: 1});
      // far window, only on the two top floors
      if (i > 3 && s === 0) ventana(cara, 19.7, 20.9, y + 0.95, y + 2.35, wall, {vidrio: tono(i, 0), marco: MARCO});
    }
    // downpipes
    bx(-0.06, 0.02, PB, TOP, 7.42, 7.52, 'metal', 0x84503a);
    bx(-0.06, 0.02, PB, TOP, 0.62, 0.72, 'metal', 0x84503a);
    // coping
    bx(-0.05, 0.55, TOP, TOP + 0.08, ZF, ZB, 'ladrillo', TRIM);
  }
  // front and rear copings
  caja(0.5, 19.3, TOP, TOP + 0.08, -0.05, ZF, 'ladrillo', TRIM);
  caja(0.75, 19.05, TOP, TOP + 0.08, ZB - 0.35, ZB + 0.04, 'ladrillo', TRIM);
  // white drip edge at the bottom of the brick volume
  caja(0.53, 19.27, 2.93, 3.03, -0.03, 0.05, 'liso', 0xe4dfd4);
  caja(L - 0.03, L + 0.05, 2.93, 3.03, ZF, ZB, 'liso', 0xe4dfd4);

  // ---------- BACK ----------
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    ventana('fondo', 1.6, 3.0, y + 0.95, y + 2.35, ZB, {vidrio: tono(i, 0), marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 4.6, 6.8, y + 0.75, y + 2.4, ZB, {vidrio: tono(i, 1), marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 8.2, 10.4, y + 0.75, y + 2.4, ZB, {vidrio: tono(i, 2), marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 12.0, 13.3, y + 0.95, y + 2.35, ZB, {vidrio: tono(i, 3), marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 16.2, 18.0, y + 0.95, y + 2.35, 25.3, {vidrio: tono(i, 1), marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 20.4, 22.2, y + 0.95, y + 2.35, 25.3, {vidrio: tono(i, 2), marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 21.0, 22.2, y + 0.95, y + 2.35, ZB, {vidrio: tono(i, 4), marco: MARCO, nx: 2, ny: 1});
  }
  pano('fondo', 6.5, 7.6, 0, 2.2, ZB + 0.02, 'metal', 0x3a3a3a);

  // ---------- GROUND FLOOR: FRONT SHOPS ----------
  const zs = 2.0;
  // corner pillars supporting the overhang
  caja(0.6, 1.1, 0, PB, 0.75, 1.25, 'liso', TERRA);
  caja(18.95, R, 0, PB, 0.7, zs, 'liso', TERRA);
  // piers between shops
  const piers = [1.7, 4.5, 7.4, 10.4, 13.4, 16.2, 18.75];
  for (let k = 0; k < piers.length; k++) {
    caja(piers[k], piers[k] + 0.3, 0, PB, zs - 0.18, zs + 0.02, 'liso', TERRA);
  }
  // shop 1: glass front with yellow signs
  ventana('frente', 2.05, 4.45, 0.3, 2.3, zs, {vidrio: 0x39423f, marco: 0x2c2c2a, nx: 3, ny: 2});
  pano('frente', 2.05, 4.45, 2.38, 2.88, zs - 0.05, 'liso', 0xe0c22c);
  pano('frente', 2.15, 2.75, 0.7, 2.1, zs - 0.09, 'liso', 0xe8c71f);
  // shop 2: white panel and door
  ventana('frente', 4.85, 6.0, 0.05, 2.75, zs, {vidrio: 0x2f3638, marco: 0x3a3a3a, nx: 1, ny: 2});
  pano('frente', 6.05, 7.35, 0, 2.75, zs - 0.03, 'liso', 0xcfcac0);
  // shop 3: glazing with white posters
  ventana('frente', 7.75, 10.35, 0.1, 2.35, zs, {vidrio: 0x353d40, marco: 0x2c2c2a, nx: 3, ny: 1});
  pano('frente', 7.75, 10.35, 2.42, 2.88, zs - 0.05, 'liso', 0xb9bcbc);
  pano('frente', 8.0, 8.6, 0.6, 2.0, zs - 0.09, 'liso', 0xe6e4dd);
  // shop 4: appliances, wide dark front
  ventana('frente', 10.75, 13.35, 0.1, 2.35, zs, {vidrio: 0x2b3133, marco: 0x2c2c2a, nx: 2, ny: 1});
  pano('frente', 10.75, 13.35, 2.42, 2.88, zs - 0.05, 'liso', 0x4b3a3c);
  // shop 5
  ventana('frente', 13.75, 16.15, 0.1, 2.75, zs, {vidrio: 0x30383a, marco: 0x5a4030, nx: 3, ny: 1});
  // shop 6: dark shutter under the white sign with a key logo
  pano('frente', 16.5, 18.75, 0, 2.15, zs - 0.03, 'metal', 0x2d2a2a);
  for (let k = 0; k < 8; k++) {
    const x = 16.6 + k * 0.29;
    caja(x, x + 0.04, 0, 2.15, zs - 0.08, zs - 0.02, 'metal', 0x141414);
  }
  caja(16.5, 18.75, 2.2, 2.9, zs - 0.2, zs + 0.01, 'liso', 0xe6e2d8);
  const kz = zs - 0.22;
  pano('frente', 16.68, 17.02, 2.42, 2.72, kz, 'liso', 0x222222);
  pano('frente', 16.78, 16.92, 2.51, 2.63, kz - 0.01, 'liso', 0xe6e2d8);
  pano('frente', 17.02, 17.6, 2.53, 2.61, kz, 'liso', 0x222222);
  pano('frente', 17.42, 17.5, 2.43, 2.53, kz, 'liso', 0x222222);

  // ---------- GROUND FLOOR: LEFT SIDE ----------
  const xl = 1.7;
  const pl = [2.0, 6.8, 10.4, 14.0, 17.6, 21.4];
  for (let k = 0; k < pl.length; k++) {
    caja(xl - 0.18, xl + 0.02, 0, PB, pl[k], pl[k] + 0.35, 'liso', TERRA);
  }
  // outer supports of the left overhang
  caja(0.35, 0.75, 0, PB, 10.4, 10.8, 'liso', TERRA);
  caja(0.35, 0.75, 0, PB, 21.2, 21.6, 'liso', TERRA);
  // corner shop behind a white security grille with yellow banners
  ventana('izq', 2.4, 6.75, 0.2, 2.75, xl, {vidrio: 0x3b4345, marco: 0xd5d2c8, nx: 4, ny: 1});
  for (let k = 0; k < 15; k++) {
    const z = 2.55 + k * 0.29;
    caja(xl - 0.13, xl - 0.09, 0.1, 2.75, z, z + 0.03, 'metal', 0xdcd9d0);
  }
  for (let k = 0; k < 4; k++) {
    caja(xl - 0.14, xl + 0.01, 0.2 + k * 0.8, 0.24 + k * 0.8, 2.4, 6.75, 'metal', 0xdcd9d0);
  }
  pano('izq', 2.6, 6.5, 1.35, 1.65, xl - 0.17, 'liso', 0xe0c22c);
  // white shutters and glazing
  pano('izq', 7.2, 10.35, 0, 2.75, xl - 0.03, 'liso', 0xcac8c1);
  ventana('izq', 7.5, 8.6, 1.1, 2.1, xl - 0.03, {vidrio: 0x48545a, marco: 0x777777});
  for (let k = 0; k < 5; k++) {
    caja(xl - 0.06, xl, 0.45 + k * 0.5, 0.48 + k * 0.5, 8.8, 10.3, 'metal', 0x96958f);
  }
  ventana('izq', 10.8, 13.95, 0.1, 2.75, xl, {vidrio: 0x3d484d, marco: 0xb8b8b4, nx: 4, ny: 2});
  // building entrance
  ventana('izq', 14.6, 17.3, 0.05, 2.6, xl, {vidrio: 0x2c3437, marco: 0x1f1c1b, nx: 3, ny: 1});
  pano('izq', 18.0, 21.35, 0, 2.75, xl - 0.03, 'metal', 0x8d8b86);
  // building name on the brick
  aviso('izq', 7.7, 9.7, 3.25, 3.6, L - 0.02, 'EDIFICIO', {fondo: BR, tinta: 0x2b1d18});

  // ---------- GROUND FLOOR: RIGHT SIDE (envía) ----------
  caja(R, R + 0.25, 2.65, 3.55, 2.3, 8.3, 'liso', 0xb8232a);
  aviso('der', 2.35, 8.25, 2.7, 3.5, R + 0.27, 'envía', {fondo: 0xc3262d, tinta: 0xffffff});
  ventana('der', 2.9, 5.2, 0.05, 2.55, R, {vidrio: 0x23282a, marco: 0x171515, nx: 2, ny: 1});
  for (let k = 0; k < 9; k++) {
    const z = 3.0 + k * 0.26;
    caja(R, R + 0.1, 0.05, 2.55, z, z + 0.04, 'metal', 0x151313);
  }
  caja(R, R + 0.11, 1.2, 1.26, 2.9, 5.2, 'metal', 0x151313);
  caja(R, R + 0.11, 2.0, 2.06, 2.9, 5.2, 'metal', 0x151313);
  ventana('der', 5.6, 8.0, 0.7, 2.5, R, {vidrio: 0x3c464a, marco: 0x5a5a5a, nx: 2, ny: 1});
  ventana('der', 10.9, 13.0, 1.0, 2.4, R, {vidrio: 0x4b565c, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 14.4, 16.4, 1.0, 2.4, R, {vidrio: 0x4b565c, marco: MARCO, nx: 2, ny: 1});

  // ---------- ROOF ----------
  caja(8.0, 12.0, ROOF, 20.9, 9.5, 13.5, 'ladrillo', BR2);
  techo(7.9, 12.1, 9.4, 13.6, 20.92, 'concreto', 0x8b8782);
  pano('frente', 9.4, 10.3, ROOF, 20.7, 9.48, 'metal', 0x4a4a4a);
  // TV antennas on masts
  const antena = (x, z) => {
    caja(x, x + 0.05, ROOF, 21.15, z, z + 0.05, 'metal', 0x55504c);
    caja(x - 0.6, x + 0.5, 20.95, 20.99, z, z + 0.04, 'metal', 0x55504c);
    caja(x - 0.4, x + 0.4, 20.5, 20.54, z, z + 0.04, 'metal', 0x55504c);
    for (let k = 0; k < 5; k++) {
      const a = x - 0.55 + k * 0.24;
      caja(a, a + 0.03, 20.96, 20.99, z - 0.25, z + 0.3, 'metal', 0x55504c);
    }
  };
  antena(1.4, 1.6);
  antena(18.3, 9.0);
  antena(1.5, 18.5);
}

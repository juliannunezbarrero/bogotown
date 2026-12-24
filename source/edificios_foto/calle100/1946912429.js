export const medidas = { ancho: 44, fondo: 34.3, alto: 36.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0x9c8c72, BEIGE2 = 0x93836a, OSC = 0x2a2623, LAD = 0xa9623f, LADC = 0xb07a4e;
  const CREMA = 0xcdb98f, ROJO = 0xc8202c, TECHO = 0x55534f;
  const VID = [0x3c4348, 0x4a5054, 0x33393e, 0x5a5d5c, 0x42484c];

  // ---------- CURVED TOWER ----------
  const cx = 21.8, cz = 14.6, R = 14.4, N = 48, ST = 2 * Math.PI / N;
  const LADO = 2 * R * Math.sin(ST / 2);
  const BASE = 2.4, FL = 3.05, NF = 9, H = 31.35, YT = 30.9;
  // point on facet i, u = 0..1 along it, o = outward offset
  const P = (i, u, y, o) => {
    const a = i * ST, b = a + ST, m = a + ST / 2;
    const xa = cx + R * Math.sin(a), xb = cx + R * Math.sin(b);
    const za = cz - R * Math.cos(a), zb = cz - R * Math.cos(b);
    return [xa + (xb - xa) * u + Math.sin(m) * o, y, za + (zb - za) * u - Math.cos(m) * o];
  };
  const placa = (i, u0, u1, y0, y1, o, mat, col) =>
    cuad(P(i, u0, y0, o), P(i, u1, y0, o), P(i, u1, y1, o), P(i, u0, y1, o), mat, col);
  const costilla = (i, u, w, d, y0, y1) => {
    const h = w / 2 / LADO;
    placa(i, u - h, u + h, y0, y1, d, 'metal', OSC);
    for (const s of [u - h, u + h])
      cuad(P(i, s, y0, 0), P(i, s, y0, d), P(i, s, y1, d), P(i, s, y1, 0), 'metal', OSC);
  };

  // solid core of the cylinder
  caja(11.9, 31.7, 0, YT - 0.05, 4.7, 24.5, 'concreto', 0x6b655c);

  for (let i = -24; i < 24; i++) {
    const m = (i + 0.5) * ST;
    const mx = cx + R * Math.sin(m), mz = cz - R * Math.cos(m);
    const frente = i >= -14 && i <= 13;
    const oculto = mz > 23 && mx < 16;
    placa(i, 0, 1, 0, BASE, 0, 'ladrillo', LAD);
    placa(i, 0, 1, BASE, H, 0, 'liso', i % 2 ? BEIGE : BEIGE2);
    if (oculto) continue;
    const par = ((i % 3) + 3) % 3 === 0;
    for (let f = 0; f < NF; f++) {
      const y0 = BASE + f * FL + 1.5, y1 = BASE + (f + 1) * FL;
      if (frente) {
        for (let k = 0; k < 2; k++) {
          const q = ((i + 24) * 7 + k * 3 + f * 11) % 5;
          const col = f < 2 ? (q % 2 ? 0x24292c : 0x2d3336) : (par && k === 0 ? 0x2b3034 : VID[q]);
          placa(i, k * 0.5, k * 0.5 + 0.5, y0, y1, 0.03, 'vidrio', col);
        }
        placa(i, 0, 1, y0 - 0.04, y0 + 0.04, 0.06, 'metal', OSC);
        placa(i, 0, 1, y1 - 0.04, y1 + 0.04, 0.06, 'metal', OSC);
      } else {
        placa(i, 0, 1, y0, y1, 0.03, 'vidrio', VID[(i + 24 + f * 2) % 5]);
      }
    }
    placa(i, 0, 1, BASE - 0.08, BASE + 0.08, 0.07, 'metal', OSC);
    placa(i, 0, 1, H - 0.12, H, 0.06, 'metal', OSC);
    // thin mullions
    if (frente) {
      costilla(i, 0.5, 0.06, 0.1, BASE, H);
      if (!par) costilla(i, 0.02, 0.06, 0.1, BASE, H);
    } else if (!par) {
      placa(i, 0, 0.04, BASE, H, 0.07, 'metal', OSC);
    }
    // paired heavy ribs rising above the parapet
    if (par) {
      costilla(i, 0.05, 0.13, 0.22, BASE, H + 0.7);
      costilla(i, 0.32, 0.13, 0.22, BASE, H + 0.7);
    }
    // small cream-framed windows in the brick base
    if (frente && i % 2 === 0) {
      cuad(P(i, 0.1, 0.5, 0.05), P(i, 0.9, 0.5, 0.05), P(i, 0.9, 1.8, 0.05), P(i, 0.1, 1.8, 0.05), 'liso', CREMA);
      cuad(P(i, 0.1, 1.8, 0.05), P(i, 0.9, 1.8, 0.05), P(i, 0.74, 2.08, 0.05), P(i, 0.26, 2.08, 0.05), 'liso', CREMA);
      placa(i, 0.22, 0.78, 0.6, 1.72, 0.08, 'vidrio', 0x22272a);
      placa(i, 0.485, 0.515, 0.6, 1.72, 0.1, 'liso', CREMA);
    }
  }
  // round roof
  for (let i = -24; i < 24; i += 2)
    cuad([cx, YT, cz], P(i, 0, YT, 0), P(i + 1, 0, YT, 0), P(i + 1, 1, YT, 0), 'concreto', TECHO);
  // triangular dark skylights around the edge
  for (let k = 0; k < 16; k++) {
    const a = (k + 0.55) * Math.PI / 8;
    const x0 = cx + 13.8 * Math.sin(a), z0 = cz - 13.8 * Math.cos(a);
    if (z0 > 21 && x0 < 18) continue;
    const S = (r, t, y) => [cx + r * Math.sin(a) + t * Math.cos(a), y, cz - r * Math.cos(a) + t * Math.sin(a)];
    const w = 1.45, yt = H + 0.95;
    cuad(S(13.8, -w, YT), S(13.8, 0, YT), S(13.8, w, YT), S(13.8, 0, yt), 'vidrio', 0x23282c);
    cuad(S(9.5, -w, YT), S(9.5, 0, YT), S(9.5, w, YT), S(9.5, 0, yt), 'metal', OSC);
    cuad(S(13.8, -w, YT), S(9.5, -w, YT), S(9.5, 0, yt), S(13.8, 0, yt), 'vidrio', 0x2b3135);
    cuad(S(13.8, w, YT), S(9.5, w, YT), S(9.5, 0, yt), S(13.8, 0, yt), 'vidrio', 0x2b3135);
  }
  caja(18.5, 25, YT - 0.1, YT + 1.6, 12, 17, 'concreto', 0x77716a);

  // ---------- TALL BRICK CORE, BACK LEFT ----------
  const HC = 35;
  caja(5.3, 17, 0, HC, 22, 34.2, 'ladrillo', LADC);
  caja(5.25, 17.05, HC - 0.15, HC + 0.1, 21.95, 34.25, 'metal', OSC);
  for (let k = 0; k < 3; k++) {
    const z0 = 22.1 + k * 4, z1 = z0 + 4, y0 = HC + 0.1, y1 = HC + 1.3;
    inclinado(5.4, 16.9, y0, z0, y1, z1 - 1.2, 'metal', 0x2c3135);
    inclinado(5.4, 16.9, y1, z1 - 1.2, y0, z1, 'metal', 0x2c3135);
    for (const x of [5.4, 16.9])
      cuad([x, y0, z0], [x, y0, z0 + 2], [x, y0, z1], [x, y1, z1 - 1.2], 'metal', OSC);
  }
  for (let f = 0; f < 10; f++) {
    const y = 3.9 + f * FL;
    ventana('frente', 6.1, 7.4, y, y + 1.4, 22, { vidrio: 0x3a4146, marco: OSC, nx: 2 });
    ventana('izq', 24, 25.6, y, y + 1.4, 5.3, { vidrio: 0x3a4146, marco: OSC, nx: 2 });
    ventana('izq', 29, 30.6, y, y + 1.4, 5.3, { vidrio: 0x3a4146, marco: OSC, nx: 2 });
    if (f > 0) {
      ventana('fondo', 7, 9.4, y, y + 1.4, 34.2, { vidrio: 0x3a4146, marco: OSC, nx: 2 });
      ventana('fondo', 12, 14.4, y, y + 1.4, 34.2, { vidrio: 0x3a4146, marco: OSC, nx: 2 });
    }
  }

  // ---------- BACK VOLUMES ----------
  caja(0.05, 43.95, 0, 5.5, 27.7, 34.25, 'ladrillo', LAD);
  techo(0.05, 43.95, 27.7, 34.25, 5.52, 'concreto', TECHO);
  caja(17, 34, 5.5, 22.2, 26, 34.2, 'ladrillo', LADC);
  techo(17, 34, 26, 34.2, 22.22, 'concreto', TECHO);
  baranda('fondo', 17.1, 33.9, 22.2, 34.1, { alto: 0.9, color: OSC, cada: 0.6 });
  rejilla(17.4, 33.6, 6.6, 21.9, 5, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 34.2, { vidrio: 0x3f464a, marco: OSC, nx: 3 });
  }, { margenX: 0.45, margenY: 0.75 });
  rejilla(1, 43, 1.2, 4.4, 9, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 34.25, { vidrio: 0x30363a, marco: OSC, nx: 3 });
  }, { margenX: 0.7, margenY: 0.3 });
  ventana('izq', 29, 33, 1.6, 3.8, 0.05, { vidrio: 0x30363a, marco: OSC, nx: 4 });
  ventana('frente', 1, 4.4, 1.4, 3.8, 27.7, { vidrio: 0x30363a, marco: OSC, nx: 3 });

  // ---------- CAFE, FRONT LEFT ----------
  caja(5.25, 8.7, 0, 3.4, 10.3, 22, 'liso', 0xa8845c);
  caja(5.2, 8.75, 3.4, 3.6, 10.2, 22, 'liso', 0x6d5138);
  aviso('frente', 5.4, 7.6, 2.5, 3.3, 10.28, 'CAFÉ GRANDE', { fondo: 0xe0cfa8, tinta: 0x4a3120 });
  cuad([5.15, 0, 5.7], [8.2, 0, 10.3], [8.2, 2.2, 10.3], [5.15, 2.2, 5.7], 'ladrillo', LAD);
  cuad([5.15, 0, 5.7], [5.15, 0, 10.3], [5.15, 2.2, 10.3], [5.15, 2.2, 5.7], 'ladrillo', LAD);
  cuad([5.15, 2.2, 5.7], [8.2, 2.2, 10.3], [6.7, 2.4, 10.3], [5.15, 2.4, 10.3], 'liso', 0xdedbd2);
  for (let k = 0; k < 3; k++)
    ventana('izq', 11.2 + k * 3.4, 13.8 + k * 3.4, 0.9, 2.7, 5.25, { vidrio: 0x32383a, marco: 0x5a4330, nx: 3 });

  // ---------- BRICK ENTRANCE PAVILION ----------
  const A = [32.6, 5.4], B = [38.2, 1.2], HL = 6.9, HR = 5.7, YR = 5.1;
  const ld = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const dx = (B[0] - A[0]) / ld, dz = (B[1] - A[1]) / ld;
  const Q = (t, y, o) => [A[0] + dx * t + dz * o, y, A[1] + dz * t - dx * o];
  const muro = (t0, t1, y0, y1, o, mat, col) =>
    cuad(Q(t0, y0, o), Q(t1, y0, o), Q(t1, y1, o), Q(t0, y1, o), mat, col);
  caja(35.1, 43.9, 0, YR, 8.5, 27.8, 'ladrillo', LAD);
  cuad(Q(0, 0, 0), Q(ld, 0, 0), Q(ld, HR, 0), Q(0, HL, 0), 'ladrillo', LAD);
  cuad(Q(0, HL - 0.02, 0.03), Q(ld, HR - 0.02, 0.03), Q(ld, HR - 0.02, -0.3), Q(0, HL - 0.02, -0.3), 'ladrillo', 0x8f5236);
  cuad(Q(0, 0, -0.3), Q(ld, 0, -0.3), Q(ld, HR - 0.02, -0.3), Q(0, HL - 0.02, -0.3), 'ladrillo', LAD);
  caja(38.2, 40.5, 0, HR, 1.2, 1.5, 'ladrillo', LAD);
  cuad([40.5, 0, 1.2], [42, 0, 5.8], [42, HR, 5.8], [40.5, HR, 1.2], 'ladrillo', LAD);
  cuad([42, 0, 5.8], [43.85, 0, 7.4], [43.85, HR, 7.4], [42, HR, 5.8], 'ladrillo', LAD);
  cuad([43.85, 0, 7.4], [43.85, 0, 8.5], [43.85, HR, 8.5], [43.85, HR, 7.4], 'ladrillo', LAD);
  cuad([32.6, YR, 5.4], [38.2, YR, 1.2], [40.5, YR, 1.2], [42, YR, 5.8], 'concreto', TECHO);
  cuad([32.6, YR, 5.4], [42, YR, 5.8], [43.85, YR, 7.4], [35.1, YR, 8.5], 'concreto', TECHO);
  // small light insets scattered over the brick
  [[1, 4.9], [1.7, 3.3], [2.6, 5.1], [3.3, 2.1], [3.5, 4.1], [0.8, 1.9]].forEach(([t, y]) =>
    muro(t, t + 0.14, y, y + 0.24, 0.03, 'liso', 0xc9b7a2));
  // glazed door
  muro(4.2, 6.7, 0, 3.9, 0.04, 'metal', OSC);
  muro(4.3, 6.6, 0.05, 2.5, 0.07, 'vidrio', 0x353c40);
  muro(4.3, 6.6, 2.6, 3.85, 0.07, 'vidrio', 0x444b4f);
  for (const t of [4.86, 5.43, 6.0]) muro(t, t + 0.06, 0.05, 3.85, 0.1, 'metal', OSC);
  // canopy with rooftop lettering
  caja(35.7, 40.5, 3.95, 4.3, -0.6, 3.1, 'metal', 0x8a7a66);
  caja(35.65, 40.55, 4.3, 4.38, -0.65, 3.1, 'metal', 0x4a423a);
  caja(37.2, 40.3, 4.38, 4.98, -0.45, -0.35, 'metal', OSC);
  aviso('frente', 37.2, 40.3, 4.38, 4.98, -0.47, 'COSMOS 100', { fondo: 0x2a2623, tinta: 0xe0333c });
  // horseshoe logo
  for (let k = 0; k < 10; k++) {
    const a0 = -0.7 + k * (Math.PI + 1.4) / 10, a1 = a0 + (Math.PI + 1.4) / 10;
    const L = (r, a) => [39.4 + r * Math.cos(a), 3.0 + r * Math.sin(a), 1.16];
    cuad(L(0.36, a0), L(0.54, a0), L(0.54, a1), L(0.36, a1), 'liso', ROJO);
  }
  pano('frente', 39.2, 39.6, 2.98, 3.1, 1.16, 'liso', ROJO);
  aviso('frente', 38.4, 40.4, 1.75, 2.1, 1.17, 'Hotel + Centro de', { fondo: 0xa9623f, tinta: 0x2a1a16 });
  aviso('frente', 38.4, 40.4, 1.4, 1.75, 1.17, 'Convenciones', { fondo: 0xa9623f, tinta: 0x2a1a16 });
  // billboard against the wall
  caja(32.9, 34.3, 0, 5.4, 4.0, 4.6, 'metal', 0x26211f);
  aviso('frente', 33, 34.2, 4.3, 5.1, 3.98, 'COSMOS 100', { fondo: 0x26211f, tinta: 0xffffff });
  pano('frente', 33, 34.2, 1.9, 4.2, 3.97, 'liso', 0xb9c9c4);

  // ---------- SECOND TOWER: DARK FACETED GLASS ----------
  const HG = 26.9;
  const facetas = [[37.7, 21, 38, 14.2, 6], [38, 14.2, 40.6, 11.5, 3]];
  for (const [xa, za, xb, zb, n] of facetas) {
    const l = Math.hypot(xb - xa, zb - za), ux = (xb - xa) / l, uz = (zb - za) / l;
    const G = (t, y, o) => [xa + ux * t + uz * o, y, za + uz * t - ux * o];
    const g = (t0, t1, y0, y1, o, mat, col) =>
      cuad(G(t0, y0, o), G(t1, y0, o), G(t1, y1, o), G(t0, y1, o), mat, col);
    g(0, l, YR, HG, 0, 'metal', OSC);
    for (let f = 0; f < 7; f++) {
      const y = YR + 0.3 + f * FL;
      g(0, l, y, y + 1.1, 0.03, 'vidrio', 0x2c3236);
      g(0, l, y + 1.2, y + 2.93, 0.03, 'vidrio', f % 2 ? 0x474e53 : 0x51585d);
    }
    for (let k = 0; k <= n; k++) {
      const t = Math.min(l - 0.07, k * l / n);
      g(t, t + 0.07, YR, HG, 0.07, 'metal', OSC);
    }
    // roof railing
    g(0, l, HG + 0.9, HG + 0.96, 0, 'metal', OSC);
    for (let k = 0; k <= n; k++) {
      const t = Math.min(l - 0.05, k * l / n);
      g(t, t + 0.05, HG, HG + 0.95, 0, 'metal', OSC);
    }
  }
  cuad([37.7, HG, 21], [38, HG, 14.2], [40.6, HG, 11.5], [40.6, HG, 21], 'concreto', TECHO);

  // brick core and dark glazed lantern
  caja(37.5, 41.5, 0, 30.4, 21, 31, 'ladrillo', LAD);
  techo(37.5, 41.5, 21, 31, 30.42, 'concreto', TECHO);
  ventana('frente', 37.8, 38.6, 27.8, 29.4, 21, { vidrio: 0x2a2f32, marco: OSC, ny: 3 });
  for (let f = 1; f < 9; f++)
    ventana('izq', 25, 26.6, 2.9 + f * FL, 4.3 + f * FL, 37.5, { vidrio: 0x3a4146, marco: OSC, nx: 2 });
  for (let f = 2; f < 9; f++)
    ventana('fondo', 38.4, 40.6, 2.9 + f * FL, 4.3 + f * FL, 31, { vidrio: 0x3a4146, marco: OSC, nx: 2 });
  caja(38.8, 41.2, HG - 0.1, 31, 17.8, 21, 'metal', 0x2e3338);
  ventana('frente', 38.9, 41.1, 27.2, 30.8, 17.8, { vidrio: 0x3a4248, marco: OSC, nx: 2, ny: 2 });
  ventana('izq', 17.9, 20.9, 27.2, 30.8, 38.8, { vidrio: 0x3a4248, marco: OSC, nx: 2, ny: 2 });

  // ---------- SECOND TOWER: BRONZE PANELLED BLOCK ----------
  const HB = 27.9;
  caja(40.6, 43.8, 0, HB, 8.6, 30, 'liso', BEIGE);
  for (let f = 1; f < 8; f++) {
    const y0 = BASE + f * FL + 1.5, y1 = y0 + 1.5;
    ventana('frente', 40.75, 43.65, y0, y1, 8.6, { vidrio: VID[f % 5], marco: OSC, nx: 4 });
    ventana('izq', 8.8, 11.4, y0, y1, 40.6, { vidrio: VID[(f + 2) % 5], marco: OSC, nx: 3 });
    for (let k = 0; k < 4; k++)
      ventana('der', 8.9 + k * 5.25, 13.9 + k * 5.25, y0, y1, 43.8, { vidrio: VID[(f + k) % 5], marco: OSC, nx: 5 });
    ventana('fondo', 41.8, 43.5, y0, y1, 30, { vidrio: VID[f % 5], marco: OSC, nx: 2 });
  }
  for (let k = 0; k <= 4; k++) {
    const x = 40.65 + k * 0.75;
    caja(x, x + 0.08, YR, HB, 8.46, 8.6, 'metal', OSC);
  }
  for (let k = 0; k <= 20; k++) {
    const z = 8.65 + k * 1.05;
    caja(43.8, 43.9, 0, HB, z, z + 0.08, 'metal', OSC);
  }
  for (let k = 0; k < 3; k++) caja(40.5, 40.6, YR, HB, 8.7 + k * 0.95, 8.78 + k * 0.95, 'metal', OSC);
  techo(40.6, 43.8, 8.6, 30, HB + 0.02, 'concreto', TECHO);
  // planted terrace edge
  caja(40.6, 43.8, HB, HB + 0.5, 8.65, 9.2, 'liso', 0x46602f);
  caja(43.3, 43.8, HB, HB + 0.45, 9.2, 16, 'liso', 0x3f582c);
  // set-back penthouse
  caja(41, 43.2, HB, 30.9, 10.2, 20, 'liso', BEIGE2);
  caja(40.85, 43.35, 30.9, 31.2, 10.05, 20.1, 'metal', OSC);
  ventana('frente', 41.15, 43.05, HB + 0.9, 30.6, 10.2, { vidrio: 0x3c4348, marco: OSC, nx: 3 });
  ventana('der', 10.5, 15, HB + 0.9, 30.6, 43.2, { vidrio: 0x3c4348, marco: OSC, nx: 5 });
  ventana('der', 15.3, 19.7, HB + 0.9, 30.6, 43.2, { vidrio: 0x3c4348, marco: OSC, nx: 5 });
  ventana('izq', 10.5, 16.5, HB + 0.9, 30.6, 41, { vidrio: 0x3c4348, marco: OSC, nx: 6 });
}

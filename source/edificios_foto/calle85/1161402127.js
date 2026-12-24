export const medidas = { ancho: 11.1, fondo: 11.8, alto: 15 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x26292e, NEGRO2 = 0x32363c, LADR = 0xa08461, CONC = 0xa29d92, CLARO = 0xbdb8ac;
  const VID = 0x4a5866, VOSC = 0x2a3036, ROJO = 0x7a2f38, VERDE = 0x56702f, VERDE2 = 0x6d8540;
  const X0 = 1.4, X1 = 8.05, X2 = 10.18, ZB = 11.5;
  const Y1 = 3.6, Y2 = 10.8, YT = 15;

  // Helpers relative to the tower's front (z=0) and left (x=X0) planes
  const bloque = (cara, a0, a1, y0, y1, sal, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, -sal, 0.02, mat, col);
    else caja(X0 - sal, X0 + 0.02, y0, y1, a0, a1, mat, col);
  };
  const punto = (cara, a, y, o) => cara === 'frente' ? [a, y, -o] : [X0 - o, y, a];
  const plano = (cara, o) => cara === 'frente' ? -o : X0 - o;

  // ---------- MASSING ----------
  caja(X0, X2, 0, Y1, 0, ZB, 'liso', NEGRO);
  caja(X0, X1, Y1, Y2, 0, ZB, 'ladrillo', LADR);
  caja(X1, X2, Y1, 12.0, 0.15, ZB, 'concreto', CONC);
  caja(X0, X1, Y2, 14.8, 0, ZB, 'liso', NEGRO);

  // ---------- BRICK BODY: FRONT ----------
  const vf = [[2.83, 4.3], [5.1, 6.55]];
  for (const [a, b] of vf) {
    pano('frente', a - 0.04, b + 0.04, 6.15, 6.75, -0.02, 'concreto', CLARO);
    ventana('frente', a, b, 6.98, 9.55, 0, {vidrio: VID, marco: NEGRO});
    ventana('frente', a, b, 6.7, 7.0, 0, {vidrio: VOSC, marco: NEGRO});
    ventana('frente', a, b, 4.42, 6.2, 0, {vidrio: 0x8a4a44, marco: NEGRO});
    ventana('frente', a, b, 4.15, 4.45, 0, {vidrio: VOSC, marco: NEGRO});
  }
  // ---------- BRICK BODY: LEFT SIDE ----------
  const vi = [[1.6, 3.15], [4.05, 5.6], [6.75, 8.25], [9.0, 10.4]];
  vi.forEach(([a, b], i) => {
    pano('izq', a - 0.04, b + 0.04, 6.15, 6.75, X0 - 0.02, 'concreto', CLARO);
    ventana('izq', a, b, 6.98, 9.55, X0, {vidrio: i === 3 ? VOSC : 0x4b2a30, marco: NEGRO});
    ventana('izq', a, b, 6.7, 7.0, X0, {vidrio: VOSC, marco: NEGRO});
    ventana('izq', a, b, 4.15, 6.2, X0, {vidrio: i === 3 ? 0x7c8a8c : VOSC, marco: NEGRO, nx: i > 1 ? 2 : 1});
  });
  // Metal flashing at the base of the brick
  bloque('frente', X0, X1, Y1, 3.8, 0.05, 'metal', 0x55585c);
  bloque('izq', 0, ZB, Y1, 3.8, 0.05, 'metal', 0x55585c);

  // ---------- CONCRETE STRIP (right) ----------
  const vc = [[9.55, 11.7], [6.5, 9.1], [3.95, 6.05]];
  for (const [a, b] of vc) {
    ventana('frente', 8.98, 9.92, a + 0.3, b, 0.15, {vidrio: 0x3b4854, marco: NEGRO});
    ventana('frente', 8.98, 9.92, a, a + 0.33, 0.15, {vidrio: VOSC, marco: NEGRO});
  }
  // Board joints and slab lines
  for (let y = 4.0; y < 11.9; y += 0.42) pano('frente', X1, 8.86, y, y + 0.025, 0.14, 'liso', 0x77736a);
  for (const y of [6.27, 9.32]) pano('frente', 8.86, X2, y, y + 0.03, 0.14, 'liso', 0x7d796f);
  pano('frente', 8.85, 8.88, Y1, 12.0, 0.138, 'liso', 0x7d796f);

  // Glazed attic box above the concrete strip
  caja(X1, 10.1, 12.0, 14.2, 0.35, 4.2, 'liso', NEGRO);
  ventana('frente', 8.12, 9.05, 12.1, 13.3, 0.35, {vidrio: 0x7f8d98, marco: NEGRO});
  ventana('frente', 9.05, 10.05, 12.1, 13.3, 0.35, {vidrio: 0x7f8d98, marco: NEGRO});
  ventana('frente', 8.12, 9.05, 13.3, 14.05, 0.35, {vidrio: 0x8b99a4, marco: NEGRO});
  ventana('frente', 9.05, 10.05, 13.3, 14.05, 0.35, {vidrio: 0x8b99a4, marco: NEGRO});
  for (let i = 0; i < 3; i++) {
    ventana('der', 0.5 + i * 1.2, 1.65 + i * 1.2, 12.15, 14.05, 10.1, {vidrio: 0x7f8d98, marco: NEGRO, ny: 2});
  }
  caja(X1, 10.16, 14.15, 14.28, 0.28, 4.25, 'metal', NEGRO2);

  // ---------- BLACK CROWN WITH ARCHES ----------
  const YB = 10.95, YA = 13.75, YM = 12.95;
  const arco = (cara, a0, a1, vidrio) => {
    const c = (a0 + a1) / 2, r = (a1 - a0) / 2, yc = YA - r, N = 10, g = 0.09;
    pano(cara, a0, a1, YB, YA, plano(cara, 0.02), 'vidrio', vidrio);
    for (let k = 0; k < N; k++) {
      const t0 = Math.PI * (1 - k / N), t1 = Math.PI * (1 - (k + 1) / N);
      const p = (t, rr, o) => punto(cara, c + rr * Math.cos(t), yc + rr * Math.sin(t), o);
      // spandrel up to the head of the bay
      cuad(p(t0, r, 0.05), p(t1, r, 0.05),
        punto(cara, c + r * Math.cos(t1), YA + 0.03, 0.05),
        punto(cara, c + r * Math.cos(t0), YA + 0.03, 0.05), 'liso', NEGRO);
      // arch rim
      cuad(p(t0, r - g, 0.1), p(t1, r - g, 0.1), p(t1, r, 0.1), p(t0, r, 0.1), 'metal', NEGRO2);
      cuad(p(t0, r - g, 0.1), p(t1, r - g, 0.1), p(t1, r - g, 0.02), p(t0, r - g, 0.02), 'metal', NEGRO);
    }
    bloque(cara, a0, a0 + g, YB, yc, 0.1, 'metal', NEGRO2);
    bloque(cara, a1 - g, a1, YB, yc, 0.1, 'metal', NEGRO2);
    bloque(cara, c - 0.02, c + 0.02, YB, 11.4, 0.05, 'metal', NEGRO);
    bloque(cara, a0, a1, 11.38, 11.43, 0.06, 'metal', NEGRO);
    bloque(cara, a0, a1, 11.16, 11.19, 0.05, 'metal', NEGRO);
  };
  const angosta = (cara, a0, a1, vidrio) => {
    pano(cara, a0, a1, YB, YA, plano(cara, 0.02), 'vidrio', vidrio);
    bloque(cara, a0, a1, YM, YM + 0.08, 0.08, 'metal', NEGRO2);
  };
  const costilla = (cara, a0, a1) => bloque(cara, a0, a1, Y2, 14.85, 0.12, 'metal', NEGRO2);

  // Front: pane - arch - narrow pane - arch - pane
  angosta('frente', 1.6, 2.5, 0x6d7b86);
  arco('frente', 2.65, 4.25, 0x80565c);
  angosta('frente', 4.4, 4.82, 0x5a6670);
  arco('frente', 4.97, 6.57, 0x80565c);
  angosta('frente', 6.72, 7.72, 0x6d7b86);
  for (const [a, b] of [[1.4, 1.6], [2.5, 2.65], [4.25, 4.4], [4.82, 4.97], [6.57, 6.72], [7.72, 8.05]])
    costilla('frente', a, b);

  // Left side: five arches with narrow panes between
  let z = 0.22;
  costilla('izq', 0, 0.22);
  for (let i = 0; i < 5; i++) {
    arco('izq', z, z + 1.45, ROJO);
    z += 1.45;
    costilla('izq', z, i === 4 ? ZB : z + 0.22);
    z += 0.22;
    if (i < 4) {
      angosta('izq', z, z + 0.5, 0x5b2c34);
      z += 0.5;
      costilla('izq', z, z + 0.22);
      z += 0.22;
    }
  }
  // Horizontal members of the crown
  for (const [y0, y1, s] of [[Y2, YB, 0.14], [YA, 13.88, 0.12]]) {
    bloque('frente', X0, X1, y0, y1, s, 'metal', NEGRO2);
    bloque('izq', 0, ZB, y0, y1, s, 'metal', NEGRO2);
  }
  // Parapet ring and roof deck
  caja(1.24, 8.12, 14.72, YT, -0.16, 0.14, 'metal', NEGRO2);
  caja(1.24, 8.12, 14.72, YT, ZB - 0.2, ZB + 0.05, 'metal', NEGRO2);
  caja(1.24, 1.54, 14.72, YT, 0.14, ZB - 0.2, 'metal', NEGRO2);
  caja(7.9, 8.12, 14.72, YT, 0.14, ZB - 0.2, 'metal', NEGRO2);
  techo(1.54, 7.9, 0.14, ZB - 0.2, 14.82, 'concreto', 0x6d6d6b);
  // Low roof on the right volume
  techo(X1, X2, 4.25, ZB, 12.02, 'concreto', 0x85827b);
  caja(X2 - 0.15, X2, 12.0, 12.35, 4.2, ZB, 'concreto', CONC);
  caja(X1, X2, 12.0, 12.35, ZB - 0.15, ZB, 'concreto', CONC);

  // ---------- BACK ----------
  for (const [a, b] of [[2.3, 3.7], [4.2, 5.6], [6.1, 7.5]]) {
    ventana('fondo', a, b, 6.8, 9.4, ZB, {vidrio: VOSC, marco: NEGRO, ny: 2});
    ventana('fondo', a, b, 4.2, 6.1, ZB, {vidrio: VOSC, marco: NEGRO});
    ventana('fondo', a, b, 11.1, 13.7, ZB, {vidrio: VID, marco: NEGRO2, ny: 2});
  }
  for (const [y0, y1] of [[4.3, 5.8], [6.9, 8.6], [9.8, 11.3]])
    ventana('fondo', 8.7, 9.6, y0, y1, ZB, {vidrio: VOSC, marco: NEGRO});
  caja(4.4, 5.5, 0, 2.4, ZB - 0.05, ZB + 0.05, 'metal', 0x4a4d50);
  // Slab lines on the blank right party wall
  for (const y of [3.7, 6.27, 9.32]) pano('der', 0.15, ZB, y, y + 0.06, X2 + 0.01, 'liso', 0x7d796f);

  // ---------- PROJECTING VERTICAL SIGN ----------
  for (const zz of [-0.95, -0.2]) caja(1.72, 1.78, 6.7, 9.75, zz, zz + 0.05, 'metal', 0x17181a);
  for (let i = 0; i <= 7; i++) {
    const y = 6.7 + i * 0.43;
    caja(1.72, 1.78, y, y + 0.04, -0.95, 0.02, 'metal', 0x17181a);
  }
  for (let i = 0; i < 7; i++) {
    const y = 6.935 + i * 0.43;
    caja(1.66, 1.84, y - 0.19, y + 0.19, -0.67, -0.47, 'liso', 0x101113);
    caja(1.67, 1.83, y - 0.1, y + 0.1, -0.76, -0.38, 'liso', 0x101113);
    caja(1.68, 1.82, y - 0.15, y + 0.15, -0.72, -0.42, 'liso', 0x101113);
    caja(1.73, 1.77, y - 0.02, y + 0.02, -0.95, -0.15, 'metal', 0x17181a);
  }

  // ---------- GROUND FLOOR: PLANTED TERRACE ----------
  caja(0.45, 4.0, 0, 3.3, -1.2, 0, 'liso', NEGRO);
  caja(5.75, 7.3, 0, 3.3, -1.2, 0, 'liso', NEGRO);
  caja(0.45, X0, 0, 3.3, 0, 8.3, 'liso', NEGRO);
  // Planters
  caja(0.33, 4.0, 0, 0.95, -1.42, -1.18, 'concreto', 0x99958b);
  caja(5.75, 7.05, 0, 0.95, -1.42, -1.18, 'concreto', 0x99958b);
  caja(0.33, 0.47, 0, 0.95, -1.18, 8.3, 'concreto', 0x99958b);
  caja(0.32, 4.0, 0.44, 0.47, -1.43, -1.2, 'concreto', 0x7d7a72);
  // Hedges, in tufts of varying height
  for (let i = 0; i < 9; i++) {
    if (i === 4) continue;
    const a = 0.45 + i * 0.39, h = 2.15 + ((i * 7) % 4) * 0.07;
    caja(a, a + 0.39, 0.93, h, -1.36 - (i % 2) * 0.04, -1.18, 'liso', i % 2 ? VERDE : VERDE2);
  }
  for (let i = 0; i < 3; i++)
    caja(5.8 + i * 0.4, 6.2 + i * 0.4, 0.93, 2.1 + (i % 2) * 0.12, -1.37 - (i % 2) * 0.03, -1.18, 'liso', i % 2 ? VERDE2 : VERDE);
  for (let i = 0; i < 16; i++) {
    const a = -1.1 + i * 0.58;
    caja(0.36 - (i % 2) * 0.02, 0.47, 0.93, 2.05 + ((i * 5) % 4) * 0.08, a, a + 0.54, 'liso', i % 2 ? VERDE : VERDE2);
  }
  // Terrace glazing
  ventana('frente', 0.5, 2.2, 0.95, 3.15, -1.2, {vidrio: 0x3a3436, marco: NEGRO2, nx: 2, ny: 2});
  ventana('frente', 2.25, 3.95, 0.95, 3.15, -1.2, {vidrio: 0x3a3436, marco: NEGRO2, nx: 2, ny: 2});
  ventana('frente', 5.8, 7.0, 0.95, 3.15, -1.2, {vidrio: 0x34383a, marco: NEGRO2, ny: 2});
  for (let i = 0; i < 5; i++)
    ventana('izq', -1.1 + i * 1.87, 0.7 + i * 1.87, 0.95, 3.15, 0.45, {vidrio: 0x3a3436, marco: NEGRO2, nx: 2, ny: 2});

  // Recessed entrance: steps, door, side lights
  caja(4.0, 5.75, 0, 0.16, -1.2, 0, 'concreto', 0x8d897f);
  caja(4.0, 5.75, 0.16, 0.32, -0.8, 0, 'concreto', 0x97938a);
  caja(4.0, 5.75, 0.32, 0.46, -0.4, 0, 'concreto', 0x97938a);
  ventana('frente', 4.12, 4.75, 0.46, 2.7, 0, {vidrio: 0x3b2b26, marco: 0x1b1c1e});
  ventana('frente', 4.75, 5.6, 0.46, 2.7, 0, {vidrio: 0x54352c, marco: 0x1b1c1e, nx: 2, ny: 3});
  // Entrance planter pot
  caja(5.2, 5.62, 0.14, 0.85, -1.18, -0.82, 'concreto', 0xc9c3b4);
  caja(5.27, 5.55, 0.85, 1.9, -1.12, -0.88, 'liso', VERDE);

  // Canopy wrapping the front and left side
  cuad([X0, 3.75, 0], [7.35, 3.75, 0], [7.35, 3.42, -1.45], [0.32, 3.42, -1.45], 'metal', 0x3a3d42);
  cuad([X0, 3.75, 0], [0.32, 3.42, -1.45], [0.32, 3.42, 8.35], [X0, 3.75, 8.35], 'metal', 0x3a3d42);
  cuad([X0, 3.75, 8.35], [0.32, 3.42, 8.35], [0.32, 3.2, 8.35], [X0, 3.2, 8.35], 'liso', NEGRO);
  caja(0.32, 7.35, 3.2, 3.42, -1.45, 0, 'metal', NEGRO);
  caja(0.32, X0, 3.2, 3.42, 0, 8.35, 'metal', NEGRO);
  // Small hanging lamp/sign above the entrance canopy
  caja(3.75, 4.2, 3.42, 3.85, -1.3, -1.22, 'metal', 0x17181a);
  // Yellow round notice
  caja(2.05, 2.27, 1.9, 2.12, -1.46, -1.38, 'liso', 0xe0c02c);

  // ---------- GROUND FLOOR: BLACK STUDIO SHOPFRONT ----------
  caja(7.3, 10.92, 0, 3.45, -0.7, 0, 'liso', NEGRO);
  caja(X2, 10.92, 0, 3.45, 0, 1.9, 'liso', NEGRO);
  inclinado(7.3, 10.92, 3.45, -0.8, 3.75, 0, 'metal', 0x3a3d42);
  caja(7.3, 10.92, 3.28, 3.46, -0.82, -0.68, 'metal', NEGRO2);
  cuad([10.92, 3.45, -0.8], [10.92, 3.45, 0], [10.92, 3.75, 0], [10.92, 3.45, -0.8], 'liso', NEGRO);
  caja(7.4, 10.5, 0, 0.22, -0.78, -0.68, 'liso', 0x6b2a3a);
  ventana('frente', 7.6, 9.0, 0.25, 2.65, -0.7, {vidrio: 0x3c4043, marco: NEGRO2});
  ventana('frente', 9.05, 10.4, 0.25, 2.65, -0.7, {vidrio: 0x3c4043, marco: NEGRO2});
  // Rounded decorative tube lines over the two panels
  for (const [a, b, lado] of [[7.75, 9.0, 1], [9.05, 10.25, -1]]) {
    const yT = 2.0, r = 0.4, e = 0.045, o = -0.765;
    const ext = lado > 0 ? a : b;
    const cx = ext + lado * r;
    caja(Math.min(ext, ext + lado * e), Math.max(ext, ext + lado * e), 0.22, yT - r, -0.77, -0.7, 'metal', 0x1a1b1d);
    caja(lado > 0 ? cx : a, lado > 0 ? b : cx, yT - e, yT, -0.77, -0.7, 'metal', 0x1a1b1d);
    for (let k = 0; k < 5; k++) {
      const t0 = Math.PI / 2 * k / 5, t1 = Math.PI / 2 * (k + 1) / 5;
      const q = (t, rr) => [cx - lado * rr * Math.cos(t), yT - r + rr * Math.sin(t), o];
      cuad(q(t0, r), q(t1, r), q(t1, r - e), q(t0, r - e), 'metal', 0x1a1b1d);
    }
  }
  // Sign, notice, downpipe
  caja(9.5, 10.32, 2.76, 3.12, -0.76, -0.69, 'metal', 0xd8d8d6);
  aviso('frente', 9.53, 10.29, 2.79, 3.09, -0.775, 'Studio', {fondo: 0x111214, tinta: 0xffffff});
  caja(10.55, 10.71, 2.2, 2.36, -0.74, -0.69, 'liso', 0xe0c02c);
  caja(7.36, 7.46, 0, 3.05, -0.82, -0.69, 'metal', NEGRO2);
  caja(7.36, 8.0, 3.0, 3.1, -0.82, -0.69, 'metal', NEGRO2);
  // Narrow lattice gate at the right end
  for (let i = 0; i < 12; i++) {
    const y = 0.15 + i * 0.25;
    caja(10.56, 10.9, y, y + 0.05, -0.75, -0.69, 'metal', 0x4a4d52);
  }
}

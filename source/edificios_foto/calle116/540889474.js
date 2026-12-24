export const medidas = { ancho: 17, fondo: 36, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694a, BRD = 0x8a4f38, BRF = 0xb0744f, ST = 0xcfc6b2, STD = 0xa79f8d;
  const PINK = 0xc58a72, GL = 0x8c999e, FR = 0x4a3a32, CREAM = 0xd8cdb4, IRON = 0x25282a;
  const GREEN = 0x2f5a48, STEEL = 0x66706e, ROOF = 0x8b857b;
  const base = k => 6.4 + 2.8 * k;
  const pt = (c, a, y, p) => (c === 'frente' || c === 'fondo') ? [a, y, p] : [p, y, a];

  // round plaque with a rim that reaches back to the wall
  function disco(c, a, y, r, p, wall, mat, col, rim){
    const n = 16, q = [];
    for (let i = 0; i <= n; i++){
      const t = i / n * Math.PI * 2;
      q.push([a + r * Math.cos(t), y + r * Math.sin(t)]);
    }
    for (let i = 0; i < n; i += 2)
      cuad(pt(c, a, y, p), pt(c, q[i][0], q[i][1], p), pt(c, q[i+1][0], q[i+1][1], p), pt(c, q[i+2][0], q[i+2][1], p), mat, col);
    for (let i = 0; i < n; i++)
      cuad(pt(c, q[i][0], q[i][1], p), pt(c, q[i+1][0], q[i+1][1], p), pt(c, q[i+1][0], q[i+1][1], wall), pt(c, q[i][0], q[i][1], wall), mat, rim);
  }
  const arcY = (u, y0, h) => y0 + 0.02 + h * Math.sqrt(Math.max(0, 1 - u * u));
  // area below an arch
  function arcoLleno(a0, a1, y0, h, p, mat, col){
    const n = 8, w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n;
      cuad([a0 + i * w, y0, p], [a0 + (i + 1) * w, y0, p], [a0 + (i + 1) * w, arcY(u1, y0, h), p], [a0 + i * w, arcY(u0, y0, h), p], mat, col);
    }
  }
  // wall above an arch
  function arcoEsquinas(a0, a1, y0, h, yt, p, mat, col){
    const n = 8, w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n;
      cuad([a0 + i * w, arcY(u0, y0, h), p], [a0 + (i + 1) * w, arcY(u1, y0, h), p], [a0 + (i + 1) * w, yt, p], [a0 + i * w, yt, p], mat, col);
    }
  }
  function ventArco(a0, a1, y0, y1, h, p){
    arcoLleno(a0 - 0.12, a1 + 0.12, y1, h + 0.12, p - 0.02, 'liso', CREAM);
    arcoLleno(a0, a1, y1, h, p - 0.04, 'vidrio', GL);
    ventana('frente', a0, a1, y0, y1, p, {vidrio: GL, marco: CREAM, nx: 2});
  }

  // ---------- MAIN VOLUMES ----------
  caja(5.15, 16.95, 0, 23.1, 1.25, 6, 'ladrillo', BR);
  caja(5.15, 16.95, 0, 22.8, 6, 20, 'ladrillo', BR);
  caja(1.0, 3.6, 0, 22.8, 8.75, 20, 'ladrillo', BR);
  caja(3.6, 5.15, 0, 24.8, 8.75, 13, 'concreto', ST);
  caja(3.6, 5.15, 0, 22.8, 13, 20, 'ladrillo', BR);
  caja(0.2, 16.95, 0, 20.4, 20, 34.5, 'ladrillo', BR);

  // roofs
  techo(5.4, 16.7, 1.5, 6, 23.12, 'concreto', ROOF);
  techo(5.4, 16.7, 6.2, 19.8, 22.82, 'concreto', ROOF);
  techo(1.2, 5.4, 13, 19.8, 22.82, 'concreto', ROOF);
  techo(0.4, 16.7, 20.2, 34.3, 20.42, 'concreto', ROOF);

  // parapets
  caja(5.15, 5.4, 23.1, 23.9, 1.25, 6, 'ladrillo', BR);
  caja(16.7, 16.95, 23.1, 23.9, 1.25, 6, 'ladrillo', PINK);
  caja(5.15, 16.95, 23.1, 23.9, 5.8, 6, 'ladrillo', BR);
  caja(5.15, 5.4, 22.8, 23.3, 6, 8.75, 'ladrillo', BR);
  caja(16.7, 16.95, 22.8, 23.3, 6, 20, 'ladrillo', PINK);
  caja(1.0, 16.95, 22.8, 23.3, 19.8, 20, 'ladrillo', BR);
  caja(1.0, 1.2, 22.8, 23.3, 10.2, 19.8, 'ladrillo', BR);
  caja(0.2, 0.4, 20.4, 20.9, 20, 34.5, 'ladrillo', BRD);
  caja(16.75, 16.95, 20.4, 20.9, 20, 34.5, 'ladrillo', PINK);
  caja(0.2, 16.95, 20.4, 20.9, 34.3, 34.5, 'ladrillo', BRD);
  caja(0.2, 1.0, 20.4, 20.9, 20, 20.2, 'concreto', ST);

  // curved parapet of the left wing
  for (let i = 0; i < 8; i++){
    const x0 = 1 + 2.6 * i / 8, x1 = 1 + 2.6 * (i + 1) / 8;
    const y0 = 23.3 + 1.5 * Math.pow(i / 8, 2), y1 = 23.3 + 1.5 * Math.pow((i + 1) / 8, 2);
    cuad([x0, 22.8, 8.75], [x1, 22.8, 8.75], [x1, y1, 8.75], [x0, y0, 8.75], 'ladrillo', BR);
    cuad([x0, 22.8, 10.2], [x1, 22.8, 10.2], [x1, y1, 10.2], [x0, y0, 10.2], 'ladrillo', BR);
    cuad([x0, y0, 8.75], [x1, y1, 8.75], [x1, y1, 10.2], [x0, y0, 10.2], 'ladrillo', BRD);
  }
  pano('izq', 8.75, 10.2, 22.8, 23.3, 1.0, 'ladrillo', BR);

  // rooftop chimney, machine room, antenna
  caja(15.5, 16.8, 22.8, 25.4, 9, 10.3, 'ladrillo', BRD);
  caja(15.4, 16.9, 25.4, 25.55, 8.9, 10.4, 'concreto', STD);
  caja(8.5, 12.5, 22.8, 25.0, 12, 16.5, 'ladrillo', BR);
  caja(8.4, 12.6, 25.0, 25.15, 11.9, 16.6, 'concreto', STD);
  caja(4.3, 4.35, 24.8, 27.3, 10, 10.05, 'metal', STEEL);

  // ---------- FRONT BRICK BAYS (real recessed windows) ----------
  function cuerpo(xa, xb, cols){
    const z0 = 0.85, z1 = 1.25, yb = 6.3, yt = 23.9;
    caja(xa, cols[0][0], yb, yt, z0, z1, 'ladrillo', BRF);
    caja(cols[0][1], cols[1][0], yb, yt, z0, z1, 'ladrillo', BRF);
    caja(cols[1][1], xb, yb, yt, z0, z1, 'ladrillo', BRF);
    for (const [a, b] of cols){
      let y = yb;
      for (let k = 0; k < 5; k++){
        const w0 = base(k) + 0.8, w1 = base(k) + 2.3;
        caja(a, b, y, w0, z0, z1, 'ladrillo', BRF);
        ventana('frente', a, b, w0, w1, z1, {vidrio: GL, marco: FR, nx: 2});
        caja(a - 0.1, b + 0.1, w0 - 0.14, w0, z0 - 0.08, z0, 'ladrillo', BRD);
        caja(a - 0.12, b + 0.12, w1, w1 + 0.24, z0 - 0.07, z0, 'ladrillo', BRD);
        y = w1;
      }
      const t0 = 21.0, t1 = 22.2;
      caja(a, b, y, t0, z0, z1, 'ladrillo', BRF);
      ventana('frente', a, b, t0, 22.6, z1, {vidrio: GL, marco: CREAM, nx: 2});
      arcoEsquinas(a, b, t1, 0.32, 22.6, z0 + 0.02, 'ladrillo', BRF);
      caja(a, b, 22.6, yt, z0, z1, 'ladrillo', BRF);
      caja(a - 0.1, b + 0.1, t0 - 0.12, t0, z0 - 0.08, z0, 'concreto', CREAM);
      caja(a - 0.1, a, t0, t1, z0 - 0.04, z0, 'concreto', CREAM);
      caja(b, b + 0.1, t0, t1, z0 - 0.04, z0, 'concreto', CREAM);
    }
    caja(xa, xb, 20.45, 20.6, z0 - 0.06, z0, 'ladrillo', BRD);
    caja(xa, xb, 23.75, 23.95, z0 - 0.05, z1, 'ladrillo', BRD);
    caja(xa, xb, 6.18, 6.3, z0, z1, 'concreto', STD);
  }
  const colsI = [[5.95, 6.95], [7.4, 8.4]], colsD = [[13.8, 14.8], [15.25, 16.25]];
  cuerpo(5.5, 8.8, colsI);
  cuerpo(13.3, 16.95, colsD);
  // stone edging on the return of the left bay
  caja(5.42, 5.5, 6.18, 23.9, 0.87, 1.25, 'concreto', STD);

  // second floor: arched windows and iron balconies
  for (const cols of [colsI, colsD]){
    for (const [a, b] of cols) ventArco(a - 0.1, b + 0.1, 3.95, 5.35, 0.5, 1.25);
    const a0 = cols[0][0] - 0.3, a1 = cols[1][1] + 0.3;
    caja(a0, a1, 3.72, 3.88, 0.5, 1.25, 'concreto', STD);
    baranda('frente', a0, a1, 3.88, 0.55, {alto: 0.85, color: IRON, cada: 0.14});
    baranda('izq', 0.55, 1.25, 3.88, a0 + 0.03, {alto: 0.85, color: IRON, cada: 0.14});
    baranda('der', 0.55, 1.25, 3.88, a1 - 0.03, {alto: 0.85, color: IRON, cada: 0.14});
  }

  // ---------- STONE CLOCK TOWER ----------
  const F = 0.3, CX = 11.05;
  caja(8.8, 10.2, 0, 24.6, F, 3, 'concreto', ST);
  caja(11.9, 13.3, 0, 24.6, F, 3, 'concreto', ST);
  caja(10.2, 11.9, 0, 6.9, F, 3, 'concreto', ST);
  caja(10.2, 11.9, 6.9, 22.7, 0.9, 3, 'ladrillo', BR);
  caja(10.2, 11.9, 22.7, 24.6, F, 3, 'concreto', ST);
  arcoEsquinas(10.2, 11.9, 22.0, 0.6, 22.7, F + 0.01, 'concreto', ST);
  // stone courses
  for (let y = 4.2; y < 24.5; y += 0.7){
    if (y > 6.9 && y < 22.7){
      pano('frente', 8.8, 10.2, y, y + 0.03, F - 0.01, 'concreto', STD);
      pano('frente', 11.9, 13.3, y, y + 0.03, F - 0.01, 'concreto', STD);
    } else {
      pano('frente', 8.8, 13.3, y, y + 0.03, F - 0.01, 'concreto', STD);
    }
  }
  // windows in the recess
  for (let k = 0; k < 5; k++){
    ventana('frente', 10.45, 11.65, base(k) + 0.9, base(k) + 2.3, 0.9, {vidrio: GL, marco: FR, nx: 2});
    caja(10.35, 11.75, base(k) + 0.76, base(k) + 0.88, 0.8, 0.9, 'ladrillo', BRD);
  }
  ventana('frente', 10.45, 11.65, 20.9, 22.2, 0.9, {vidrio: GL, marco: FR, nx: 2});
  ventArco(10.4, 11.7, 4.1, 5.7, 0.45, F);
  caja(10.25, 11.85, 3.95, 4.08, F - 0.1, F, 'concreto', STD);

  // bowed steel brackets and vertical tubes
  const bow = u => F - 0.08 - 0.42 * (1 - u * u);
  const niveles = [7.1, 9.9, 12.7, 15.5, 18.3, 21.1];
  for (const y of niveles){
    const n = 8, xa = 9.95, w = 2.2 / n;
    for (const dy of [0, 0.22]){
      for (let i = 0; i < n; i++){
        const z0 = bow(-1 + 2 * i / n), z1 = bow(-1 + 2 * (i + 1) / n);
        const x0 = xa + i * w, x1 = x0 + w;
        cuad([x0, y + dy, z0], [x1, y + dy, z1], [x1, y + dy + 0.08, z1], [x0, y + dy + 0.08, z0], 'metal', STEEL);
        cuad([x0, y + dy + 0.08, z0], [x1, y + dy + 0.08, z1], [x1, y + dy + 0.08, z1 + 0.07], [x0, y + dy + 0.08, z0 + 0.07], 'metal', STEEL);
      }
    }
    caja(9.75, 10.1, y - 0.06, y + 0.36, F - 0.14, F, 'metal', STEEL);
    caja(12.0, 12.35, y - 0.06, y + 0.36, F - 0.14, F, 'metal', STEEL);
  }
  for (let i = 0; i < 7; i++){
    const x = 10.3 + i * 0.25, z = bow((x - CX) / 1.1);
    caja(x - 0.025, x + 0.025, 6.95, 21.6, z, z + 0.05, 'metal', 0x89908c);
  }
  // iron ornaments beside the arched window
  for (const x of [9.1, 12.2]){
    caja(x, x + 0.85, 5.55, 5.65, F - 0.1, F, 'metal', IRON);
    for (let i = 0; i < 3; i++) caja(x + 0.06 + i * 0.28, x + 0.23 + i * 0.28, 5.44, 5.8, F - 0.14, F, 'metal', IRON);
  }

  // curved gable
  const perf = [[2.25, 24.75], [1.95, 24.85], [1.7, 25.1], [1.5, 25.5], [1.25, 25.85], [0.9, 26.05], [0.65, 26.15], [0.55, 26.5], [0.3, 26.7], [0, 26.8]];
  for (const s of [-1, 1]){
    for (let i = 0; i < perf.length - 1; i++){
      const xa = CX + s * perf[i][0], xb = CX + s * perf[i + 1][0], ya = perf[i][1], yb = perf[i + 1][1];
      for (const z of [F, 1.5]) cuad([xa, 24.6, z], [xb, 24.6, z], [xb, yb, z], [xa, ya, z], 'concreto', ST);
      cuad([xa, ya, F - 0.08], [xb, yb, F - 0.08], [xb, yb, 1.5], [xa, ya, 1.5], 'concreto', STD);
      cuad([xa, ya - 0.12, F - 0.08], [xb, yb - 0.12, F - 0.08], [xb, yb, F - 0.08], [xa, ya, F - 0.08], 'concreto', CREAM);
    }
    const xe = CX + s * 2.25;
    cuad([xe, 24.6, F], [xe, 24.6, 1.5], [xe, 24.75, 1.5], [xe, 24.75, F], 'concreto', ST);
  }
  disco('frente', CX, 26.95, 0.58, F - 0.05, 1.3, 'concreto', ST, STD);
  disco('frente', CX, 26.95, 0.34, F - 0.12, F - 0.05, 'concreto', STD, ST);
  disco('fondo', CX, 26.95, 0.58, 1.3, 1.25, 'concreto', ST, STD);
  // tower clock
  disco('frente', CX, 24.75, 0.78, F - 0.08, F, 'metal', 0x3c4a48, 0x3c4a48);
  disco('frente', CX, 24.75, 0.62, F - 0.11, F - 0.08, 'liso', 0xd9dcd2, 0x3c4a48);
  caja(CX - 0.025, CX + 0.025, 24.75, 25.22, F - 0.14, F - 0.1, 'metal', IRON);
  caja(CX, CX + 0.33, 24.73, 24.78, F - 0.14, F - 0.1, 'metal', IRON);

  // ---------- GROUND FLOOR ----------
  ventana('frente', 5.7, 8.6, 0.3, 3.0, 1.25, {vidrio: 0x5d6a6a, marco: CREAM, nx: 4, ny: 2});
  ventana('frente', 13.5, 16.7, 0.3, 3.0, 1.25, {vidrio: 0x5d6a6a, marco: CREAM, nx: 4, ny: 2});
  ventana('frente', 10.8, 13.0, 0.4, 2.7, F, {vidrio: 0x5d6a6a, marco: CREAM, nx: 3});
  ventana('frente', 8.95, 10.15, 0.05, 2.6, F, {vidrio: 0x4d5959, marco: GREEN, nx: 2});

  function toldo(x0, x1){
    const n = Math.round((x1 - x0) / 0.22), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const c = i % 2 ? 0xe6e6dc : 0x55695f, a = x0 + i * w;
      inclinado(a, a + w, 2.6, -1.42, 3.65, 1.25, 'liso', c);
      pano('frente', a, a + w, 2.36, 2.6, -1.42, 'liso', c);
    }
    caja(x0, x1, 2.5, 2.58, -1.4, -1.32, 'metal', GREEN);
    caja(x0, x1, 0, 0.3, -1.4, -1.25, 'concreto', STD);
    const m = Math.max(2, Math.round((x1 - x0) / 1.5)), d = (x1 - x0) / m;
    for (let i = 0; i <= m; i++){
      const x = Math.min(x1 - 0.07, x0 + i * d);
      caja(x, x + 0.07, 0, 2.55, -1.4, -1.33, 'metal', 0xd5d8d2);
      if (i < m) ventana('frente', x0 + i * d + 0.07, x0 + (i + 1) * d - 0.07, 0.3, 2.5, -1.33, {vidrio: 0x7e8e8b, marco: GREEN, grosor: 0.04, saliente: 0.03});
    }
    for (const x of [x0 + 0.03, x1 - 0.03]){
      cuad([x, 0, -1.35], [x, 0, 1.25], [x, 2.6, 1.25], [x, 2.6, -1.35], 'vidrio', 0x7e8e8b);
      cuad([x, 2.6, -1.4], [x, 2.6, 1.25], [x, 3.63, 1.25], [x, 2.63, -1.4], 'vidrio', 0x7e8e8b);
    }
  }
  toldo(5.2, 8.35);
  toldo(10.55, 16.9);

  // green arched entrance canopy
  {
    const n = 8, x0 = 8.45, w = 2.0 / n;
    for (let i = 0; i < n; i++){
      const ya = 2.9 + 0.7 * Math.sin(Math.PI * i / n), yb = 2.9 + 0.7 * Math.sin(Math.PI * (i + 1) / n);
      const a = x0 + i * w, b = a + w;
      cuad([a, ya, -1.45], [b, yb, -1.45], [b, yb, 0.32], [a, ya, 0.32], 'metal', GREEN);
      cuad([a, 2.75, -1.45], [b, 2.75, -1.45], [b, yb, -1.45], [a, ya, -1.45], 'metal', GREEN);
    }
    for (const x of [8.45, 10.37]){
      caja(x, x + 0.08, 0, 2.9, -1.44, -1.36, 'metal', GREEN);
      caja(x, x + 0.08, 2.75, 2.9, -1.4, 0.32, 'metal', GREEN);
    }
    aviso('frente', 8.75, 10.15, 2.8, 3.15, -1.47, 'Santafé Boutique Hotel', {fondo: GREEN, tinta: 0xe9e2c4});
  }

  // ---------- LEFT SIDE, FRONT BODY ----------
  const zc = [[5.0, 5.7], [6.15, 6.85], [7.3, 8.0]];
  for (const [a, b] of zc){
    for (let k = 0; k < 6; k++){
      const y0 = base(k) + (k === 0 ? 0.25 : 0.8), y1 = base(k) + 2.3;
      ventana('izq', a, b, y0, y1, 5.15, {vidrio: GL, marco: FR});
      caja(5.08, 5.15, y1 + 0.07, y1 + 0.25, a - 0.1, b + 0.1, 'ladrillo', BRD);
      if (k > 0) caja(5.06, 5.15, y0 - 0.2, y0 - 0.07, a - 0.1, b + 0.1, 'ladrillo', BRD);
    }
  }
  caja(4.55, 5.15, 6.3, 6.45, 4.7, 8.3, 'concreto', STD);
  baranda('izq', 4.7, 8.3, 6.45, 4.6, {alto: 0.95, color: IRON, cada: 0.15});
  baranda('frente', 4.6, 5.15, 6.45, 4.73, {alto: 0.95, color: IRON, cada: 0.15});
  for (const [a, b] of [[4.0, 4.9], [5.5, 6.4]]){
    ventana('izq', a, b, 4.0, 5.4, 5.15, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', a, b, 0.9, 2.4, 5.15, {vidrio: 0x5f6868, marco: FR});
  }
  ventana('izq', 7.1, 8.3, 0.05, 2.4, 5.15, {vidrio: 0x4d5959, marco: IRON, nx: 2});
  // hotel sign and white clock on the left wall
  aviso('izq', 1.5, 4.7, 20.7, 21.8, 5.12, 'Santafé Boutique Hotel', {fondo: BR, tinta: 0x2b2f6b});
  disco('izq', 4.2, 22.8, 0.75, 5.03, 5.15, 'liso', 0xe4e2d8, 0x9b968a);
  disco('izq', 4.2, 22.8, 0.5, 5.0, 5.03, 'liso', 0xcfcabb, 0x9b968a);

  // ---------- LEFT WING ----------
  for (let k = -1; k < 6; k++){
    const y = k < 0 ? 3.6 : base(k);
    ventana('frente', 2.1, 2.4, y + 0.8, y + 1.9, 8.75, {vidrio: 0x59636a, marco: BRD, grosor: 0.05});
    ventana('frente', 4.35, 4.85, y + 1.3, y + 1.85, 8.75, {vidrio: 0x3f474b, marco: STD, grosor: 0.05});
  }
  for (let y = 0.9; y < 24.6; y += 0.9) pano('frente', 3.6, 5.1, y, y + 0.03, 8.74, 'concreto', STD);
  caja(3.55, 5.2, 24.8, 24.92, 8.7, 13.05, 'concreto', STD);
  ventana('frente', 1.4, 3.2, 0.05, 2.5, 8.75, {vidrio: 0x4d5959, marco: IRON, nx: 2});
  for (let k = -1; k < 6; k++){
    const y = k < 0 ? 3.6 : base(k);
    for (const z of [11, 13.4, 15.8, 18.2]){
      ventana('izq', z - 0.45, z + 0.45, y + 0.8, y + 2.2, 1.0, {vidrio: GL, marco: FR});
      caja(0.93, 1.0, y + 0.58, y + 0.72, z - 0.55, z + 0.55, 'ladrillo', BRD);
    }
  }

  // rear block: stone edge facing the street, windows to the left
  pano('frente', 0.2, 1.0, 0, 20.4, 19.98, 'concreto', ST);
  pano('izq', 20, 21.4, 0, 20.9, 0.18, 'concreto', ST);
  for (let k = -1; k < 5; k++){
    const y = k < 0 ? 3.6 : base(k);
    for (const z of [22.6, 24.2, 27, 28.6, 31.2, 32.8]){
      ventana('izq', z - 0.45, z + 0.45, y + 0.8, y + 2.2, 0.2, {vidrio: GL, marco: FR});
    }
  }

  // ---------- RIGHT SIDE: painted party wall ----------
  pano('der', 1.25, 6, 6.3, 23.9, 16.97, 'liso', PINK);
  pano('der', 6, 20, 6.3, 23.3, 16.97, 'liso', PINK);
  pano('der', 20, 34.5, 6.3, 20.9, 16.97, 'liso', PINK);
  pano('der', 1.25, 34.5, 0, 6.3, 16.97, 'liso', 0x8b4a42);
  pano('der', 1.25, 20, 6.3, 9.6, 16.98, 'liso', 0xb87468);
  disco('der', 2.6, 22.3, 0.85, 16.995, 16.95, 'liso', 0xe8e8e2, 0x8f979c);
  disco('der', 2.6, 22.3, 0.6, 17.0, 16.99, 'liso', 0xd2d3cd, 0x8f979c);
  aviso('der', 3.7, 8.6, 21.3, 22.9, 16.99, 'Santafé Boutique Hotel', {fondo: PINK, tinta: 0x2a3f94});

  // ---------- BACK ----------
  rejilla(1.0, 16.2, 3.6, 20.4, 6, 6, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.65, c + 0.65, y0 + 0.8, y0 + 2.2, 34.5, {vidrio: GL, marco: FR, nx: 2});
  }, {margenX: 0, margenY: 0});
  ventana('fondo', 2, 4.4, 0.05, 2.5, 34.5, {vidrio: 0x4d5959, marco: IRON, nx: 2});
  ventana('fondo', 12, 13.2, 0.05, 2.3, 34.5, {vidrio: 0x4d5959, marco: IRON});
}

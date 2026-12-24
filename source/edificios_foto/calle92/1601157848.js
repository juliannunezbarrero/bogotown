export const medidas = { ancho: 20.0, fondo: 26.8, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb56c4c, STONE = 0xcfc4a6, STONE2 = 0xc3b798, STONE3 = 0xddd3b8;
  const GREEN = 0x2f5f4c, DARKG = 0x26352f, FRAME = 0x25332f, IRON = 0x1c1d20;
  const ROOF = 0x77736b, WOOD = 0x6b3020;

  // ---------- helpers ----------
  // block attached to a wall plane, projecting "out" metres
  function bloque(c, a0, a1, y0, y1, p, out, mat, col){
    if (c === 'frente') caja(a0, a1, y0, y1, p - out, p, mat, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p, p + out, mat, col);
    else if (c === 'izq') caja(p - out, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + out, y0, y1, a0, a1, mat, col);
  }
  function pt(c, a, y, p, out){
    if (c === 'frente') return [a, y, p - out];
    if (c === 'fondo') return [a, y, p + out];
    if (c === 'izq') return [p - out, y, a];
    return [p + out, y, a];
  }
  // upper window with stone surround, sill and keystone
  function vAlta(c, m, p, y0, y1, w){
    const a0 = m - w / 2, a1 = m + w / 2, t = 0.16;
    bloque(c, a0 - t, a0, y0, y1, p, 0.1, 'liso', STONE);
    bloque(c, a1, a1 + t, y0, y1, p, 0.1, 'liso', STONE);
    bloque(c, a0 - t, a1 + t, y1, y1 + 0.17, p, 0.1, 'liso', STONE);
    bloque(c, a0 - t - 0.06, a1 + t + 0.06, y0 - 0.14, y0, p, 0.16, 'liso', STONE3);
    bloque(c, m - 0.1, m + 0.1, y1, y1 + 0.24, p, 0.17, 'liso', STONE3);
    ventana(c, a0, a1, y0, y1, p, {vidrio: GREEN, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1});
    // upper transom bar
    bloque(c, a0, a1, y1 - 0.42, y1 - 0.36, p, 0.06, 'metal', FRAME);
  }
  // arched ground floor window
  function vArco(c, m, p, y0, ys, w){
    const r = w / 2, R = r + 0.17, N = 10, o = 0.11;
    bloque(c, m - R, m - r, y0, ys, p, o, 'liso', STONE);
    bloque(c, m + r, m + R, y0, ys, p, o, 'liso', STONE);
    bloque(c, m - R - 0.06, m + R + 0.06, y0 - 0.14, y0, p, 0.17, 'liso', STONE3);
    ventana(c, m - r, m + r, y0, ys, p, {vidrio: DARKG, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    for (let i = 0; i < N; i++){
      const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      // glass: vertical slices of the half disc
      const am = m + r * (c0 + c1) / 2;
      cuad(pt(c, m + r * c0, ys, p, 0.025), pt(c, m + r * c0, ys + r * s0 + 0.001, p, 0.025),
           pt(c, m + r * c1, ys + r * s1 + 0.001, p, 0.025), pt(c, m + r * c1, ys, p, 0.025), 'vidrio', DARKG);
      // stone ring: face, outer edge, inner edge
      cuad(pt(c, m + r * c0, ys + r * s0, p, o), pt(c, m + R * c0, ys + R * s0, p, o),
           pt(c, m + R * c1, ys + R * s1, p, o), pt(c, m + r * c1, ys + r * s1, p, o), 'liso', STONE);
      cuad(pt(c, m + R * c0, ys + R * s0, p, 0), pt(c, m + R * c0, ys + R * s0, p, o),
           pt(c, m + R * c1, ys + R * s1, p, o), pt(c, m + R * c1, ys + R * s1, p, 0), 'liso', STONE2);
      cuad(pt(c, m + r * c0, ys + r * s0, p, 0), pt(c, m + r * c0, ys + r * s0, p, o),
           pt(c, m + r * c1, ys + r * s1, p, o), pt(c, m + r * c1, ys + r * s1, p, 0), 'liso', STONE2);
      // inner fan arc
      const q0 = r * 0.45, q1 = r * 0.53;
      cuad(pt(c, m + q0 * c0, ys + q0 * s0, p, 0.05), pt(c, m + q1 * c0, ys + q1 * s0, p, 0.05),
           pt(c, m + q1 * c1, ys + q1 * s1, p, 0.05), pt(c, m + q0 * c1, ys + q0 * s1, p, 0.05), 'metal', FRAME);
    }
    for (let k = 1; k < 5; k++){
      const t = Math.PI * k / 5, cx = Math.cos(t), sy = Math.sin(t), h = 0.018;
      const q = r * 0.5;
      cuad(pt(c, m + q * cx - h * sy, ys + q * sy + h * cx, p, 0.05), pt(c, m + r * cx - h * sy, ys + r * sy + h * cx, p, 0.05),
           pt(c, m + r * cx + h * sy, ys + r * sy - h * cx, p, 0.05), pt(c, m + q * cx + h * sy, ys + q * sy - h * cx, p, 0.05), 'metal', FRAME);
    }
    bloque(c, m - 0.09, m + 0.09, ys + r - 0.02, ys + R + 0.1, p, 0.18, 'liso', STONE3);
  }
  // pilaster of coursed stone blocks
  function sillar(x0, x1, z0, z1, y0, y1){
    const n = Math.round((y1 - y0) / 0.55), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(x0, x1, y0 + i * h, y0 + (i + 1) * h, z0, z1, 'liso', i % 2 ? STONE2 : STONE);
  }
  // entablature, parapet and flat roof of a volume
  function corona(x0, x1, z0, z1, y, o){
    caja(x0 - 0.06, x1 + 0.06, y, y + 0.36, z0 - 0.06, z1 + 0.06, 'liso', STONE);
    caja(x0 - o * 0.65, x1 + o * 0.65, y + 0.36, y + 0.46, z0 - o * 0.65, z1 + o * 0.65, 'liso', STONE2);
    caja(x0 - o, x1 + o, y + 0.46, y + 0.6, z0 - o, z1 + o, 'liso', STONE3);
    const a = y + 0.6, b = y + 0.92, t = 0.2;
    caja(x0, x1, a, b, z0, z0 + t, 'liso', STONE2);
    caja(x0, x1, a, b, z1 - t, z1, 'liso', STONE2);
    caja(x0, x0 + t, a, b, z0 + t, z1 - t, 'liso', STONE2);
    caja(x1 - t, x1, a, b, z0 + t, z1 - t, 'liso', STONE2);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, a + 0.02, 'concreto', ROOF);
  }

  // ---------- main volumes ----------
  const X0 = 0.6, X1 = 19.4, Z0 = 2.7, Z1 = 13.95, H = 6.55;
  caja(X0, X1, 0, H, Z0, Z1, 'ladrillo', BRICK);
  caja(X0 - 0.07, X1 + 0.07, 0, 0.5, Z0 - 0.07, Z1 + 0.07, 'liso', STONE2);
  corona(X0, X1, Z0, Z1, H, 0.2);

  const WX0 = 1.0, WX1 = 7.65, WZ1 = 26.55, WH = 6.3;
  caja(WX0, WX1, 0, WH, Z1, WZ1, 'ladrillo', BRICK);
  caja(WX0 - 0.07, WX1 + 0.07, 0, 0.5, Z1, WZ1 + 0.07, 'liso', STONE2);
  corona(WX0, WX1, Z1 + 0.2, WZ1, WH, 0.17);

  // corner and portico-side stone pilasters
  sillar(X0 - 0.09, 1.2, Z0 - 0.12, Z0 + 0.6, 0, H);
  sillar(18.8, X1 + 0.09, Z0 - 0.12, Z0 + 0.6, 0, H);
  sillar(5.55, 6.25, Z0 - 0.14, Z0, 0, H);
  sillar(13.65, 14.35, Z0 - 0.14, Z0, 0, H);
  sillar(18.8, X1 + 0.09, Z1 - 0.6, Z1 + 0.09, 0, H);
  sillar(X0 - 0.09, 1.2, Z1 - 0.6, Z1 + 0.05, 0, H);
  sillar(WX0 - 0.09, WX0 + 0.5, WZ1 - 0.5, WZ1 + 0.09, 0, WH);
  sillar(WX1 - 0.5, WX1 + 0.09, WZ1 - 0.5, WZ1 + 0.09, 0, WH);

  // ---------- main facade: wings ----------
  for (const m of [1.95, 3.4, 4.85, 15.1, 16.6, 18.1]){
    vAlta('frente', m, Z0, 4.95, 6.35, 1.08);
    vArco('frente', m, Z0, 0.8, 2.9, 1.06);
  }

  // ---------- portico ----------
  const PX0 = 6.25, PX1 = 13.65, PC = 9.95;
  caja(PX0, PX1, 0, 0.18, 0.12, Z0, 'liso', STONE2);
  caja(PC - 1.5, PC + 1.5, 0.18, 0.32, 1.7, Z0, 'liso', STONE3);
  // round columns in pairs at both sides
  for (const cx of [6.65, 7.95, 11.95, 13.25]){
    const cz = 0.6, y0 = 0.42, y1 = 6.2, r0 = 0.27, r1 = 0.225, N = 12;
    caja(cx - 0.35, cx + 0.35, 0.18, 0.34, cz - 0.35, cz + 0.35, 'liso', STONE3);
    caja(cx - 0.3, cx + 0.3, 0.34, 0.44, cz - 0.3, cz + 0.3, 'liso', STONE);
    for (let i = 0; i < N; i++){
      const a = 2 * Math.PI * i / N, b = 2 * Math.PI * (i + 1) / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', STONE);
    }
    caja(cx - 0.27, cx + 0.27, 6.17, 6.29, cz - 0.27, cz + 0.27, 'liso', STONE);
    caja(cx - 0.34, cx + 0.34, 6.29, 6.42, cz - 0.34, cz + 0.34, 'liso', STONE3);
  }
  // matching flat pilasters on the wall
  caja(6.4, 6.9, 0.18, 6.42, Z0 - 0.12, Z0, 'liso', STONE);
  caja(13.0, 13.5, 0.18, 6.42, Z0 - 0.12, Z0, 'liso', STONE);
  // entablature
  caja(PX0, PX1, 6.42, 6.95, 0.22, Z0 + 0.1, 'liso', STONE);
  caja(PX0 - 0.02, PX1 + 0.02, 6.95, 7.05, 0.12, Z0 + 0.1, 'liso', STONE2);
  caja(PX0 - 0.05, PX1 + 0.05, 7.05, 7.2, 0.0, Z0 + 0.1, 'liso', STONE3);
  // pediment
  const EX0 = PX0 - 0.05, EX1 = PX1 + 0.05, EY = 7.2, AY = 8.85, BZ = 6.5, TK = 0.24;
  cuad([EX0, EY, 0.3], [PC, EY, 0.3], [EX1, EY, 0.3], [PC, AY, 0.3], 'liso', STONE);
  cuad([EX0, EY, BZ], [PC, EY, BZ], [EX1, EY, BZ], [PC, AY, BZ], 'liso', STONE2);
  for (const e of [EX0, EX1]){
    // roof slope, raking cornice face, soffit
    cuad([e, EY + TK, 0], [PC, AY + TK, 0], [PC, AY + TK, BZ], [e, EY + TK, BZ], 'concreto', 0x8a8272);
    cuad([e, EY, 0], [PC, AY, 0], [PC, AY + TK, 0], [e, EY + TK, 0], 'liso', STONE3);
    cuad([e, EY, 0], [PC, AY, 0], [PC, AY, 0.3], [e, EY, 0.3], 'liso', STONE2);
    cuad([e, EY, 0], [e, EY + TK, 0], [e, EY + TK, BZ], [e, EY, BZ], 'liso', STONE2);
    cuad([e, EY, BZ], [PC, AY, BZ], [PC, AY + TK, BZ], [e, EY + TK, BZ], 'liso', STONE2);
  }
  // half-moon opening in the tympanum
  {
    const N = 10, w = 0.8, h = 0.55, y = 7.42, W = 0.95, HH = 0.7;
    caja(PC - W, PC + W, y - 0.1, y, 0.2, 0.3, 'liso', STONE3);
    for (let i = 0; i < N; i++){
      const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([PC + w * ca, y, 0.27], [PC + w * ca, y + h * sa + 0.001, 0.27], [PC + w * cb, y + h * sb + 0.001, 0.27], [PC + w * cb, y, 0.27], 'vidrio', 0x20282a);
      cuad([PC + w * ca, y + h * sa, 0.22], [PC + W * ca, y + HH * sa, 0.22], [PC + W * cb, y + HH * sb, 0.22], [PC + w * cb, y + h * sb, 0.22], 'liso', STONE3);
      cuad([PC + W * ca, y + HH * sa, 0.22], [PC + W * ca, y + HH * sa, 0.3], [PC + W * cb, y + HH * sb, 0.3], [PC + W * cb, y + HH * sb, 0.22], 'liso', STONE2);
    }
    for (let k = 1; k < 5; k++){
      const t = Math.PI * k / 5, cx = Math.cos(t), sy = Math.sin(t);
      cuad([PC - 0.02, y, 0.25], [PC + 0.02, y, 0.25], [PC + w * cx + 0.02, y + h * sy, 0.25], [PC + w * cx - 0.02, y + h * sy, 0.25], 'metal', IRON);
    }
  }

  // upper floor inside the portico: window, balcony door, window
  vAlta('frente', 8.35, Z0, 4.75, 6.15, 1.0);
  vAlta('frente', 11.55, Z0, 4.75, 6.15, 1.0);
  caja(PC - 0.7, PC - 0.52, 3.95, 6.2, Z0 - 0.1, Z0, 'liso', STONE);
  caja(PC + 0.52, PC + 0.7, 3.95, 6.2, Z0 - 0.1, Z0, 'liso', STONE);
  caja(PC - 0.7, PC + 0.7, 6.2, 6.38, Z0 - 0.12, Z0, 'liso', STONE3);
  ventana('frente', PC - 0.52, PC + 0.52, 3.95, 6.2, Z0, {vidrio: GREEN, marco: FRAME, nx: 2, ny: 3});
  // balcony with canted ends
  caja(7.75, 12.15, 3.72, 3.95, 1.75, Z0, 'liso', STONE);
  caja(8.0, 11.9, 3.58, 3.72, 1.95, Z0, 'liso', STONE2);
  caja(8.6, 11.3, 3.72, 3.95, 1.5, 1.75, 'liso', STONE);
  baranda('frente', 8.65, 11.25, 3.95, 1.55, {alto: 0.95, color: IRON, cada: 0.13});
  baranda('frente', 7.8, 8.65, 3.95, 1.8, {alto: 0.95, color: IRON, cada: 0.13});
  baranda('frente', 11.25, 12.1, 3.95, 1.8, {alto: 0.95, color: IRON, cada: 0.13});
  baranda('izq', 1.8, Z0, 3.95, 7.8, {alto: 0.95, color: IRON, cada: 0.13});
  baranda('der', 1.8, Z0, 3.95, 12.1, {alto: 0.95, color: IRON, cada: 0.13});

  // entrance: timber door with pediment
  caja(PC - 0.98, PC - 0.7, 0.32, 2.65, Z0 - 0.2, Z0, 'liso', WOOD);
  caja(PC + 0.7, PC + 0.98, 0.32, 2.65, Z0 - 0.2, Z0, 'liso', WOOD);
  caja(PC - 1.1, PC + 1.1, 2.65, 2.85, Z0 - 0.28, Z0, 'liso', WOOD);
  caja(PC - 0.7, PC + 0.7, 0.32, 2.65, Z0 - 0.08, Z0, 'liso', 0x57261a);
  for (const s of [-1, 1]){
    for (const yy of [[0.5, 1.2], [1.35, 2.45]]){
      const a = PC + s * 0.36;
      caja(a - 0.24, a + 0.24, yy[0], yy[1], Z0 - 0.12, Z0 - 0.08, 'liso', 0x7a3a27);
    }
    caja(PC + s * 0.06 - 0.02, PC + s * 0.06 + 0.02, 1.2, 1.45, Z0 - 0.15, Z0 - 0.08, 'metal', 0xb09a5a);
  }
  cuad([PC - 1.1, 2.85, Z0 - 0.2], [PC, 2.85, Z0 - 0.2], [PC + 1.1, 2.85, Z0 - 0.2], [PC, 3.4, Z0 - 0.2], 'liso', 0x57261a);
  for (const s of [-1, 1]){
    cuad([PC + s * 1.1, 2.85, Z0 - 0.28], [PC, 3.4, Z0 - 0.28], [PC, 3.5, Z0 - 0.28], [PC + s * 1.1, 2.95, Z0 - 0.28], 'liso', WOOD);
    cuad([PC + s * 1.1, 2.95, Z0 - 0.28], [PC, 3.5, Z0 - 0.28], [PC, 3.5, Z0], [PC + s * 1.1, 2.95, Z0], 'liso', WOOD);
    cuad([PC + s * 1.1, 2.85, Z0 - 0.28], [PC, 3.4, Z0 - 0.28], [PC, 3.4, Z0], [PC + s * 1.1, 2.85, Z0], 'liso', WOOD);
  }
  vArco('frente', 8.2, Z0, 0.8, 2.6, 0.85);
  vArco('frente', 11.7, Z0, 0.8, 2.6, 0.85);

  // ---------- right side: two chimney breasts with stone pilasters ----------
  for (const z of [4.5, 9.1]){
    const z1 = z + 2.2, top = 8.05;
    caja(18.65, 19.65, 0, top, z + 0.1, z1 - 0.1, 'ladrillo', BRICK);
    sillar(18.6, 19.8, z, z + 0.5, 0, top);
    sillar(18.6, 19.8, z1 - 0.5, z1, 0, top);
    caja(18.55, 19.84, top, top + 0.22, z - 0.05, z1 + 0.05, 'liso', STONE);
    caja(18.45, 19.9, top + 0.22, top + 0.38, z - 0.14, z1 + 0.14, 'liso', STONE3);
    caja(18.75, 19.6, top + 0.38, top + 0.55, z + 0.25, z1 - 0.25, 'liso', 0x5b5852);
  }
  ventana('der', 9.75, 10.65, 4.95, 6.35, 19.65, {vidrio: GREEN, marco: FRAME});
  vAlta('der', 7.9, X1, 4.95, 6.35, 1.0);
  vArco('der', 7.9, X1, 0.8, 2.9, 1.0);
  vAlta('der', 12.35, X1, 4.95, 6.35, 0.95);
  vArco('der', 12.35, X1, 0.8, 2.9, 0.95);

  // ---------- left side ----------
  for (const z of [4.6, 7.0, 9.4, 11.8]){
    vAlta('izq', z, X0, 4.95, 6.35, 1.05);
    ventana('izq', z - 0.52, z + 0.52, 0.95, 2.9, X0, {vidrio: DARKG, marco: STONE, grosor: 0.13, nx: 2, ny: 2});
  }

  // ---------- rear wing and back ----------
  for (const z of [16.2, 18.6, 21.0, 23.4]){
    ventana('izq', z - 0.52, z + 0.52, 4.65, 6.0, WX0, {vidrio: GREEN, marco: STONE, grosor: 0.13});
    ventana('izq', z - 0.52, z + 0.52, 0.95, 2.9, WX0, {vidrio: DARKG, marco: STONE, grosor: 0.13, nx: 2});
    vAlta('der', z, WX1, 4.65, 6.05, 1.05);
    vArco('der', z, WX1, 0.8, 2.8, 1.05);
  }
  for (const x of [2.5, 4.33, 6.15]){
    vAlta('fondo', x, WZ1, 4.65, 6.05, 1.05);
    ventana('fondo', x - 0.52, x + 0.52, 0.95, 2.9, WZ1, {vidrio: DARKG, marco: STONE, grosor: 0.13, nx: 2});
  }
  for (const x of [9.4, 11.6, 13.8, 16.0, 17.9]){
    vAlta('fondo', x, Z1, 4.95, 6.35, 1.05);
    ventana('fondo', x - 0.55, x + 0.55, 0.5, 2.9, Z1, {vidrio: DARKG, marco: STONE, grosor: 0.13, nx: 2, ny: 2});
  }

  // ---------- roof: chimney beside the portico, rear skylight ----------
  caja(14.3, 15.4, 7.1, 8.75, 4.6, 5.6, 'liso', STONE2);
  caja(14.2, 15.5, 8.75, 8.92, 4.5, 5.7, 'liso', STONE);
  caja(14.1, 15.6, 8.92, 9.06, 4.4, 5.8, 'liso', STONE3);
  caja(14.5, 15.2, 9.06, 9.3, 4.8, 5.4, 'liso', 0x5b5852);
  caja(8.6, 11.3, 7.1, 7.5, 8.6, 11.2, 'liso', STONE2);
  techo(8.7, 11.2, 8.7, 11.1, 7.52, 'vidrio', 0x6d8790);
}

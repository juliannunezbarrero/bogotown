export const medidas = { ancho: 17.9, fondo: 23.5, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.9, BX = 0.3, ZB = 23.35;
  const STONE = 0xc8ad82, SLATE = 0x474b50, SLATE2 = 0x3b3f44, DARK = 0x222427;
  const GLASS = 0x5d6b75, FRAME = 0xb9bdbf, CREAM = 0xd8c6a0, STEEL = 0x55595c;
  const stoneTones = [0xd3bb92, 0xc39f6c, 0xcdb48c, 0xb98f5c, 0xd9c7a4, 0xc7a677];
  const slateTones = [0x4f5459, 0x41454a, 0x565b60, 0x494e54];

  // cladding slabs with deterministic tone variation
  function tiles(cara, a0, a1, y0, y1, p, w, h, tones, holes, every){
    const nx = Math.max(1, Math.round((a1 - a0) / w));
    const ny = Math.max(1, Math.round((y1 - y0) / h));
    const dw = (a1 - a0) / nx, dh = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
      const k = (i * 7 + j * 11 + i * j * 3 + ((i + 2) * (j + 3)) % 5) % 97;
      if (every > 1 && k % every !== 0) continue;
      const l = a0 + i * dw, b = y0 + j * dh;
      let hit = false;
      for (const q of holes || []){
        if (l < q[1] + 0.08 && l + dw > q[0] - 0.08 && b < q[3] + 0.08 && b + dh > q[2] - 0.08) hit = true;
      }
      if (!hit) pano(cara, l + 0.01, l + dw - 0.01, b + 0.01, b + dh - 0.01, p, 'concreto', tones[k % tones.length]);
    }
  }
  // horizontal metal louvres on a front plane
  function louvre(a0, a1, y0, y1, p, step){
    caja(a0, a1, y0, y1, p - 0.02, p + 0.05, 'metal', 0x2c2f31);
    const n = Math.max(1, Math.floor((y1 - y0) / step));
    const d = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + 0.02, a1 - 0.02, y0 + i * d + d * 0.3, y0 + i * d + d * 0.75, p - 0.07, p, 'metal', 0x73777a);
  }
  // ring drawn on a front plane
  function ring(cx, cy, r, t, p, n, color){
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + Math.cos(a) * r, cy + Math.sin(a) * r, p], [cx + Math.cos(b) * r, cy + Math.sin(b) * r, p],
           [cx + Math.cos(b) * (r - t), cy + Math.sin(b) * (r - t), p], [cx + Math.cos(a) * (r - t), cy + Math.sin(a) * (r - t), p], 'liso', color);
    }
  }
  function bar(x0, y0, x1, y1, t, p, color){
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * t / 2, ny = dx / l * t / 2;
    cuad([x0 + nx, y0 + ny, p], [x1 + nx, y1 + ny, p], [x1 - nx, y1 - ny, p], [x0 - nx, y0 - ny, p], 'liso', color);
  }

  // ---------- MASSING ----------
  caja(BX, W, 0, 15.7, 2, ZB, 'concreto', STONE);
  caja(BX, 5.3, 0, 2.7, 0, 2, 'concreto', STONE);
  caja(9.1, W, 0, 2.7, 0, 2, 'concreto', STONE);
  caja(BX, W, 2.7, 11.1, 0, 2, 'concreto', STONE);
  caja(17.1, W, 11.1, 15.7, 0, 2, 'concreto', STONE);

  // ---------- STONE PILASTERS ----------
  const pil = [[BX, 0.75], [3.7, 4.2], [4.7, 5.1], [9.2, 9.9], [17.15, W]];
  for (const q of pil) tiles('frente', q[0], q[1], 2.7, 11.1, -0.012, 0.7, 0.6, stoneTones, [], 1);
  tiles('frente', BX, 0.75, 0, 2.7, -0.012, 0.7, 0.6, stoneTones, [], 1);
  tiles('frente', 9.15, 9.9, 0, 2.7, -0.012, 0.7, 0.6, stoneTones, [], 1);
  tiles('frente', 17.25, W, 0, 2.7, -0.012, 0.7, 0.6, stoneTones, [], 1);
  tiles('frente', 17.15, W, 11.1, 15.7, -0.012, 0.8, 0.6, stoneTones, [], 1);
  tiles('frente', 5.1, 9.2, 2.7, 3.25, -0.012, 1.0, 0.55, stoneTones, [], 1);
  tiles('frente', 9.9, 11.3, 2.7, 3.25, -0.012, 0.7, 0.55, stoneTones, [], 1);

  // ---------- GROUND FLOOR ----------
  // Pronovias shop window
  ventana('frente', 0.8, 3.65, 0.15, 2.5, 0, {vidrio: 0x66706f, marco: 0x8b9092, nx: 2, ny: 1});
  louvre(4.2, 4.7, 0.2, 2.6, 0, 0.16);
  // recessed entrance to the shopping centre
  techo(5.3, 9.1, 0, 2, 0.03, 'concreto', 0x77736b);
  pano('frente', 5.3, 9.1, 0, 2.7, 1.98, 'liso', 0x5c5145);
  ventana('frente', 5.4, 6.8, 0.05, 2.5, 1.95, {vidrio: 0x434b4e, marco: 0x9a9d9e, nx: 2});
  for (let i = 0; i < 8; i++)
    caja(6.95, 8.25, 0, 0.17 * (i + 1), 0.75 + i * 0.15, 2, 'concreto', i % 2 ? 0x8d7762 : 0x9c866f);
  for (const x of [6.9, 8.25]) {
    caja(x, x + 0.05, 0, 1.05, 0.7, 0.75, 'metal', FRAME);
    cuad([x + 0.02, 1.0, 0.7], [x + 0.02, 1.07, 0.7], [x + 0.02, 2.3, 1.97], [x + 0.02, 2.23, 1.97], 'metal', FRAME);
  }
  caja(8.32, 9.1, 0, 2.6, 0.12, 0.25, 'liso', 0x1d2022);
  aviso('frente', 8.37, 9.05, 1.95, 2.35, 0.1, 'vivalavida', {fondo: 0x1d2022, tinta: 0xe8e8e8});
  aviso('frente', 8.37, 9.05, 1.45, 1.8, 0.1, 'BARBER SHOP', {fondo: 0x1d2022, tinta: 0xd0d0d0});
  aviso('frente', 8.37, 9.05, 0.85, 1.2, 0.1, 'Catalina', {fondo: 0x1d2022, tinta: 0xe8e8e8});
  caja(5.3, 9.1, 2.6, 2.7, 0, 0.1, 'metal', STEEL);
  aviso('frente', 6.65, 7.65, 2.82, 3.14, -0.03, '12-44', {fondo: 0xcdb48c, tinta: 0x6a5a44});
  aviso('frente', 10.1, 11.0, 2.82, 3.14, -0.03, '12-44', {fondo: 0xcdb48c, tinta: 0x3a332a});

  // Scalpers shopfront: four large panes
  const sc = [9.95, 11.75, 13.55, 15.4, 17.2];
  const sg = [0x1e2224, 0x6b4a48, 0x1e2224, 0x6d7d80];
  for (let i = 0; i < 4; i++)
    ventana('frente', sc[i], sc[i + 1], 0.12, 2.55, 0, {vidrio: sg[i], marco: 0x3a3d3f, grosor: 0.06});
  for (const i of [0, 2]) {
    const c = (sc[i] + sc[i + 1]) / 2;
    caja(c - 0.7, c + 0.7, 1.15, 1.6, -0.06, 0, 'liso', 0x17191b);
    aviso('frente', c - 0.7, c + 0.7, 1.15, 1.6, -0.07, 'SCALPERS', {fondo: 0x17191b, tinta: 0xe6e2da});
  }

  // ---------- PRONOVIAS BOX (projecting, left) ----------
  caja(0.1, 3.8, 2.6, 6.45, -0.8, 0, 'concreto', SLATE);
  caja(0.1, BX, 2.6, 6.45, 0, 0.5, 'concreto', SLATE);
  tiles('frente', 3.3, 3.8, 3.3, 5.3, -0.812, 0.5, 0.35, slateTones, [], 1);
  tiles('der', -0.8, 0, 2.6, 6.45, 3.812, 0.8, 0.35, slateTones, [], 1);
  ventana('frente', 0.35, 3.25, 3.25, 5.25, -0.8, {vidrio: 0x7a8588, marco: FRAME, nx: 1});
  aviso('frente', 0.6, 3.2, 2.72, 3.12, -0.82, 'PRONOVIAS', {fondo: SLATE, tinta: 0xc9ccce});
  caja(0.04, 3.55, 5.3, 6.5, -0.98, 0.45, 'liso', CREAM);
  aviso('frente', 0.75, 2.9, 5.72, 6.35, -1.0, 'COUTURE', {fondo: CREAM, tinta: 0x5d4a2c});
  aviso('frente', 1.2, 2.45, 5.45, 5.68, -1.0, 'COLLECTIVE', {fondo: CREAM, tinta: 0x7c6844});
  aviso('izq', -0.85, 0.35, 5.6, 6.25, 0.02, 'CU', {fondo: CREAM, tinta: 0x5d4a2c});

  // ---------- LEFT BAY, THIRD FLOOR ----------
  caja(0.75, 3.7, 6.45, 7.5, -0.05, 0, 'concreto', SLATE);
  tiles('frente', 0.75, 3.7, 6.5, 7.5, -0.062, 0.7, 0.33, slateTones, [], 1);
  ventana('frente', 0.75, 3.7, 7.5, 9.75, 0, {vidrio: 0xaaa98c, marco: FRAME});
  ventana('frente', 0.75, 3.7, 9.75, 10.65, 0, {vidrio: GLASS, marco: FRAME});
  louvre(0.75, 3.7, 10.65, 11.1, 0, 0.15);
  caja(1.65, 2.6, 8.4, 9.1, -0.06, 0, 'liso', 0xe9e9e4);
  aviso('frente', 1.65, 2.6, 8.4, 9.1, -0.075, 'Citta', {fondo: 0xe9e9e4, tinta: 0x34383a});

  // continuous vertical louvre strip
  louvre(4.2, 4.7, 3.3, 7.1, 0, 0.16);
  caja(4.2, 4.7, 7.1, 7.7, -0.04, 0, 'concreto', SLATE);
  louvre(4.2, 4.7, 7.7, 11.1, 0, 0.16);

  // ---------- CENTRAL BAY ----------
  ventana('frente', 5.1, 9.2, 3.3, 4.1, 0, {vidrio: GLASS, marco: FRAME});
  ventana('frente', 5.1, 9.2, 4.1, 6.3, 0, {vidrio: GLASS, marco: FRAME, ny: 2});
  ventana('frente', 5.1, 9.2, 6.3, 7.0, 0, {vidrio: GLASS, marco: FRAME});
  caja(5.17, 9.13, 4.08, 6.3, -0.09, 0, 'liso', 0xe8e9ea);
  aviso('frente', 6.35, 7.95, 5.1, 6.25, -0.105, '87', {fondo: 0xe8e9ea, tinta: 0x2b2d2f});
  aviso('frente', 5.3, 9.0, 4.45, 5.0, -0.105, 'Retiro Design', {fondo: 0xe8e9ea, tinta: 0x2b2d2f});
  aviso('frente', 6.3, 8.0, 4.17, 4.4, -0.105, 'CENTRO COMERCIAL', {fondo: 0xe8e9ea, tinta: 0x55585a});
  caja(5.17, 9.13, 5.04, 5.08, -0.12, -0.08, 'metal', FRAME);
  caja(5.1, 9.2, 7.0, 7.75, -0.05, 0, 'concreto', SLATE);
  tiles('frente', 5.1, 9.2, 7.0, 7.75, -0.062, 0.7, 0.36, slateTones, [], 1);
  ventana('frente', 5.1, 9.2, 7.75, 8.5, 0, {vidrio: GLASS, marco: FRAME});
  ventana('frente', 5.1, 9.2, 8.5, 9.7, 0, {vidrio: GLASS, marco: FRAME});
  ventana('frente', 5.1, 9.2, 9.7, 10.65, 0, {vidrio: GLASS, marco: FRAME});
  louvre(5.1, 9.2, 10.65, 11.1, 0, 0.15);

  // ---------- NARROW BAYS EITHER SIDE OF THE SLATE VOLUME ----------
  for (const q of [[9.9, 11.3], [15.7, 17.15]]){
    ventana('frente', q[0], q[1], 3.3, 4.65, 0, {vidrio: GLASS, marco: FRAME});
    ventana('frente', q[0], q[1], 4.65, 6.4, 0, {vidrio: GLASS, marco: FRAME, ny: 2});
    louvre(q[0], q[1], 6.4, 7.0, 0, 0.15);
    caja(q[0], q[1], 7.0, 7.75, -0.05, 0, 'concreto', SLATE);
    tiles('frente', q[0], q[1], 7.0, 7.75, -0.062, 0.7, 0.36, slateTones, [], 1);
    ventana('frente', q[0], q[1], 7.75, 9.7, 0, {vidrio: q[0] > 12 ? 0x9fb0b0 : GLASS, marco: FRAME});
    ventana('frente', q[0], q[1], 9.7, 10.65, 0, {vidrio: GLASS, marco: FRAME});
    louvre(q[0], q[1], 10.65, 11.1, 0, 0.15);
  }
  caja(15.85, 17.0, 3.85, 5.3, -0.06, 0, 'liso', 0x24282b);
  aviso('frente', 15.88, 16.97, 4.8, 5.25, -0.075, 'wear', {fondo: 0x24282b, tinta: 0xd8402f});
  aviso('frente', 15.88, 16.97, 4.35, 4.8, -0.075, 'your', {fondo: 0x24282b, tinta: 0xd8402f});
  aviso('frente', 15.88, 16.97, 3.9, 4.35, -0.075, 'vibe', {fondo: 0x24282b, tinta: 0xd8402f});

  // ---------- PROJECTING SLATE VOLUME, FLOORS 2-3 ----------
  const P = -0.9;
  caja(11.3, 15.7, 2.6, 11.1, P, 0, 'concreto', SLATE);
  const bayHoles = [[11.75, 15.25, 3.3, 7.05], [11.75, 15.25, 7.9, 10.75]];
  tiles('frente', 11.3, 11.7, 2.6, 11.1, P - 0.012, 0.4, 0.38, slateTones, [], 1);
  tiles('frente', 15.3, 15.7, 2.6, 11.1, P - 0.012, 0.4, 0.38, slateTones, [], 1);
  tiles('frente', 11.7, 15.3, 2.6, 3.2, P - 0.012, 0.7, 0.3, slateTones, bayHoles, 1);
  tiles('frente', 11.7, 15.3, 7.15, 7.8, P - 0.012, 0.7, 0.32, slateTones, bayHoles, 1);
  tiles('izq', P, 0, 2.6, 11.1, 11.288, 0.9, 0.38, slateTones, [], 1);
  tiles('der', P, 0, 2.6, 11.1, 15.712, 0.9, 0.38, slateTones, [], 1);
  ventana('frente', 11.75, 15.25, 3.3, 5.75, P, {vidrio: GLASS, marco: FRAME});
  ventana('frente', 11.75, 15.25, 5.75, 6.4, P, {vidrio: GLASS, marco: FRAME});
  ventana('frente', 11.75, 15.25, 6.4, 7.05, P, {vidrio: GLASS, marco: FRAME});
  ventana('frente', 11.75, 15.25, 7.9, 10.05, P, {vidrio: 0x74838b, marco: FRAME});
  ventana('frente', 11.75, 15.25, 10.05, 10.75, P, {vidrio: 0x74838b, marco: FRAME});
  // Viva la vida lettering and bicycle emblem
  caja(12.7, 14.3, 5.86, 6.28, P - 0.05, P, 'liso', 0x414c53);
  aviso('frente', 12.7, 14.3, 5.86, 6.28, P - 0.065, 'viva la vida', {fondo: 0x414c53, tinta: 0xf0f0f0});
  const LP = P - 0.07, cx = 13.6, cy = 4.55, WHT = 0xf0f0f0;
  ring(cx, cy, 1.02, 0.05, LP, 28, WHT);
  ring(cx, cy, 0.78, 0.03, LP, 24, WHT);
  for (let i = 0; i < 28; i++){
    if (i % 7 === 6) continue;
    const a = i / 28 * Math.PI * 2;
    bar(cx + Math.cos(a) * 0.82, cy + Math.sin(a) * 0.82, cx + Math.cos(a) * 0.93, cy + Math.sin(a) * 0.93, 0.07, LP, WHT);
  }
  ring(cx - 0.32, cy - 0.12, 0.24, 0.04, LP, 14, WHT);
  ring(cx + 0.32, cy - 0.12, 0.24, 0.04, LP, 14, 0xd0483c);
  bar(cx - 0.32, cy - 0.12, cx - 0.15, cy + 0.2, 0.035, LP, WHT);
  bar(cx - 0.15, cy + 0.2, cx + 0.22, cy + 0.2, 0.035, LP, WHT);
  bar(cx - 0.15, cy + 0.2, cx, cy - 0.12, 0.035, LP, WHT);
  bar(cx, cy - 0.12, cx + 0.22, cy + 0.2, 0.035, LP, WHT);
  bar(cx - 0.32, cy - 0.12, cx, cy - 0.12, 0.035, LP, WHT);
  bar(cx + 0.32, cy - 0.12, cx + 0.19, cy + 0.34, 0.035, LP, WHT);
  bar(cx + 0.1, cy + 0.34, cx + 0.3, cy + 0.34, 0.035, LP, WHT);
  // letting sign
  caja(12.95, 14.05, 8.8, 9.45, P - 0.06, P, 'liso', 0xf0f0ee);
  aviso('frente', 12.95, 14.05, 9.13, 9.45, P - 0.075, 'Citta', {fondo: 0xf0f0ee, tinta: 0xb5533c});
  aviso('frente', 12.95, 14.05, 8.8, 9.12, P - 0.075, '316 6636411', {fondo: 0xf0f0ee, tinta: 0x2c2f31});

  // ---------- FOURTH FLOOR: SLATE FRAME WITH RECESSED TERRACE ----------
  const F = -1.2, FR = 17.1;
  caja(0, FR, 11.1, 12.0, F, 2, 'concreto', SLATE);
  caja(0, FR, 14.95, 16.0, F, 2, 'concreto', SLATE);
  caja(0, 0.45, 12.0, 14.95, F, 2, 'concreto', SLATE);
  caja(16.6, FR, 12.0, 14.95, F, 2, 'concreto', SLATE);
  tiles('frente', 0, FR, 11.1, 12.0, F - 0.012, 0.8, 0.3, slateTones, [], 1);
  tiles('frente', 0, FR, 14.95, 16.0, F - 0.012, 0.8, 0.35, slateTones, [], 1);
  tiles('frente', 0, 0.45, 12.0, 14.95, F - 0.012, 0.45, 0.37, slateTones, [], 1);
  tiles('frente', 16.6, FR, 12.0, 14.95, F - 0.012, 0.5, 0.37, slateTones, [], 1);
  tiles('der', F, 0, 11.1, 16.0, FR + 0.012, 0.6, 0.35, slateTones, [], 1);
  // dark lining of the recess
  pano('der', F + 0.05, 2, 12.0, 14.95, 0.462, 'liso', SLATE2);
  pano('izq', F + 0.05, 2, 12.0, 14.95, 16.588, 'liso', SLATE2);
  techo(0.45, 16.6, F + 0.05, 2, 12.012, 'concreto', 0x7d7a74);
  // recessed glazing
  ventana('frente', 0.5, 9.2, 12.05, 14.2, 2, {vidrio: 0x7b8789, marco: FRAME, nx: 6});
  ventana('frente', 0.5, 9.2, 14.2, 14.9, 2, {vidrio: 0x7b8789, marco: FRAME, nx: 3});
  ventana('frente', 9.9, 16.55, 12.05, 14.2, 2, {vidrio: 0x7b8789, marco: FRAME, nx: 4});
  ventana('frente', 9.9, 16.55, 14.2, 14.9, 2, {vidrio: 0x7b8789, marco: FRAME, nx: 2});
  caja(9.2, 9.9, 12.0, 14.95, 1.4, 2, 'concreto', STONE);
  tiles('frente', 9.2, 9.9, 12.0, 14.95, 1.388, 0.7, 0.6, stoneTones, [], 1);
  // terrace railing: horizontal steel rails
  for (let i = 0; i < 4; i++)
    caja(0.45, 16.6, 12.25 + i * 0.24, 12.28 + i * 0.24 + (i === 3 ? 0.03 : 0), -1.07, -1.03, 'metal', 0x8b9093);
  for (let i = 0; i <= 10; i++){
    const x = 0.5 + i * 1.6;
    caja(x, x + 0.05, 12.0, 13.02, -1.08, -1.02, 'metal', 0x6e7376);
  }
  // terrace planters
  for (const x of [10.0, 11.4, 13.0, 14.2, 15.4])
    caja(x, x + 0.8, 12.0, 12.35, -0.85, -0.45, 'concreto', 0x8a6f5b);

  // ---------- LEFT SIDE ----------
  const L = [
    [2.0, 4.7, 3.4, 7.0], [2.0, 4.7, 7.8, 10.9],
    [2.6, 4.7, 12.2, 14.6],
    [8.2, 9.1, 7.8, 10.6], [11.2, 12.1, 7.8, 10.6], [14.4, 15.3, 7.8, 10.6], [18.0, 18.9, 7.8, 10.6],
    [8.2, 9.1, 12.2, 14.6], [11.2, 12.1, 12.2, 14.6], [14.4, 15.3, 12.2, 14.6], [18.0, 18.9, 12.2, 14.6],
    [11.2, 12.1, 3.8, 6.4], [14.4, 15.3, 3.8, 6.4], [18.0, 18.9, 3.8, 6.4]
  ];
  for (let i = 0; i < L.length; i++){
    const q = L[i];
    ventana('izq', q[0], q[1], q[2], q[3], BX, {vidrio: i === 1 ? 0xa8ada3 : (i > 2 ? 0x4c6b91 : GLASS), marco: i > 2 ? 0x5a6470 : FRAME, ny: i < 2 ? 3 : 2});
  }
  // teal-framed shop windows and side sign
  caja(BX - 0.05, BX, 2.45, 2.7, 0.9, 9.3, 'liso', 0x6fa595);
  ventana('izq', 0.9, 3.9, 0.2, 2.45, BX, {vidrio: 0x6a7573, marco: 0x6fa595, nx: 1});
  ventana('izq', 4.1, 9.3, 0.2, 2.45, BX, {vidrio: 0x3f8580, marco: 0x6fa595, nx: 2});
  aviso('izq', 5.7, 8.3, 2.8, 3.15, BX - 0.03, 'PRONOVIAS', {fondo: 0xc8ad82, tinta: 0x2c2a27});
  const LH = L.concat([[0.8, 9.4, 0, 3.2], [-1, 0.5, 2.6, 6.5]]);
  tiles('izq', 0, 2, 0, 11.1, BX - 0.012, 1.0, 0.6, stoneTones, LH, 1);
  tiles('izq', 2, ZB, 0, 15.7, BX - 0.012, 1.15, 0.6, stoneTones, LH, 2);

  // ---------- BACK ----------
  rejilla(1.0, 17.2, 3.4, 15.2, 5, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GLASS, marco: 0x8d9294, nx: 2, ny: 2});
  }, {margenX: 0.5, margenY: 0.75});
  for (const y of [3.3, 7.2, 11.1])
    caja(BX, W, y, y + 0.3, ZB, ZB + 0.06, 'concreto', 0xa99472);
  caja(2, 4.6, 0, 2.7, ZB, ZB + 0.07, 'metal', 0x6d7173);
  caja(7.5, 8.6, 0, 2.3, ZB, ZB + 0.07, 'metal', 0x4d5153);
  ventana('fondo', 10.5, 15.5, 1.0, 2.5, ZB, {vidrio: GLASS, marco: 0x8d9294, nx: 4});

  // ---------- ROOF ----------
  techo(BX + 0.2, W - 0.2, 2, ZB - 0.2, 15.715, 'concreto', 0x8f8c85);
  caja(BX, BX + 0.2, 15.7, 16.0, 2, ZB, 'concreto', STONE);
  caja(W - 0.2, W, 15.7, 16.0, 0, ZB, 'concreto', STONE);
  caja(BX + 0.2, W - 0.2, 15.7, 16.0, ZB - 0.2, ZB, 'concreto', STONE);
  techo(0.1, 17.0, F + 0.1, 1.95, 16.012, 'concreto', 0x77787a);
  // glass balustrade with slim steel posts
  baranda('frente', 0.15, 16.95, 16.0, -0.95, {alto: 0.95, color: 0x9aa3a6, vidrio: 0xb4c6cb});
  baranda('izq', -0.95, 1.9, 16.0, 0.15, {alto: 0.95, color: 0x9aa3a6, vidrio: 0xb4c6cb});
  baranda('izq', 2.0, 23.1, 16.0, BX + 0.1, {alto: 0.95, color: 0x9aa3a6, vidrio: 0xb4c6cb});
  baranda('der', -0.95, 1.9, 16.0, 16.95, {alto: 0.95, color: 0x9aa3a6, vidrio: 0xb4c6cb});
  baranda('fondo', 0.45, 17.7, 16.0, ZB - 0.1, {alto: 0.95, color: 0x9aa3a6, vidrio: 0xb4c6cb});
  for (let i = 0; i <= 10; i++){
    const x = 0.13 + i * 1.675;
    caja(x, x + 0.06, 16.0, 17.2, -0.92, -0.84, 'metal', 0x4a4e51);
  }
  // stair core and services
  caja(10.5, 14.8, 15.7, 17.1, 12, 17, 'concreto', 0xb7a88d);
  techo(10.6, 14.7, 12.1, 16.9, 17.112, 'concreto', 0x85827c);
  caja(11.2, 12.2, 15.7, 16.95, 11.94, 12, 'metal', DARK);
  caja(4, 5.6, 15.7, 16.7, 14, 15.4, 'metal', 0xa4a8aa);
  caja(6.2, 7.8, 15.7, 16.7, 14, 15.4, 'metal', 0xa4a8aa);
}

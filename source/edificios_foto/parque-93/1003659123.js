export const medidas = { ancho: 18.1, fondo: 34.8, alto: 18.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694f, BR2 = 0x8f543e, BR3 = 0xb57a5e;
  const ST = 0x6c747a, ST2 = 0x596167, GR = 0x3d3c3e, GR2 = 0x2d2c2e;
  const WOOD = 0xa87840, NEG = 0x25252a, VID = 0x71828f, OSC = 0x20262a, ROOF = 0x77736d;

  // Wall layer with a regular set of openings (cols: [x0,x1], rows: [y0,y1])
  function muro(x0, x1, y0, y1, z0, z1, cols, rows, mat, col){
    let y = y0;
    for (const r of rows){
      if (r[0] > y) caja(x0, x1, y, r[0], z0, z1, mat, col);
      let x = x0;
      for (const c of cols){
        caja(x, c[0], r[0], r[1], z0, z1, mat, col);
        x = c[1];
      }
      caja(x, x1, r[0], r[1], z0, z1, mat, col);
      y = r[1];
    }
    if (y1 > y) caja(x0, x1, y, y1, z0, z1, mat, col);
  }

  // ---------- MAIN VOLUMES ----------
  caja(3.3, 14.5, 0, 14.9, 1.15, 8.7, 'ladrillo', BR);
  caja(0, 3.3, 0, 13.9, 1.4, 8.7, 'liso', ST);
  caja(0, 17.9, 0, 14.9, 8.7, 26, 'ladrillo', BR);
  caja(0, 17.9, 0, 8.2, 26, 34.7, 'ladrillo', BR);
  techo(3.3, 14.5, 1.15, 8.7, 14.92, 'concreto', ROOF);
  techo(0, 17.9, 8.7, 26, 14.92, 'concreto', ROOF);
  techo(0, 17.9, 26, 34.7, 8.22, 'concreto', ROOF);

  // ---------- BRICK FACADE ----------
  const cols = [];
  for (let i = 0; i < 4; i++) cols.push([4.65 + i * 2.17, 6.25 + i * 2.17]);
  const base = [5.5, 8.7, 11.9];
  const rows = base.map(b => [b, b + 2.2]);
  muro(3.3, 14.5, 4.0, 15.3, 0.8, 1.15, cols, rows, 'ladrillo', BR);
  caja(3.3, 14.5, 15.3, 15.42, 0.76, 1.2, 'ladrillo', BR2);
  for (let j = 0; j < 3; j++){
    for (let i = 0; i < 4; i++){
      const a = cols[i][0], b = cols[i][1], y = base[j];
      ventana('frente', a, b, y + 0.03, y + 1.8, 1.15, {vidrio: VID, marco: NEG, grosor: 0.07, saliente: 0.08});
      // narrow side casement
      const m = i === 0 ? a + 0.24 : b - 0.24;
      caja(m - 0.03, m + 0.03, y + 0.08, y + 1.75, 1.07, 1.15, 'metal', NEG);
      // recessed soldier course over the window
      caja(a, b, y + 1.8, y + 2.2, 1.0, 1.15, 'ladrillo', BR3);
      if (j === 0) caja(a, b, y + 1.97, y + 2.2, 0.85, 1.0, 'metal', NEG);
      // soldier courses around the opening
      caja(a - 0.1, b + 0.1, y - 0.22, y, 0.75, 0.8, 'ladrillo', BR2);
      pano('frente', a - 0.05, b + 0.05, y + 2.2, y + 2.42, 0.79, 'ladrillo', BR2);
    }
  }

  // ---------- STONE TOWER ----------
  // light grey upper part
  muro(0, 3.3, 7.3, 14.3, 0.95, 1.4, [[0.5, 2.85]], [[7.85, 9.85], [10.75, 12.7]], 'liso', ST);
  caja(0, 3.3, 14.3, 14.4, 0.92, 1.45, 'liso', ST2);
  caja(0, 0.2, 13.9, 14.3, 1.4, 2.6, 'liso', ST);
  techo(0.2, 3.3, 1.4, 8.7, 13.92, 'concreto', ROOF);
  // dark granite portal, stepped
  caja(0, 0.45, 0, 7.3, 0.95, 1.4, 'liso', GR);
  caja(2.9, 3.3, 0, 7.3, 0.95, 1.4, 'liso', GR);
  caja(0.45, 2.9, 7.0, 7.3, 0.95, 1.4, 'liso', GR);
  caja(0.35, 3.0, 7.0, 7.12, 0.89, 0.95, 'liso', GR2);
  caja(0.45, 0.72, 0.9, 7.0, 1.15, 1.4, 'liso', GR);
  caja(2.63, 2.9, 0.9, 7.0, 1.15, 1.4, 'liso', GR);
  caja(0.72, 2.63, 6.55, 7.0, 1.15, 1.4, 'liso', GR2);
  caja(0.72, 2.63, 3.72, 4.75, 1.25, 1.4, 'liso', GR);
  aviso('frente', 1.15, 2.2, 4.1, 4.4, 1.23, 'Edificio', {fondo: GR, tinta: 0x9a8a62});
  // stone joints
  for (const x of [0.22, 3.1]) pano('frente', x, x + 0.02, 0.9, 7.0, 0.94, 'liso', 0x77777a);
  for (const x of [1.35, 1.98]) pano('frente', x, x + 0.015, 3.72, 4.08, 1.24, 'liso', 0x68686b);
  for (const y of [7.6, 10.3, 13.2]) pano('frente', 0, 3.3, y, y + 0.02, 0.94, 'liso', ST2);
  for (const x of [1.1, 2.2]){
    pano('frente', x, x + 0.02, 9.85, 10.75, 0.94, 'liso', ST2);
    pano('frente', x, x + 0.02, 12.7, 14.3, 0.94, 'liso', ST2);
  }
  // timber windows with fine glazing bars
  function madera(a, b, y0, y1){
    ventana('frente', a, b, y0, y1, 1.4, {vidrio: 0x7b8a8c, marco: WOOD, grosor: 0.12, saliente: 0.16});
    const z0 = 1.31, z1 = 1.4, c = 0x8b6538;
    for (const x of [a + 0.24, a + 0.34, b - 0.37, b - 0.27])
      caja(x, x + 0.03, y0 + 0.1, y1 - 0.1, z0, z1, 'liso', c);
    for (const y of [y0 + 0.19, y0 + 0.27])
      caja(a + 0.1, b - 0.1, y, y + 0.03, z0, z1, 'liso', c);
    caja(a + 0.1, a + 0.36, y1 - 0.36, y1 - 0.33, z0, z1, 'liso', c);
    caja(b - 0.36, b - 0.1, y1 - 0.36, y1 - 0.33, z0, z1, 'liso', c);
  }
  madera(0.74, 2.61, 4.77, 6.5);
  for (const w of [[7.95, 9.5], [10.85, 12.3]]){
    madera(0.78, 2.57, w[0], w[1]);
    caja(0.5, 0.78, w[0] - 0.1, w[1] + 0.35, 1.2, 1.4, 'liso', ST2);
    caja(2.57, 2.85, w[0] - 0.1, w[1] + 0.35, 1.2, 1.4, 'liso', ST2);
    caja(0.78, 2.57, w[1], w[1] + 0.35, 1.2, 1.4, 'liso', ST2);
    caja(0.4, 2.95, w[1] + 0.35, w[1] + 0.45, 0.89, 0.95, 'liso', GR);
  }
  // timber double door
  caja(0.72, 2.63, 3.6, 3.72, 1.2, 1.4, 'liso', WOOD);
  for (let k = 0; k < 2; k++){
    const a = 0.72 + k * 0.955, b = a + 0.955;
    ventana('frente', a, b, 0.93, 3.6, 1.4, {vidrio: OSC, marco: WOOD, grosor: 0.13, saliente: 0.13});
    for (const x of [a + 0.27, b - 0.3]) caja(x, x + 0.03, 1.06, 3.47, 1.31, 1.4, 'liso', WOOD);
    for (const y of [1.18, 1.3, 1.75, 3.15]) caja(a + 0.13, b - 0.13, y, y + 0.03, 1.31, 1.4, 'liso', WOOD);
    const h = k === 0 ? b - 0.09 : a + 0.05;
    caja(h, h + 0.04, 1.9, 2.3, 1.2, 1.28, 'metal', 0xb99a55);
  }
  // brick entrance steps
  for (let i = 0; i < 6; i++){
    const z = -1.3 + i * 0.32;
    caja(0.1, 3.25, 0, 0.155 * (i + 1), z, i === 5 ? 1.4 : z + 0.32, 'ladrillo', i % 2 ? BR : 0x9a604a);
    pano('frente', 0.1, 3.25, 0.155 * i + 0.105, 0.155 * (i + 1), z - 0.01, 'ladrillo', BR2);
  }

  // ---------- RESTAURANT GROUND FLOOR ----------
  caja(3.3, 3.6, 0, 4.0, 0.8, 1.15, 'ladrillo', BR);
  caja(14.2, 14.5, 0, 4.0, 0.8, 1.15, 'ladrillo', BR);
  caja(3.6, 14.2, 0, 0.95, 0.95, 1.15, 'ladrillo', BR2);
  rejilla(3.6, 14.2, 0.95, 4.0, 7, 1, (a, b, y0, y1, i) => {
    ventana('frente', a, b, y0, y1, 1.15, {vidrio: OSC, marco: 0x2b211c, grosor: 0.08, saliente: 0.06});
    if (i > 1 && i < 5) for (let k = 0; k < 3; k++)
      caja(a + 0.1, b - 0.1, 3.3 + k * 0.2, 3.36 + k * 0.2, 1.1, 1.15, 'liso', 0x77502f);
  }, {margenX: 0, margenY: 0});
  // low brick terrace and slate steps
  caja(4.0, 9.8, 0, 0.9, 0.05, 0.95, 'ladrillo', BR);
  caja(11.4, 13.0, 0, 0.9, 0.15, 0.95, 'ladrillo', BR);
  caja(4.0, 9.8, 0.9, 0.98, 0.03, 0.95, 'ladrillo', BR2);
  caja(11.4, 13.0, 0.9, 0.98, 0.12, 0.95, 'ladrillo', BR2);
  for (let i = 0; i < 4; i++)
    caja(9.8, 11.4, 0, 0.225 * (i + 1), 0.12 + i * 0.2, i === 3 ? 0.95 : 0.32 + i * 0.2, 'concreto', 0x5c625f);
  // round restaurant logo on the glass
  function disco(cx, cy, r, z, col){
    const n = 10;
    for (let i = 0; i < n; i++){
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const ya = cy + r * Math.sin(t0), yb = cy + r * Math.sin(t1);
      const wa = Math.max(0.01, r * Math.cos(t0)), wb = Math.max(0.01, r * Math.cos(t1));
      cuad([cx - wa, ya, z], [cx + wa, ya, z], [cx + wb, yb, z], [cx - wb, yb, z], 'liso', col);
    }
  }
  disco(11.95, 2.75, 0.56, 1.085, 0xd8c79a);
  disco(11.95, 2.75, 0.51, 1.075, 0x171717);
  aviso('frente', 11.72, 12.18, 2.76, 3.08, 1.065, '&', {fondo: 0x171717, tinta: 0xe6d6aa});
  aviso('frente', 11.55, 12.35, 2.44, 2.7, 1.065, 'WINGS', {fondo: 0x171717, tinta: 0xe6d6aa});
  aviso('frente', 10.95, 11.2, 1.75, 2.15, 1.08, 'MENU', {fondo: 0xc9603c, tinta: 0xffffff});

  // awning
  const A0 = 3.2, A1 = 14.5, ZF = -1.2;
  caja(3.3, A1, 4.68, 4.86, 0.6, 0.8, 'metal', 0x4b4d50);
  cuad([A0, 4.0, ZF], [A1, 4.0, ZF], [A1, 4.72, 0.78], [A0, 4.72, 0.78], 'liso', 0xcbc7be);
  caja(A0, A1, 3.96, 4.03, ZF - 0.03, ZF + 0.05, 'metal', 0xdad7d0);
  caja(A0, A1, 3.25, 3.96, ZF, ZF + 0.03, 'liso', 0x5d584e);
  for (let i = 0; i < 38; i++){
    const x = A0 + 0.12 + i * 0.295;
    pano('frente', x, x + (i % 3 ? 0.05 : 0.1), 3.25, 3.96, ZF - 0.01, 'liso', i % 2 ? 0x514c43 : 0x6a655a);
  }
  for (const x of [A0 + 0.15, 6.9, 10.7, A1 - 0.15])
    cuad([x, 3.93, ZF], [x, 4.0, ZF], [x, 4.68, 0.8], [x, 4.55, 0.8], 'metal', 0x8b8b88);

  // ---------- PENTHOUSE AND ROOF ----------
  caja(4.4, 13.2, 14.9, 17.7, 2.8, 8.7, 'ladrillo', BR);
  caja(0.2, 4.4, 13.9, 16.9, 2.6, 8.7, 'ladrillo', BR);
  caja(3.3, 4.4, 14.9, 17.75, 0.8, 2.8, 'ladrillo', BR);
  caja(3.26, 4.44, 17.75, 17.87, 0.76, 2.8, 'ladrillo', BR2);
  caja(0.2, 16.7, 14.9, 17.7, 8.7, 24.5, 'ladrillo', BR);
  caja(0.15, 4.4, 16.9, 17.02, 2.55, 8.7, 'ladrillo', BR2);
  caja(4.35, 13.25, 17.7, 17.84, 2.75, 8.7, 'ladrillo', BR2);
  caja(0.15, 16.75, 17.7, 17.84, 8.7, 24.55, 'ladrillo', BR2);
  techo(4.5, 13.1, 2.9, 8.7, 17.86, 'concreto', ROOF);
  techo(0.3, 16.6, 8.7, 24.4, 17.86, 'concreto', ROOF);
  techo(0.3, 3.3, 2.7, 8.7, 17.04, 'concreto', ROOF);
  for (let i = 0; i < 4; i++)
    ventana('frente', 4.75 + i * 2.12, 6.35 + i * 2.12, 15.5, 17.0, 2.8, {vidrio: VID, marco: NEG, nx: 2});
  ventana('frente', 0.8, 2.6, 14.9, 16.3, 2.6, {vidrio: VID, marco: NEG, nx: 2});
  for (let i = 0; i < 2; i++)
    ventana('der', 3.7 + i * 2.4, 5.3 + i * 2.4, 15.5, 17.0, 13.2, {vidrio: VID, marco: NEG, nx: 2});
  for (let i = 0; i < 4; i++)
    ventana('der', 10.2 + i * 3.6, 12.0 + i * 3.6, 15.5, 17.0, 16.7, {vidrio: VID, marco: NEG, nx: 2});
  // roof equipment block
  caja(6, 9, 17.8, 18.03, 13, 17, 'concreto', 0x8c8780);

  // parapets and railings
  caja(14.2, 14.5, 14.9, 15.42, 1.2, 8.7, 'ladrillo', BR);
  caja(14.5, 17.9, 14.9, 15.42, 8.7, 9.0, 'ladrillo', BR);
  caja(17.6, 17.9, 14.9, 15.42, 9.0, 26, 'ladrillo', BR);
  caja(0, 17.6, 14.9, 15.42, 25.7, 26, 'ladrillo', BR);
  baranda('frente', 4.4, 14.4, 15.42, 0.98, {alto: 0.5, color: NEG, cada: 0.6});
  baranda('der', 1.0, 8.7, 15.42, 14.35, {alto: 0.5, color: NEG, cada: 0.6});
  baranda('frente', 0.1, 3.3, 14.4, 1.15, {alto: 0.5, color: NEG, cada: 0.5});

  // ---------- SET-BACK RIGHT WING, SIDES AND BACK ----------
  for (const y of base){
    ventana('frente', 15.4, 17.0, y, y + 1.8, 8.7, {vidrio: VID, marco: NEG});
    caja(15.3, 17.1, y - 0.2, y, 8.64, 8.7, 'ladrillo', BR2);
    for (let i = 0; i < 4; i++){
      const a = 10.4 + i * 3.9;
      ventana('der', a, a + 1.7, y, y + 1.8, 17.9, {vidrio: VID, marco: NEG});
      caja(17.9, 17.95, y - 0.2, y, a - 0.1, a + 1.8, 'ladrillo', BR2);
    }
    if (y > 8.3) for (let i = 0; i < 6; i++){
      const a = 1.1 + i * 2.8;
      ventana('fondo', a, a + 1.7, y, y + 1.8, 26, {vidrio: VID, marco: NEG});
    }
  }
  ventana('frente', 15.2, 17.2, 1.0, 3.4, 8.7, {vidrio: OSC, marco: NEG, nx: 2});
  for (const y of [1.6, 5.3]) for (let i = 0; i < 6; i++){
    const a = 1.1 + i * 2.8;
    ventana('fondo', a, a + 1.7, y, y + 1.8, 34.7, {vidrio: VID, marco: NEG});
  }
  caja(0, 17.9, 8.2, 8.6, 34.4, 34.7, 'ladrillo', BR2);
  caja(0, 0.3, 8.2, 8.6, 26, 34.4, 'ladrillo', BR2);
  caja(17.6, 17.9, 8.2, 8.6, 26, 34.4, 'ladrillo', BR2);
  // brick courses on the exposed right-hand wall
  for (const y of [4.7, 7.9, 11.1, 14.3])
    pano('der', 0.8, 8.7, y, y + 0.2, 14.51, 'ladrillo', BR2);
}

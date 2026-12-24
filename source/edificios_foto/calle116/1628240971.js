export const medidas = { ancho: 13.8, fondo: 21.5, alto: 15.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e8, W2 = 0xd6d5d7, SIDE = 0xdcdde0, JOINT = 0xc3c4c9;
  const FR = 0xb9bab8, GL = 0x3d4650, DARK = 0x23272c, BAR = 0xf0f0ee;
  const ROOF = 0x8b8a90, ZF = 0.3;

  // ---------- MASSING ----------
  // main body, with the entrance recess carved out at ground level
  caja(2.7, 13.4, 0, 2.1, 1.8, 21.5, 'liso', SIDE);
  caja(2.7, 13.4, 2.1, 12.8, ZF, 21.5, 'liso', SIDE);
  caja(2.7, 9.3, 0, 2.1, ZF, 1.8, 'liso', W);
  caja(13.3, 13.77, 0, 2.1, ZF, 1.8, 'liso', W);
  caja(13.4, 13.77, 2.1, 12.8, ZF, 1.8, 'liso', W);
  // lower left wing (terrace on top), light well, rear left wing
  caja(0, 2.7, 0, 7.5, ZF, 7.5, 'liso', W);
  caja(0, 2.7, 0, 8.6, 12.1, 21.5, 'liso', SIDE);
  techo(0.1, 2.6, 12.2, 21.4, 8.62, 'concreto', 0x99979a);
  // penthouse
  caja(2.7, 12.7, 12.8, 15.65, 0.8, 21.3, 'liso', SIDE);
  techo(12.7, 13.4, 0.8, 21.4, 12.82, 'concreto', 0x9a9896);
  caja(13.25, 13.4, 12.8, 13.8, 0.3, 21.4, 'liso', W);

  // ---------- PROJECTING WHITE BANDS ----------
  const band = (x0, x1, y0, y1, z0, col) => {
    caja(x0, x1, y0, y1, z0, ZF, 'liso', col);
    for (let x = x0 + 0.92; x < x1 - 0.3; x += 0.92)
      pano('frente', x, x + 0.02, y0 + 0.03, y1 - 0.03, z0 - 0.012, 'liso', JOINT);
  };
  band(0, 13.8, 4.75, 6.0, 0, W);
  band(0, 4.6, 7.4, 8.6, 0, W2);
  band(4.6, 13.8, 7.4, 8.6, 0, W);
  band(2.7, 13.8, 10.0, 11.2, 0, W);
  // thin sills
  caja(0, 13.8, 5.98, 6.04, -0.04, ZF, 'liso', 0xc9c9cb);
  caja(2.7, 13.8, 8.58, 8.64, -0.04, ZF, 'liso', 0xc9c9cb);
  caja(2.7, 13.8, 11.18, 11.24, -0.04, ZF, 'liso', 0xc9c9cb);
  // big projecting parapet of the top terrace
  caja(2.7, 13.8, 12.6, 12.82, -0.6, 0.8, 'liso', 0xcfcfd1);
  caja(2.7, 13.8, 12.82, 14.0, -0.6, -0.42, 'liso', W);
  caja(2.7, 2.88, 12.82, 14.0, -0.42, 0.8, 'liso', W);
  caja(13.62, 13.8, 12.82, 14.0, -0.42, 0.3, 'liso', W);
  // end piers of the ribbon windows
  caja(0, 0.25, 6.0, 7.4, 0.05, ZF, 'liso', W);
  caja(13.6, 13.8, 6.0, 7.4, 0.05, ZF, 'liso', W);
  caja(13.65, 13.8, 8.6, 10.0, 0.05, ZF, 'liso', W);
  caja(13.4, 13.8, 11.2, 12.6, 0.05, ZF, 'liso', W);

  // ---------- RIBBON WINDOWS ----------
  const ribbon = (groups, y0, y1) => {
    for (const g of groups) {
      const xs = g[0], cs = g[1];
      for (let i = 0; i < xs.length - 1; i++)
        ventana('frente', xs[i], xs[i + 1], y0, y1, ZF, {vidrio: cs[i], marco: FR, grosor: 0.045, saliente: 0.08});
    }
    for (let i = 0; i < groups.length - 1; i++) {
      const a = groups[i][0], b = groups[i + 1][0];
      caja(a[a.length - 1], b[0], y0, y1, 0.12, ZF, 'liso', 0xd0d0d0);
    }
  };
  const BL = 0xb4b8b6, BR = 0x7b6658, OR = 0x96714f, GR = 0x6d7672;
  ribbon([
    [[0.27, 1.65, 1.95, 2.3, 3.05], [GL, 0x59616a, DARK, 0x5a5558]],
    [[3.2, 3.95, 4.4, 5.2], [GR, 0x7a827e, GR]],
    [[5.35, 6.85, 7.35, 9.3], [BL, 0x9da3a3, BL]],
    [[9.45, 10.0, 10.6, 11.8], [GL, DARK, 0x66727c]],
    [[12.0, 12.45, 12.9, 13.6], [GL, 0x78838b, 0x7d868c]]
  ], 6.04, 7.4);
  ribbon([
    [[2.78, 4.25, 4.6, 5.95], [0x8f918f, 0x747877, 0x8f918f]],
    [[6.25, 7.7, 8.2, 9.5], [GL, 0x56606a, GL]],
    [[9.7, 10.2, 10.6, 11.75], [0x9a9e9d, 0x69737b, GL]],
    [[11.95, 12.35, 13.65], [0x5b656e, 0x606a73]]
  ], 8.64, 10.0);
  ribbon([
    [[2.78, 4.15, 4.5, 5.95], [BR, 0x5d5450, BR]],
    [[6.1, 7.7, 8.2, 9.5], [0x4b4a50, 0x7c6c62, BR]],
    [[9.65, 10.5, 11.5], [OR, OR]],
    [[11.7, 12.1, 13.4], [0x4a4c52, 0x66615f]]
  ], 11.24, 12.6);
  // blinds and vertical slats seen in the panes
  for (let i = 0; i < 8; i++) {
    pano('frente', 2.88 + i * 0.165, 2.95 + i * 0.165, 8.72, 9.92, 0.26, 'liso', 0xc4c5c2);
    pano('frente', 4.7 + i * 0.15, 4.76 + i * 0.15, 8.72, 9.92, 0.26, 'liso', 0xc4c5c2);
  }
  pano('frente', 5.42, 6.78, 6.3, 7.33, 0.26, 'liso', 0xc3c7c4);
  pano('frente', 7.42, 9.23, 6.62, 7.33, 0.26, 'liso', 0xc3c7c4);
  pano('frente', 0.34, 1.58, 7.12, 7.33, 0.26, 'liso', 0xbfc2c0);
  // casements standing open
  const open = (x, y0, y1) => {
    cuad([x, y0, 0.25], [x + 0.22, y0, -0.12], [x + 0.22, y1, -0.12], [x, y1, 0.25], 'vidrio', 0x87929a);
    caja(x + 0.2, x + 0.24, y0, y1, -0.14, -0.1, 'metal', FR);
    caja(x, x + 0.24, y0 - 0.03, y0 + 0.01, -0.14, 0.27, 'metal', FR);
  };
  open(1.72, 6.07, 7.34);
  open(10.05, 6.07, 7.34);
  open(12.5, 6.07, 7.34);

  // ---------- FIRST FLOOR: barred windows ----------
  const bars = (x0, x1, y0, y1, stepX, ny, col, t) => {
    const n = Math.max(2, Math.round((x1 - x0) / stepX));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(Math.max(x0, x - t), Math.min(x1, x + t), y0, y1, 0.19, 0.24, 'metal', col);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      caja(x0, x1, y - t, y + t, 0.18, 0.3, 'metal', col);
    }
  };
  for (const w of [[0.75, 2.55, 3], [3.65, 4.55, 1], [5.05, 7.95, 4], [9.05, 12.9, 5]]) {
    ventana('frente', w[0], w[1], 3.1, 4.65, ZF, {vidrio: 0x3a3a3c, marco: 0xaaa79f, grosor: 0.06, saliente: 0.07, nx: w[2]});
    bars(w[0] + 0.05, w[1] - 0.05, 3.15, 4.6, 0.2, 3, 0x87817a, 0.011);
    // staggered ornamental pieces of the grille
    const n = Math.round((w[1] - w[0] - 0.1) / 0.2);
    for (let i = 0; i < n; i++) {
      const xa = w[0] + 0.05 + i * (w[1] - w[0] - 0.1) / n;
      const y = 3.35 + (i % 3) * 0.42;
      pano('frente', xa, xa + (w[1] - w[0] - 0.1) / n, y, y + 0.022, 0.185, 'metal', 0x87817a);
    }
    caja(w[0] - 0.05, w[1] + 0.05, 3.03, 3.1, 0.2, ZF, 'liso', 0xcacbcd);
  }

  // ---------- GROUND FLOOR ----------
  for (const w of [[0.85, 2.75], [3.85, 4.8]]) {
    ventana('frente', w[0], w[1], 0.7, 2.05, ZF, {vidrio: 0x2b3036, marco: BAR, grosor: 0.06, saliente: 0.07});
    bars(w[0] + 0.03, w[1] - 0.03, 0.74, 2.02, 0.19, 3, BAR, 0.022);
  }
  // white barred garage gate, two leaves
  pano('frente', 5.15, 8.25, 0, 2.05, 0.285, 'vidrio', 0x24292f);
  for (const g of [[5.15, 6.68], [6.72, 8.25]]) {
    bars(g[0] + 0.03, g[1] - 0.03, 0.06, 2.02, 0.19, 5, BAR, 0.024);
    caja(g[0], g[0] + 0.09, 0, 2.08, 0.17, ZF, 'metal', BAR);
    caja(g[1] - 0.09, g[1], 0, 2.08, 0.17, ZF, 'metal', BAR);
  }
  // recessed entrance
  pano('frente', 9.3, 13.3, 0, 2.1, 1.785, 'liso', 0x34363a);
  ventana('frente', 9.4, 10.7, 0.1, 2.0, 1.78, {vidrio: 0x262b30, marco: 0x55585a, nx: 2});
  ventana('frente', 10.75, 11.95, 0, 2.05, 1.78, {vidrio: 0x2e353b, marco: 0x77797a, nx: 2});
  ventana('frente', 12.0, 13.2, 0.1, 2.0, 1.78, {vidrio: 0x262b30, marco: 0x55585a, nx: 2});
  // horizontal joint and panel joints on the lower wall
  pano('frente', 0, 13.77, 2.62, 2.64, 0.288, 'liso', JOINT);
  for (let x = 0.9; x < 13.5; x += 0.92)
    pano('frente', x, x + 0.018, 2.12, 3.02, 0.288, 'liso', JOINT);
  // dirty base line and meter box
  pano('frente', 0, 5.1, 0, 0.18, 0.287, 'concreto', 0xa3a19c);
  pano('frente', 8.3, 9.3, 0, 0.18, 0.287, 'concreto', 0xa3a19c);
  caja(0.16, 0.55, 0.85, 1.5, 0.12, ZF, 'metal', 0xb3b7ba);

  // ---------- SIGNS ----------
  aviso('frente', 8.2, 8.98, 3.15, 3.95, 0.27, 'SE ARRIENDA', {fondo: 0xf2d21c, tinta: 0xc0281e});
  aviso('frente', 11.2, 11.95, 2.28, 2.56, 0.27, '12-35', {fondo: 0x1d5b46, tinta: 0xf2f2f2});
  for (const x of [0.2, 2.97]) {
    pano('frente', x, x + 0.38, 3.2, 3.75, 0.275, 'liso', 0x1d3145);
    pano('frente', x + 0.06, x + 0.32, 3.42, 3.66, 0.265, 'liso', 0x86aabd);
    pano('frente', x + 0.05, x + 0.33, 3.26, 3.33, 0.265, 'liso', 0xd5dde2);
  }

  // ---------- LEFT ROOFED TERRACE ----------
  techo(0.12, 2.7, 0.3, 7.4, 7.52, 'concreto', 0x9c9690);
  caja(0, 0.14, 7.5, 8.6, ZF, 7.5, 'liso', W2);
  caja(0.14, 2.7, 7.5, 8.6, 7.36, 7.5, 'liso', W2);
  for (const z of [0.12, 3.7, 7.38]) caja(0.02, 0.1, 8.6, 10.2, z, z + 0.08, 'metal', 0xc9c9c7);
  caja(0, 2.7, 10.2, 10.27, -0.25, 7.5, 'metal', 0x8d8780);
  for (let z = 0; z < 7.4; z += 0.3)
    caja(0, 2.7, 10.27, 10.31, z, z + 0.1, 'metal', 0x9d9891);
  for (const z of [0.12, 2.0, 3.8, 5.6, 7.35]) caja(0.02, 2.7, 10.08, 10.2, z, z + 0.07, 'metal', 0x5e5a56);
  caja(0, 2.7, 10.14, 10.3, -0.3, -0.25, 'metal', 0xc6c6c6);
  // glazed door from the terrace into the main body
  ventana('izq', 0.6, 2.6, 7.55, 9.7, 2.7, {vidrio: GL, marco: FR, nx: 2});
  ventana('izq', 3.6, 5.6, 8.4, 9.7, 2.7, {vidrio: GL, marco: FR, nx: 2});
  // white downpipe on the left edge
  caja(0.02, 0.12, 0, 4.75, 0.2, ZF, 'metal', 0xe9e9e9);
  caja(0.02, 0.12, 4.75, 10.2, -0.1, 0, 'metal', 0xe9e9e9);

  // ---------- PENTHOUSE GLAZING AND ROOF ----------
  const px = [2.78, 3.85, 5.3, 6.75, 7.6, 8.1, 9.7, 10.5, 11.0, 12.66];
  const pc = [0x4a545e, 0x66727c, 0x48525c, 0x5d6871, 0x6a625e, 0x4b5660, 0x56616b, 0x6b767e, 0x47515b];
  for (let i = 0; i < pc.length; i++)
    ventana('frente', px[i], px[i + 1], 14.15, 15.6, 0.8, {vidrio: pc[i], marco: 0x55585c, grosor: 0.045, saliente: 0.06});
  caja(2.7, 12.7, 14.05, 14.15, 0.68, 0.8, 'liso', W);
  ventana('izq', 0.95, 2.7, 14.15, 15.55, 2.7, {vidrio: 0x4a545e, marco: 0x55585c, nx: 2});
  ventana('der', 0.95, 2.9, 14.15, 15.55, 12.7, {vidrio: 0x4a545e, marco: 0x55585c, nx: 2});
  caja(2.55, 12.85, 15.65, 15.77, 0.35, 21.4, 'metal', ROOF);
  for (let x = 2.6; x < 12.75; x += 0.3)
    caja(x, x + 0.11, 15.77, 15.82, 0.33, 21.4, 'metal', 0x9a99a0);
  // raised side parapet behind the glazed front
  caja(2.62, 2.8, 15.6, 15.95, 3.0, 21.4, 'liso', W);

  // ---------- LEFT SIDE WINDOWS ----------
  const zs = [[4.0, 5.2], [6.7, 7.8], [9.4, 10.7], [13.0, 14.2], [16.0, 17.2], [18.9, 19.9]];
  for (const z of zs) {
    ventana('izq', z[0], z[1], 11.35, 12.6, 2.7, {vidrio: 0x57636d, marco: FR, nx: 2});
    ventana('izq', z[0], z[1], 14.0, 15.1, 2.7, {vidrio: 0x57636d, marco: FR, nx: 2});
  }
  ventana('izq', 0.5, 1.6, 11.3, 12.55, 2.7, {vidrio: 0x66737c, marco: FR});
  // light well
  for (const y of [1.0, 3.4, 6.1, 8.75])
    ventana('izq', 8.6, 10.9, y, y + 1.2, 2.7, {vidrio: 0x4d5861, marco: FR, nx: 3});
  for (const z of [[13.0, 14.2], [16.0, 17.2], [18.9, 19.9]])
    ventana('izq', z[0], z[1], 8.85, 9.9, 2.7, {vidrio: 0x57636d, marco: FR, nx: 2});

  // ---------- BACK ----------
  const ys = [0.9, 3.4, 6.1, 8.75, 11.3];
  for (let f = 0; f < ys.length; f++) {
    rejilla(2.9, 13.2, ys[f], ys[f] + 1.3, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 21.5, {vidrio: GL, marco: FR, nx: 3, saliente: 0});
    });
    if (f < 3) ventana('fondo', 0.6, 2.2, ys[f], ys[f] + 1.3, 21.5, {vidrio: GL, marco: FR, nx: 2, saliente: 0});
  }
  rejilla(3.0, 12.4, 14.0, 15.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 21.3, {vidrio: GL, marco: FR, nx: 2});
  });
}

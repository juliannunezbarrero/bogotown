export const medidas = { ancho: 8.0, fondo: 16.3, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8623c, LAD2 = 0x94522f, ROJO = 0x8a3530, OLIVA = 0x5b563c, OLIVA2 = 0x6a6444;
  const GRIS = 0xa6a8a6, VID = 0x7d8b90, OSC = 0x1f211f;
  const W = 8.0, F = 0.12, B = 16.2, H = 11.8, R = 11.1;

  // ---------- Main volume and roof ----------
  caja(0, W, 0, R, F, B, 'concreto', GRIS);
  techo(0.15, W - 0.15, 0.15, B - 0.15, R + 0.01, 'concreto', 0x85837d);
  caja(0, 0.15, R, H, F, B, 'concreto', GRIS);
  caja(W - 0.15, W, R, H, F, B, 'concreto', GRIS);
  caja(0.15, W - 0.15, R, H, B - 0.15, B, 'concreto', GRIS);
  caja(0.15, W - 0.15, R, H, F, 0.27, 'ladrillo', LAD);
  // low skylight over the stairwell and a roof hatch
  caja(2.6, 4.6, R, R + 0.4, 7, 9.4, 'concreto', 0x9a9891);
  techo(2.7, 4.5, 7.1, 9.3, R + 0.42, 'vidrio', 0x8fa3a8);
  caja(5.6, 6.8, R, R + 0.55, 11.5, 12.7, 'liso', 0x77797a);

  // ---------- Brick facade skin with recessed windows ----------
  const pisos = [[3.95, 5.45], [6.7, 8.2], [9.45, 10.95]];
  const IZ = [0.6, 2.35], DE = [3.6, 6.65];
  let prev = 2.95;
  for (const [s, t] of pisos) {
    caja(0, W, prev, s, 0, F, 'ladrillo', LAD);
    caja(0, IZ[0], s, t, 0, F, 'ladrillo', LAD);
    caja(IZ[1], DE[0], s, t, 0, F, 'ladrillo', LAD);
    caja(DE[1], W, s, t, 0, F, 'ladrillo', LAD);
    prev = t;
  }
  caja(0, W, prev, H - 0.08, 0, F, 'ladrillo', LAD);
  caja(0, W, H - 0.08, H, -0.04, F, 'ladrillo', LAD2);
  // red bands directly above each row of windows
  for (const y of [5.5, 8.25, 11.0]) caja(0, W, y, y + 0.25, -0.035, 0, 'liso', ROJO);

  // ---------- Upper windows ----------
  const vIz = [0xb3b6ae, 0x9ba4a6, 0xb4b5bd];
  const vDe = [0x7fa893, 0x8b9580, 0x8f9a94];
  pisos.forEach(([s, t], i) => {
    const m = s + 0.36;
    const op = (v) => ({ vidrio: v, marco: OLIVA, grosor: 0.05, saliente: 0.05 });
    const reja = (a0, a1, v) => ventana('frente', a0, a1, m, t, F, { ...op(v), nx: 2, ny: 3 });
    // left window: grid casement, fixed pane, grid casement
    reja(IZ[0], IZ[0] + 0.4, i === 2 ? 0x59636a : 0x76837f);
    ventana('frente', IZ[0] + 0.4, IZ[1] - 0.45, m, t, F, op(vIz[i]));
    reja(IZ[1] - 0.45, IZ[1], 0x76837f);
    ventana('frente', IZ[0], IZ[1], s, m, F, { ...op(vIz[i]), nx: 7, ny: 1 });
    // right window
    reja(DE[0], DE[0] + 0.5, 0x6f9080);
    ventana('frente', DE[0] + 0.5, DE[1] - 0.5, m, t, F, op(vDe[i]));
    reja(DE[1] - 0.5, DE[1], 0x6f9080);
    ventana('frente', DE[0], DE[1], s, m, F, { ...op(vDe[i]), nx: 11, ny: 1 });
    // brick sills
    for (const [a, b] of [IZ, DE]) caja(a - 0.08, b + 0.08, s - 0.08, s, -0.05, 0.07, 'ladrillo', LAD2);
  });
  // open casement on the top-left window
  {
    const x = IZ[0], y0 = 9.83, y1 = 10.93, z0 = -0.38, z1 = 0.09;
    cuad([x + 0.02, y0, z0], [x + 0.02, y0, z1], [x + 0.02, y1, z1], [x + 0.02, y1, z0], 'vidrio', VID);
    for (const y of [y0, y0 + 0.35, y0 + 0.71, y1 - 0.04]) caja(x, x + 0.04, y, y + 0.04, z0, z1, 'metal', OLIVA);
    for (const z of [z0, -0.16, z1 - 0.04]) caja(x, x + 0.04, y0, y1, z, z + 0.04, 'metal', OLIVA);
  }

  // ---------- Ground floor ----------
  caja(0, W, 2.6, 2.95, -0.05, F, 'liso', ROJO);
  for (const [a, b] of [[0, 0.12], [1.87, 2.25], [3.05, 3.4], [7.45, W]])
    caja(a, b, 0, 2.6, 0, F, 'liso', ROJO);
  caja(0.12, 1.87, 0, 0.1, 0.02, F, 'concreto', 0x8d8a83);
  caja(3.4, 7.45, 0, 0.06, 0.02, F, 'concreto', 0x8d8a83);

  // utility meters on the far left
  caja(0.12, 0.48, 0.1, 2.6, 0.06, F, 'metal', OLIVA);
  ventana('frente', 0.14, 0.46, 2.0, 2.55, 0.06, { vidrio: 0xc9a92c, marco: OLIVA, grosor: 0.03, saliente: 0.02, nx: 2, ny: 2 });
  rejilla(0.15, 0.45, 0.45, 1.9, 2, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.02, 0.06, 'metal', 0x8b8d88);
  }, { margenX: 0.02, margenY: 0.05 });

  // metal door leaf: side columns of panes, solid panel, arched fanlight
  function hoja(a0, a1, col) {
    const y0 = 0.06, yF = 1.95, y1 = 2.56, z = 0.06, c = (a0 + a1) / 2;
    caja(a0, a1, y0, 2.6, z, F, 'metal', OLIVA);
    const o = { vidrio: VID, marco: OLIVA, grosor: 0.025, saliente: 0.02 };
    for (const [p, q] of [[a0 + 0.05, a0 + 0.05 + col], [a1 - 0.05 - col, a1 - 0.05]])
      ventana('frente', p, q, 0.4, yF - 0.04, z, { ...o, ny: 6, nx: 1 });
    const pa = a0 + col + 0.09, pb = a1 - col - 0.09;
    caja(pa, pb, 0.15, yF - 0.02, 0.035, z, 'metal', OLIVA2);
    const n = Math.max(2, Math.round((pb - pa) / 0.15));
    for (let i = 1; i < n; i++) {
      const x = pa + (pb - pa) * i / n;
      pano('frente', x - 0.006, x + 0.006, 0.18, yF - 0.05, 0.03, 'liso', 0x48442f);
    }
    // fanlight
    pano('frente', a0 + 0.05, a1 - 0.05, yF, y1, 0.05, 'vidrio', VID);
    const r = Math.min(0.31, (a1 - a0) * 0.31), g = 0.045, N = 8, zb = 0.035;
    const pt = (rad, t) => [c - rad * Math.cos(t), yF + rad * Math.sin(t), zb];
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
      cuad(pt(r, t0), pt(r, t1), pt(r + g, t1), pt(r + g, t0), 'metal', OLIVA);
    }
    const hw = (a1 - a0) / 2 - 0.05, hh = y1 - yF;
    for (const t of [Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75]) {
      const L = Math.min(hw / Math.max(0.001, Math.abs(Math.cos(t))), hh / Math.sin(t));
      const s = pt(r, t), e = pt(L, t), dx = Math.sin(t) * 0.018, dy = Math.cos(t) * 0.018;
      cuad([s[0] - dx, s[1] - dy, zb], [e[0] - dx, e[1] - dy, zb], [e[0] + dx, e[1] + dy, zb], [s[0] + dx, s[1] + dy, zb], 'metal', OLIVA);
    }
    caja(a0 + 0.03, a1 - 0.03, yF - 0.03, yF + 0.01, 0.03, z, 'metal', OLIVA);
    // leaf edges
    caja(a0, a0 + 0.035, y0, 2.6, 0.02, z, 'metal', OLIVA);
    caja(a1 - 0.035, a1, y0, 2.6, 0.02, z, 'metal', OLIVA);
  }
  hoja(0.48, 1.175, 0.13);
  hoja(1.175, 1.87, 0.13);
  for (let i = 0; i < 3; i++) hoja(3.4 + 1.35 * i, 3.4 + 1.35 * (i + 1), 0.23);
  // locks and handles
  caja(1.19, 1.23, 1.05, 1.2, -0.01, 0.02, 'metal', 0xb09a5a);
  caja(4.76, 4.8, 1.05, 1.2, -0.01, 0.02, 'metal', 0xb09a5a);

  // narrow barred entrance
  pano('frente', 2.25, 3.05, 0, 2.6, 0.11, 'liso', OSC);
  caja(2.25, 3.05, 0, 0.1, 0.02, F, 'concreto', 0x8d8a83);
  for (let i = 0; i <= 7; i++) {
    const x = 2.25 + i * (0.8 - 0.03) / 7;
    caja(x, x + 0.03, 0.1, 2.6, 0.03, 0.06, 'metal', OLIVA);
  }
  for (const y of [0.1, 0.9, 1.7, 2.35, 2.56]) caja(2.25, 3.05, y, y + 0.04, 0.025, 0.07, 'metal', OLIVA);
  aviso('frente', 2.5, 2.8, 2.42, 2.55, 0.015, '10-5', { fondo: 0x2f4148, tinta: 0xe8e8e0 });
  caja(2.5, 2.8, 2.41, 2.56, 0.02, 0.04, 'metal', 0x2f4148);

  // posters
  aviso('frente', 0.98, 1.4, 1.3, 1.7, 0.012, 'VOTA', { fondo: 0xc22f35, tinta: 0xffffff });
  aviso('frente', 4.8, 5.45, 1.38, 1.83, 0.012, 'VOTA', { fondo: 0xc22f35, tinta: 0xffffff });
  aviso('frente', 5.6, 6.3, 1.22, 1.86, 0.012, 'SE ARRIENDA', { fondo: 0xe9e6e2, tinta: 0xc4342f });

  // vent on the band, doorbell, security camera
  caja(2.42, 2.66, 2.7, 2.86, -0.06, -0.05, 'metal', 0x3a2a27);
  caja(3.2, 3.26, 1.6, 1.72, -0.02, 0, 'liso', 0xd8c8a8);
  caja(5.2, 5.36, 3.2, 3.38, -0.1, 0, 'liso', 0xc9c7c0);
  caja(5.24, 5.3, 3.38, 3.44, -0.08, 0, 'liso', 0xd8d8d4);
  caja(5.16, 5.38, 3.43, 3.51, -0.2, 0, 'liso', 0xe6e6e2);
  caja(0.2, 0.3, 3.15, 3.25, -0.12, 0, 'liso', 0xdcdcd8);

  // ---------- Party walls: faint slab lines ----------
  for (const y of [2.75, 5.5, 8.25, 10.95]) {
    pano('der', 0.2, B - 0.05, y, y + 0.2, W, 'concreto', 0x969895);
    pano('izq', 0.2, B - 0.05, y, y + 0.2, 0, 'concreto', 0x969895);
  }

  // ---------- Back facade ----------
  for (const [s, t] of pisos) {
    const o = { vidrio: VID, marco: OLIVA, grosor: 0.05, saliente: 0.05 };
    ventana('fondo', 0.9, 2.7, s, t, B, { ...o, nx: 3, ny: 2 });
    ventana('fondo', 3.7, 4.3, s + 0.7, t, B, o);
    ventana('fondo', 5.3, 7.1, s, t, B, { ...o, nx: 3, ny: 2 });
  }
  ventana('fondo', 0.9, 2.7, 1.0, 2.3, B, { vidrio: VID, marco: OLIVA, saliente: 0.05, nx: 3, ny: 2 });
  caja(5.6, 6.5, 0, 2.15, B, B + 0.05, 'metal', OLIVA);
}

export const medidas = { ancho: 23.5, fondo: 9.0, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb9a988, CREMA2 = 0xc9bb9c, BANDA = 0x9c8e72, BLANCO = 0xdcdcd8;
  const MARCO = 0xd9d6cb, VID = 0x2f3a40, CORT = 0x6f716c, MARRON = 0x7b4a33, MARR2 = 0x4f2d20;
  const HIERRO = 0x4a3029, LOSA = 0x7d7c76, TEJA = 0x85827a;

  // ---------- Two side wings: recessed ground floor, projecting upper floor ----------
  const alas = [[0.12, 9.18], [13.82, 23.38]];
  alas.forEach(([a, b], k) => {
    const w = b - a;
    caja(a, b, 0, 2.8, 0.85, 8.95, 'concreto', CREMA);
    caja(a, b, 2.8, 5.95, 0.15, 8.95, 'concreto', CREMA);
    // side fins that carry the overhang
    caja(a, a + 0.22, 0, 2.8, 0.15, 0.86, 'concreto', CREMA);
    caja(b - 0.22, b, 0, 2.8, 0.15, 0.86, 'concreto', CREMA);
    // spandrel, slab edge and base
    caja(a, b, 2.8, 3.62, 0.09, 0.16, 'liso', CREMA2);
    caja(a, b, 2.72, 2.84, 0.06, 0.16, 'concreto', BANDA);
    caja(a, b, 3.6, 3.7, 0.04, 0.16, 'concreto', BANDA);
    caja(a + 0.22, b - 0.22, 0, 0.35, 0.8, 0.86, 'concreto', LOSA);

    // parapet and coping
    caja(a, b, 5.95, 6.35, 0.15, 0.33, 'concreto', CREMA2);
    caja(a, b, 5.95, 6.35, 8.77, 8.95, 'concreto', CREMA);
    caja(a, a + 0.18, 5.95, 6.35, 0.33, 8.77, 'concreto', CREMA);
    caja(b - 0.18, b, 5.95, 6.35, 0.33, 8.77, 'concreto', CREMA);
    caja(a, b, 6.35, 6.45, 0.05, 0.37, 'concreto', BANDA);
    caja(a, b, 5.62, 5.74, 0.06, 0.16, 'concreto', BANDA);
    techo(a + 0.18, b - 0.18, 0.33, 8.77, 5.97, 'concreto', TEJA);

    // upper floor: broad panes alternating with narrow side lights
    const u = (w - 0.7) / 3;
    for (let i = 0; i < 3; i++) {
      const x = a + 0.35 + i * u;
      ventana('frente', x + 0.06, x + 0.56, 3.72, 5.56, 0.15, {vidrio: VID, marco: MARCO, grosor: 0.07});
      ventana('frente', x + 0.64, x + u - 0.06, 3.72, 5.56, 0.15, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 2});
    }

    // ground floor: large curtained window with transoms, plus door
    const vx0 = a + 0.6, vx1 = b - 2.1;
    const n = 4, vw = (vx1 - vx0) / n;
    for (let i = 0; i < n; i++) {
      const x = vx0 + i * vw;
      ventana('frente', x, x + vw, 0.6, 2.12, 0.85, {vidrio: CORT, marco: MARCO, grosor: 0.06});
      ventana('frente', x, x + vw, 2.12, 2.6, 0.85, {vidrio: VID, marco: MARCO, grosor: 0.06});
    }
    caja(vx0 - 0.05, vx1 + 0.05, 0.5, 0.6, 0.74, 0.86, 'concreto', BANDA);
    caja(b - 1.65, b - 0.6, 0, 2.3, 0.78, 0.86, 'liso', MARCO);
    caja(b - 1.57, b - 0.68, 0.04, 2.22, 0.74, 0.79, 'liso', BLANCO);
    caja(b - 0.82, b - 0.77, 0.95, 1.2, 0.7, 0.75, 'metal', 0x55534e);
    pano('frente', b - 0.52, b - 0.28, 1.6, 1.8, 0.83, 'liso', 0x2b2a28);

    // back elevation
    rejilla(a + 0.4, b - 0.4, 3.3, 5.6, 3, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0 + 0.5, y1 - 0.2, 8.95, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
    }, {margenX: 0.5, margenY: 0});
    rejilla(a + 0.4, b - 0.4, 0.4, 2.7, 3, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0 + 0.6, y1 - 0.3, 8.95, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
    }, {margenX: 0.5, margenY: 0});

    // windows towards the central recess
    const cara = k === 0 ? 'der' : 'izq', p = k === 0 ? b : a;
    ventana(cara, 1.5, 3.5, 3.72, 5.4, p, {vidrio: VID, marco: MARCO, nx: 2});
    ventana(cara, 1.8, 3.4, 1.0, 2.3, p, {vidrio: VID, marco: MARCO, nx: 2});
  });

  // ---------- Central recessed body with white wall and wooden gate ----------
  const n0 = 9.18, n1 = 13.82, zf = 5.3;
  caja(n0, n1, 0, 3.0, zf, 8.95, 'concreto', BLANCO);
  caja(n0, n1, 3.0, 5.85, 6.7, 8.95, 'concreto', CREMA);
  caja(n0, n1, 5.85, 6.2, 6.7, 6.88, 'concreto', CREMA2);
  caja(n0, n1, 5.85, 6.2, 8.77, 8.95, 'concreto', CREMA);
  caja(n0, n1, 6.2, 6.3, 6.62, 6.92, 'concreto', BANDA);
  techo(n0, n1, 6.88, 8.77, 5.87, 'concreto', TEJA);
  techo(n0, n1, zf, 6.7, 3.02, 'concreto', LOSA);
  caja(n0 + 0.02, n1 - 0.02, 3.0, 3.09, 5.22, 5.55, 'concreto', LOSA);
  ventana('frente', 9.7, 11.3, 3.75, 5.4, 6.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 11.7, 13.3, 3.75, 5.4, 6.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 10.2, 12.8, 3.8, 5.4, 8.95, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04});
  caja(11.0, 12.0, 0, 2.2, 8.93, 8.98, 'metal', MARR2);

  // spiked iron railing on the wall
  const zr = 5.38;
  caja(n0, n1, 3.18, 3.22, zr - 0.02, zr + 0.02, 'metal', HIERRO);
  caja(n0, n1, 4.08, 4.12, zr - 0.02, zr + 0.02, 'metal', HIERRO);
  for (let i = 0; i < 23; i++) {
    const x = n0 + 0.12 + i * 0.2;
    caja(x - 0.012, x + 0.012, 3.05, 4.25, zr - 0.012, zr + 0.012, 'metal', HIERRO);
    cuad([x - 0.015, 4.24, zr], [x + 0.015, 4.24, zr], [x + 0.035, 4.4, zr - 0.05], [x + 0.03, 4.4, zr - 0.05], 'metal', HIERRO);
  }

  // brown gate: frame, glazed top light and diagonal boards
  const d0 = 9.4, d1 = 12.0, dt = 2.55;
  caja(d0, d1, dt - 0.16, dt, 5.22, 5.31, 'liso', MARR2);
  caja(d0, d0 + 0.13, 0, dt - 0.16, 5.22, 5.31, 'liso', MARR2);
  caja(d1 - 0.13, d1, 0, dt - 0.16, 5.22, 5.31, 'liso', MARR2);
  const mid = (d0 + d1) / 2;
  const hojas = [[d0 + 0.13, mid - 0.01], [mid + 0.01, d1 - 0.13]];
  hojas.forEach(([h0, h1]) => {
    caja(h0, h1, 0.03, dt - 0.16, 5.26, 5.31, 'liso', MARRON);
    const a = h0 + 0.12, b = h1 - 0.12;
    ventana('frente', a, b, 1.95, 2.25, 5.26, {vidrio: 0x3a3f38, marco: MARRON, grosor: 0.04, saliente: 0.03});
    const y0 = 0.2, y1 = 1.78;
    pano('frente', a, b, y0, y1, 5.25, 'vidrio', 0x2a2623);
    const cl = v => Math.min(y1, Math.max(y0, v));
    const paso = 0.42, an = 0.24, m = 0.8;
    for (let c = y0 - 1.26; c < y1; c += paso) {
      const f = x => c + m * (x - a);
      const cortes = [a, b];
      [y0 - c, y1 - c, y0 - c - an, y1 - c - an].forEach(v => {
        const x = a + v / m;
        if (x > a + 0.005 && x < b - 0.005) cortes.push(x);
      });
      cortes.sort((p, q) => p - q);
      for (let i = 0; i < cortes.length - 1; i++) {
        const s = cortes[i], t = cortes[i + 1];
        if (t - s < 0.005) continue;
        const xm = (s + t) / 2;
        if (cl(f(xm) + an) - cl(f(xm)) < 0.004) continue;
        cuad([s, cl(f(s)), 5.235], [t, cl(f(t)), 5.235], [t, cl(f(t) + an), 5.235], [s, cl(f(s) + an), 5.235], 'liso', MARRON);
      }
    }
  });
  caja(mid + 0.05, mid + 0.09, 0.95, 1.2, 5.2, 5.27, 'metal', 0x2b2522);
}

export const medidas = { ancho: 89.3, fondo: 11.9, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa66a4b, LAD2 = 0x935a40, TEJA = 0x9a4b41, TEJA2 = 0x7d3a33, CAN = 0x6f6c5f, BANDA = 0x7b7a6c;
  const MARCO = 0xdfddd7, VID = 0x3b464e, CORT = 0xaeb3b3, TOLDO = 0x8f4238, TOLDO2 = 0x6d3029, CLARA = 0xc4c3b0;
  const ZB = 11.3;

  // ---- volume with gabled roof: front eave (zf,yf), ridge (zr,yr), back eave (zb,yb)
  function nave(a, b, zf, yf, zr, yr, zb, yb, base) {
    const x0 = Math.min(a, b), x1 = Math.max(a, b);
    caja(x0, x1, base, yf, zf, zb, 'ladrillo', LAD);
    if (yb > yf) pano('fondo', x0, x1, yf, yb, zb, 'ladrillo', LAD);
    for (const x of [x0, x1])
      cuad([x, yf, zf], [x, yr, zr], [x, yb, zb], [x, yf, zb], 'ladrillo', LAD);
    cuad([x0, yf, zf], [x1, yf, zf], [x1, yr, zr], [x0, yr, zr], 'concreto', TEJA);
    cuad([x0, yr, zr], [x1, yr, zr], [x1, yb, zb], [x0, yb, zb], 'concreto', TEJA);
    const n = Math.max(2, Math.round((x1 - x0) / 0.5));
    for (let i = 0; i < n; i++) {
      const x = x0 + (x1 - x0) * (i + 0.5) / n, w = 0.05, e = 0.03;
      cuad([x - w, yf + e, zf], [x + w, yf + e, zf], [x + w, yr + e, zr], [x - w, yr + e, zr], 'concreto', TEJA2);
      cuad([x - w, yr + e, zr], [x + w, yr + e, zr], [x + w, yb + e, zb], [x - w, yb + e, zb], 'concreto', TEJA2);
    }
    caja(x0, x1, yr - 0.08, yr + 0.1, zr - 0.12, zr + 0.12, 'concreto', TEJA2);
    caja(x0, x1, yf - 0.38, yf + 0.06, zf - 0.32, zf + 0.04, 'concreto', CAN);
    caja(x0, x1, yb - 0.3, yb + 0.04, zb - 0.04, zb + 0.15, 'concreto', CAN);
  }
  // translucent roof sheet lying on a front slope
  function claraboya(a, b, zf, yf, zr, yr, t0, t1) {
    const y = t => yf + (yr - yf) * t + 0.05, z = t => zf + (zr - zf) * t;
    cuad([a, y(t0), z(t0)], [b, y(t0), z(t0)], [b, y(t1), z(t1)], [a, y(t1), z(t1)], 'liso', CLARA);
  }

  // ---- four mirrored half blocks. u = 0 at the low end, 22.275 at the block axis
  const mitades = [
    { f: u => u, dir: 1, ext: true, u0: 1.7, uc: 3.1 },
    { f: u => 44.55 - u, dir: -1, ext: false, u0: 0, uc: 2.6 },
    { f: u => 44.55 + u, dir: 1, ext: false, u0: 0, uc: 2.6 },
    { f: u => 89.1 - u, dir: -1, ext: true, u0: 0, uc: 2.6 }
  ];
  mitades.forEach((m, k) => {
    const f = m.f;
    const S = (a, b) => { const p = f(a), q = f(b); return p < q ? [p, q] : [q, p]; };
    const V = (a, b, y0, y1, z, o) => { const s = S(a, b); ventana('frente', s[0], s[1], y0, y1, z, Object.assign({ vidrio: VID, marco: MARCO }, o || {})); };
    const zB = m.ext ? 0.7 : 0.1, zL = m.ext ? 1.0 : 0.5, zR = m.ext ? 1.5 : 1.4;
    const yR = 9.2 + 0.74 * (zR - zL);

    // low section: recessed part and stepped part
    nave(f(m.u0), f(m.uc), zR, yR, 6.2, 13.3, 10, 10.5, 0);
    nave(f(m.uc), f(5), zL, 9.2, 6.2, 13.3, 10, 10.5, 0);
    const wa = k === 0 ? 1.85 : 0.7, wb = k === 0 ? 2.95 : 1.8;
    V(wa, wb, 7.45, 8.7, zR, { nx: 2 });
    V(wa, wb, 5.1, 6.4, zR, { nx: 2, vidrio: CORT });
    V(m.uc + 0.6, m.uc + 1.6, 8.15, 8.55, zL);
    V(m.uc + 0.6, m.uc + 1.6, 5.75, 6.2, zL);
    let c = S(m.uc + 0.1, m.uc + 1.6);
    claraboya(c[0], c[1], zL, 9.2, 6.2, 13.3, 0.55, 0.8);

    // tall projecting section
    nave(f(5), f(9.95), zB, 12, 6.6, 16.8, ZB, 13.3, 0);
    [[10.0, 11.1, 10.45], [7.5, 8.7, 8.0], [5.15, 6.35, 5.6]].forEach((h, j) => {
      V(5.75, 6.7, h[0], h[1], zB, { nx: 2, vidrio: j === 2 ? CORT : VID });
      V(7.7, 9.4, h[2], h[1], zB, { nx: 3 });
    });
    // narrow window high in the gable over the low roof
    ventana(m.dir > 0 ? 'izq' : 'der', 6.3, 6.85, 14.1, 15.6, f(5), { vidrio: VID, marco: MARCO, ny: 2 });
    // brick stub on the roof
    c = S(5.5, 6.4);
    caja(c[0], c[1], 13.6, 15.9, 3.9, 4.9, 'ladrillo', LAD2);
    // roof terrace / dormer
    c = S(7.5, 9.6);
    if (k === 1) {
      caja(c[0], c[1], 12.4, 12.95, 1.2, 3.4, 'concreto', TEJA2);
      caja(c[0] + 0.04, c[1] - 0.04, 12.95, 14.3, 1.26, 3.4, 'vidrio', 0x4d453f);
      ventana('frente', c[0], c[1], 12.95, 14.35, 1.26, { vidrio: 0x4d453f, marco: 0x4a3830, nx: 3 });
      caja(c[0], c[1], 14.28, 14.38, 1.2, 3.5, 'metal', 0x4a3830);
    } else {
      caja(c[0], c[1], 12.5, 13.95, 1.9, 3.6, 'ladrillo', LAD);
      ventana('frente', c[0] + 0.15, c[1] - 0.15, 13.4, 13.85, 1.9, { vidrio: VID, marco: MARCO, nx: 2 });
      caja(c[0] - 0.08, c[1] + 0.08, 13.92, 14.06, 1.75, 3.7, 'concreto', TEJA);
    }

    // recessed bay with the large windows
    const zV = 2.1;
    c = S(9.95, 16.1);
    caja(c[0], c[1], 0, 11.9, zV, ZB, 'ladrillo', LAD);
    c = S(9.95, 15.2);
    [[4.95, 5.1], [6.45, 6.8], [8.75, 9.3], [11.1, 11.5]].forEach(h => caja(c[0], c[1], h[0], h[1], zV - 0.06, zV + 0.05, 'concreto', BANDA));
    caja(c[0], c[1], 11.5, 11.95, zV - 0.4, zV + 0.05, 'concreto', CAN);
    cuad([c[0], 11.93, zV - 0.3], [c[1], 11.93, zV - 0.3], [c[1], 12.65, 3.02], [c[0], 12.65, 3.02], 'concreto', TEJA);
    const nr = 10;
    for (let i = 0; i < nr; i++) {
      const x = c[0] + (c[1] - c[0]) * (i + 0.5) / nr;
      cuad([x - 0.05, 11.96, zV - 0.3], [x + 0.05, 11.96, zV - 0.3], [x + 0.05, 12.68, 3.0], [x - 0.05, 12.68, 3.0], 'concreto', TEJA2);
    }
    const conGaleria = k < 3;
    const pisos = conGaleria ? [[6.8, 8.75], [9.3, 11.1]] : [[5.1, 6.45], [6.8, 8.75], [9.3, 11.1]];
    pisos.forEach((h, j) => {
      V(10.1, 12.15, h[0], h[1], zV, { vidrio: (j + k) % 2 ? CORT : 0x858c8e, nx: j % 2 ? 1 : 2 });
      V(12.5, 14.95, h[0], h[1], zV, { vidrio: (j + k) % 2 ? 0x5a656b : 0x8e9596, nx: 3 });
      if (h[0] > 6) {
        const r = S(13.4, 14.9);
        baranda('frente', r[0], r[1], h[0] + 0.02, zV - 0.1, { alto: 0.85, color: MARCO, cada: 0.17 });
      }
    });
    // set-back top storey
    nave(f(9.95), f(16.7), 3.0, 13.4, 6.6, 16.8, ZB, 13.3, 11.85);
    V(14.2, 14.95, 12.7, 13.02, 3.0, { grosor: 0.05 });
    c = S(12.3, 14.2);
    claraboya(c[0], c[1], 3.0, 13.4, 6.6, 16.8, 0.3, 0.62);
    // big brick chimney
    c = S(15.2, 16.1);
    caja(c[0], c[1], 4.9, 15.2, 1.2, 3.1, 'ladrillo', LAD);
    caja(c[0] - 0.05, c[1] + 0.05, 15.05, 15.28, 1.15, 3.15, 'ladrillo', LAD2);

    // central section: ridge steps down towards the block axis
    nave(f(16.1), f(19.3), 1.75, 11.9, 7.2, 15.94, ZB, 12.9, 0);
    nave(f(19.3), f(22.275), 1.75, 11.9, 6.6, 15.5, ZB, 12.0, 0);
    V(17.55, 18.65, 10.05, 11.25, 1.75, { nx: 2, vidrio: k % 2 ? VID : CORT });
    V(19.95, 21.05, 10.05, 11.25, 1.75, { nx: 2, vidrio: k % 2 ? VID : CORT });
    V(17.55, 18.65, 6.85, 8.85, 1.75, { nx: 2, vidrio: k % 2 ? VID : CORT });
    V(19.95, 21.05, 7.6, 8.85, 1.75, { nx: 2, vidrio: k % 2 ? VID : CORT });
    c = S(17.55, 18.65);
    baranda('frente', c[0], c[1], 6.87, 1.65, { alto: 0.8, color: MARCO, cada: 0.16 });
    if (k >= 2) {
      V(19.95, 21.05, 5.15, 6.4, 1.75, { nx: 2 });
      if (k === 3) V(17.55, 18.65, 5.15, 6.4, 1.75, { nx: 2, vidrio: CORT });
    }
    if (k % 2) {
      c = S(20.6, 21.9);
      claraboya(c[0], c[1], 1.75, 11.9, 6.6, 15.5, 0.3, 0.6);
    }

    // back facade (inferred, same rhythm)
    [1.1, 5.2, 7.6, 10.0].forEach((y, j) => {
      [[6.6, 7.9], [11.4, 13.4], [17.4, 18.6], [20.1, 21.3]].forEach(w => {
        const s = S(w[0], w[1]);
        ventana('fondo', s[0], s[1], y, y + 1.25, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
      });
      if (j < 3) {
        const s = S(3.2, 4.4);
        ventana('fondo', s[0], s[1], y, y + 1.2, 10, { vidrio: VID, marco: MARCO, nx: 2 });
      }
    });
  });

  // ---- oblique party wall at the left end
  const yq = 9.57;
  cuad([1.7, 0, 1.5], [0.1, 0, 10], [0.1, yq, 10], [1.7, yq, 1.5], 'ladrillo', LAD);
  cuad([1.7, yq, 1.5], [0.815, 13.3, 6.2], [0.1, 10.5, 10], [0.1, yq, 10], 'ladrillo', LAD);
  cuad([1.7, yq, 1.5], [1.7, 11.435, 3.85], [1.7, 13.3, 6.2], [0.815, 13.3, 6.2], 'concreto', TEJA);
  cuad([0.815, 13.3, 6.2], [1.7, 13.3, 6.2], [1.7, 10.5, 10], [0.1, 10.5, 10], 'concreto', TEJA);
  pano('fondo', 0.1, 1.7, 0, 10.5, 10, 'ladrillo', LAD);

  // ---- ground floor volumes and slab over the shops
  const P1 = 0.68, P2 = 1.72, P3 = 0.08;
  caja(1.75, 9.95, 0, 4.72, P1, 3, 'ladrillo', LAD);
  caja(9.95, 34.6, 0, 4.72, P2, 3, 'ladrillo', LAD);
  caja(34.6, 54.5, 0, 4.72, P3, 3, 'ladrillo', LAD);
  caja(54.5, 79.15, 0, 4.72, P2, 3, 'ladrillo', LAD);
  caja(79.15, 89.1, 0, 4.72, P1, 3, 'ladrillo', LAD);
  caja(1.8, 89.1, 4.7, 4.95, 0.05, 2.2, 'concreto', 0x7d6a5e);

  // ---- continuous corrugated red awning
  const AX0 = 1.8, AX1 = 89.1, ay0 = 3.7, ay1 = 5.0, az0 = -1.1, az1 = 0.06;
  cuad([AX0, ay0, az0], [AX1, ay0, az0], [AX1, ay1, az1], [AX0, ay1, az1], 'metal', TOLDO);
  caja(AX0, AX1, 3.42, 3.72, az0 - 0.03, az0 + 0.03, 'metal', TOLDO);
  for (const x of [AX0, AX1])
    cuad([x, 3.42, az0], [x, ay0, az0], [x, ay1, az1], [x, 4.7, az1], 'metal', TOLDO2);
  const na = 218;
  for (let i = 0; i < na; i++) {
    const x = AX0 + (AX1 - AX0) * (i + 0.5) / na;
    cuad([x - 0.06, ay0 + 0.02, az0 - 0.02], [x + 0.06, ay0 + 0.02, az0 - 0.02], [x + 0.06, ay1 + 0.02, az1 - 0.02], [x - 0.06, ay1 + 0.02, az1 - 0.02], 'metal', TOLDO2);
  }

  // ---- glazed first-floor gallery above the awning
  function galeria(x0, x1, n) {
    caja(x0, x1, 4.94, 6.35, 0.6, 2.12, 'vidrio', 0x77736f);
    caja(x0, x1, 4.94, 5.08, 0.53, 0.65, 'metal', MARCO);
    caja(x0, x1, 6.33, 6.43, 0.5, 2.12, 'metal', 0xc9c8c2);
    rejilla(x0, x1, 5.06, 6.35, n, 1, (a0, a1, y0, y1) =>
      ventana('frente', a0, a1, y0, y1, 0.6, { vidrio: 0x8b8783, marco: MARCO, nx: 2 }), { margenX: 0.02, margenY: 0 });
  }
  galeria(9.98, 34.56, 9);
  galeria(54.54, 64.4, 4);

  // ---- shopfronts
  function letrero(x0, x1, p, txt, bg, ink) {
    caja(x0, x1, 2.78, 3.5, p - 0.1, p + 0.02, 'liso', bg);
    if (txt) aviso('frente', x0 + 0.05, x1 - 0.05, 2.82, 3.46, p - 0.12, txt, { fondo: bg, tinta: ink });
  }
  function vitrina(x0, x1, p, nx) {
    caja(x0, x1, 0, 0.5, p - 0.05, p + 0.02, 'ladrillo', LAD2);
    ventana('frente', x0, x1, 0.5, 2.65, p, { vidrio: 0x46525a, marco: MARCO, nx: nx || 3 });
  }
  function puerta(x0, x1, p, col) {
    ventana('frente', x0, x1, 0.02, 2.6, p, { vidrio: 0x23282b, marco: col || MARCO, nx: 2, ny: 3 });
  }
  function cortina(x0, x1, p) {
    caja(x0, x1, 0, 2.72, p - 0.05, p + 0.02, 'metal', 0xe2e2df);
    for (let i = 1; i < 12; i++) pano('frente', x0, x1, i * 0.22, i * 0.22 + 0.03, p - 0.06, 'metal', 0xb5b5b2);
  }
  function ventanitas(x, p) {
    for (const d of [0, 0.95]) ventana('frente', x + d, x + d + 0.55, 1.75, 2.45, p, { vidrio: VID, marco: 0xbdb9b0 });
  }

  // left end
  vitrina(2.1, 5.0, P1, 4); puerta(5.2, 6.5, P1, 0x4b4b48);
  letrero(2.1, 5.6, P1, 'REAL FRUVER', 0x2f4d45, 0xe8e6d8);
  vitrina(6.7, 9.7, P1, 4);
  letrero(6.0, 9.7, P1, 'LA PAPELERIA', 0x2c5a43, 0xf0efe6);
  // first block
  ventanitas(10.2, P2);
  vitrina(11.7, 15.2, P2, 3); puerta(15.4, 16.4, P2);
  letrero(11.6, 16.5, P2, 'MARANTA', 0x3f8a3a, 0x15301a);
  puerta(17.1, 18.0, P2);
  cortina(18.2, 21.8, P2);
  vitrina(22.2, 24.0, P2, 4); puerta(24.1, 25.0, P2, 0x4b4b48);
  letrero(22.2, 25.0, P2, '', 0x2d5a38, 0xffffff);
  puerta(25.3, 26.3, P2, 0x5a3a2a); vitrina(26.4, 27.5, P2, 2);
  letrero(25.2, 27.6, P2, 'El Caldero', 0x4a2a22, 0xe9c98a);
  caja(27.62, 27.98, 0.4, 2.75, P2 - 0.08, P2 + 0.02, 'liso', 0xb5381f);
  puerta(28.2, 29.1, P2); vitrina(29.2, 32.6, P2, 5);
  letrero(28.1, 32.7, P2, 'LAVASECO EXPRESS', 0xd9d6c8, 0x2a2a2a);
  ventanitas(33.0, P2);
  // centre
  puerta(35.0, 36.1, P3, 0xd0cec6);
  vitrina(36.4, 38.6, P3, 3); puerta(38.7, 39.8, P3, 0x4b4b48);
  letrero(36.4, 39.9, P3, 'DELIKATESSEN', 0x2a2322, 0xe8dcc0);
  puerta(40.3, 41.2, P3); cortina(41.3, 44.1, P3);
  letrero(40.3, 44.2, P3, 'LA MARIA', 0x24406e, 0xf2f2f2);
  puerta(44.7, 45.8, P3, 0x4b4b48); vitrina(46.0, 48.4, P3, 3);
  letrero(44.7, 48.4, P3, '', 0x4a3a30, 0xffffff);
  vitrina(48.9, 51.6, P3, 3); puerta(51.8, 52.8, P3);
  letrero(48.9, 52.9, P3, '', 0x2b2b2d, 0xffffff);
  puerta(53.2, 54.1, P3, 0xd0cec6);
  // second block
  ventanitas(54.9, P2);
  vitrina(56.6, 59.8, P2, 4); puerta(60.0, 61.0, P2);
  letrero(56.6, 61.0, P2, '', 0xd8d5ca, 0x333333);
  vitrina(61.6, 64.4, P2, 3); puerta(64.6, 65.5, P2, 0x4b4b48);
  letrero(61.6, 65.6, P2, '', 0x23589a, 0xffffff);
  vitrina(66.1, 68.6, P2, 3); puerta(68.8, 69.8, P2);
  letrero(66.1, 69.9, P2, '', 0x2a4a8a, 0xffffff);
  cortina(70.4, 73.4, P2);
  letrero(70.4, 73.4, P2, '', 0xdad8cf, 0x333333);
  vitrina(73.8, 76.8, P2, 3);
  letrero(73.8, 76.8, P2, '', 0xcfc9b4, 0x333333);
  ventanitas(77.3, P2);
  // right end
  puerta(79.6, 81.2, P1, 0x4b4b48);
  letrero(79.5, 82.0, P1, '', 0xb98a3a, 0x3a1d12);
  vitrina(82.2, 85.3, P1, 3);
  vitrina(85.6, 88.7, P1, 3);
  letrero(82.2, 88.7, P1, '', 0x8a5a34, 0xffffff);
}

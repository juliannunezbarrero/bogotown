export const medidas = { ancho: 6.0, fondo: 16.3, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x65483f, LAD2 = 0x70503f, TEJA = 0x8a4c3c, TEJA2 = 0x754034;
  const PIEDRA = [0x5d554c, 0x6b6258, 0x4d4741, 0x736859];
  const BLANCO = 0xe4e4df, PLATA = 0xc3c5c5, NEGRO = 0x17171a, G = 1.2;

  // ---------- street wall, pier and raised garden ----------
  caja(0, 6, 0, 2.8, 0, 0.3, 'ladrillo', LAD);
  caja(0, 1.0, 0, 2.95, -0.12, 0.32, 'ladrillo', LAD2);
  caja(0, 6, 0, G, 0.3, 16.3, 'concreto', 0x77736a);
  techo(0.2, 5.8, 0.3, 16.1, G + 0.02, 'liso', 0x5f7d38);

  // side and back boundary walls
  caja(0, 0.2, G, 2.7, 0.3, 16.3, 'ladrillo', LAD);
  caja(5.8, 6, G, 2.7, 0.3, 16.3, 'ladrillo', LAD);
  caja(0.2, 5.8, G, 2.9, 16.1, 16.3, 'liso', 0xd2d0c8);
  caja(0, 0.24, 2.7, 2.8, 0.3, 16.3, 'liso', TEJA2);
  caja(5.76, 6, 2.7, 2.8, 0.3, 16.3, 'liso', TEJA2);
  caja(0, 6, 2.9, 3.0, 16.06, 16.3, 'liso', TEJA2);

  // irregular stone footing
  let sx = 0;
  for (let i = 0; sx < 5.99; i++) {
    const w = 0.27 + ((i * 7) % 5) * 0.06;
    const e = Math.min(6, sx + w);
    const h = 0.3 + ((i * 11) % 7) * 0.045;
    const z = (sx < 1.0 ? -0.17 : -0.05) - ((i * 5) % 3) * 0.02;
    caja(sx, Math.max(sx + 0.02, e - 0.02), 0, h, z, 0.05, 'concreto', PIEDRA[(i * 3) % 4]);
    sx = e;
  }

  // ---------- clay tile coping ----------
  function albardilla(x0, x1, yb, yt, zf, zr, zb) {
    caja(x0, x1, yb - 0.08, yb + 0.02, zf + 0.06, zb - 0.02, 'ladrillo', 0x553a32);
    caja(x0, x1, yb, yt - 0.02, zr - 0.05, zr + 0.05, 'liso', TEJA2);
    inclinado(x0, x1, yb, zf + 0.02, yt - 0.02, zr, 'liso', TEJA2);
    inclinado(x0, x1, yt - 0.02, zr, yb, zb, 'liso', TEJA2);
    const n = Math.round((x1 - x0) / 0.2), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d / 2, b = a + d;
      const c = [TEJA, 0x93563f, 0x7e4638][(i * 5 + (i >> 1)) % 3];
      cuad([a, yb - 0.03, zf], [m, yb + 0.05, zf - 0.03], [m, yt + 0.04, zr - 0.02], [a, yt - 0.02, zr], 'liso', c);
      cuad([m, yb + 0.05, zf - 0.03], [b, yb - 0.03, zf], [b, yt - 0.02, zr], [m, yt + 0.04, zr - 0.02], 'liso', c);
      cuad([a, yb - 0.03, zf], [b, yb - 0.03, zf], [m, yb + 0.05, zf - 0.03], [m, yb + 0.05, zf - 0.03], 'liso', 0x4b2c26);
    }
    caja(x0, x1, yt - 0.03, yt + 0.05, zr - 0.07, zr + 0.07, 'liso', 0x9a5c48);
  }
  albardilla(1.0, 6, 2.82, 3.35, -0.14, 0.15, 0.42);
  albardilla(0, 1.0, 2.97, 3.52, -0.28, 0.12, 0.44);

  // ---------- graffiti ----------
  function trazo(x0, y0, x1, y1, w, z, col) {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / l * w / 2, uy = dy / l * w / 2;
    const ax = x0 - ux * 0.7, ay = y0 - uy * 0.7, bx = x1 + ux * 0.7, by = y1 + uy * 0.7;
    cuad([ax + uy, ay - ux, z], [bx + uy, by - ux, z], [bx - uy, by + ux, z], [ax - uy, ay + ux, z], 'liso', col);
  }
  function linea(pts, w, z, col) {
    for (let i = 0; i + 1 < pts.length; i++) {
      trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z - i * 0.0008, col);
    }
  }
  const letras = [
    [[2.65, 2.1], [2.25, 2.25], [1.87, 1.9], [1.85, 1.25], [2.15, 0.95], [2.6, 1.05], [2.62, 1.45], [2.3, 1.5]],
    [[2.98, 0.97], [3.2, 1.6], [3.42, 2.2], [3.62, 1.6], [3.8, 0.97]],
    [[3.15, 1.38], [3.65, 1.38]],
    [[4.72, 2.12], [4.35, 2.22], [4.13, 1.9], [4.4, 1.6], [4.72, 1.38], [4.6, 1.02], [4.12, 0.98]],
    [[4.98, 2.15], [5.72, 2.15]],
    [[5.35, 2.1], [5.33, 0.98]]
  ];
  for (const l of letras) linea(l, 0.43, -0.012, NEGRO);
  for (const l of letras) linea(l, 0.3, -0.026, PLATA);
  // highlights inside the letters
  for (const l of letras) {
    trazo(l[0][0] + 0.03, l[0][1] + 0.05, l[1][0] + 0.03, l[1][1] + 0.05, 0.05, -0.036, 0xeeeeec);
  }
  // purple tags on the pier
  const MOR = 0x8d4a86;
  linea([[0.22, 1.75], [0.24, 2.2], [0.42, 1.78], [0.45, 2.25]], 0.045, -0.13, MOR);
  linea([[0.56, 1.85], [0.6, 2.18], [0.78, 2.12], [0.74, 1.8], [0.56, 1.85]], 0.045, -0.13, MOR);
  linea([[0.2, 1.5], [0.35, 1.15], [0.5, 1.52]], 0.045, -0.13, MOR);
  linea([[0.62, 1.5], [0.6, 1.12], [0.82, 1.16]], 0.045, -0.13, MOR);

  // faded white LABRAT tag, following the slope of the coping
  function tag(x, pts) {
    const P = (q, dx, dy) => {
      const f = 0.2 + (q[1] + dy) * 0.6;
      return [x + q[0] * 0.2 + dx, 2.82 + 0.53 * f, -0.14 + 0.29 * f - 0.055];
    };
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1];
      const hor = Math.abs(b[0] - a[0]) * 0.6 > Math.abs(b[1] - a[1]);
      const dx = hor ? 0 : 0.016, dy = hor ? 0.05 : 0;
      cuad(P(a, -dx, -dy), P(b, -dx, -dy), P(b, dx, dy), P(a, dx, dy), 'liso', 0xc9b9b0);
    }
  }
  const A = [[0, 0], [0.5, 1], [1, 0]], AB = [[0.25, 0.4], [0.75, 0.4]];
  tag(1.5, [[0, 1], [0, 0], [0.9, 0]]);
  tag(1.78, A); tag(1.78, AB);
  tag(2.06, [[0, 0], [0, 1], [0.8, 0.8], [0, 0.5], [0.9, 0.2], [0, 0]]);
  tag(2.34, [[0, 0], [0, 1], [0.8, 0.8], [0, 0.5], [0.9, 0]]);
  tag(2.62, A); tag(2.62, AB);
  tag(2.9, [[0, 1], [1, 1]]); tag(2.9, [[0.5, 1], [0.5, 0]]);

  // ---------- electric fence and razor coil ----------
  for (const x of [0.06, 2.0, 4.0, 5.94]) {
    caja(x - 0.02, x + 0.02, 3.2, 5.0, 0.18, 0.22, 'metal', 0x55585a);
  }
  for (let i = 0; i < 6; i++) {
    const y = 3.72 + i * 0.24;
    caja(0.04, 5.96, y, y + 0.012, 0.194, 0.206, 'metal', 0x8d9294);
  }
  const R = 0.2, yc = 3.55;
  for (let i = 0; i < 16; i++) {
    const cx = 0.3 + i * 0.355;
    for (let k = 0; k < 8; k++) {
      const t = k * Math.PI / 4, u = t + Math.PI / 4;
      const p = (q, r) => [cx + Math.cos(q) * r, yc + Math.sin(q) * r, 0.2];
      cuad(p(t, R), p(u, R), p(u, R - 0.012), p(t, R - 0.012), 'metal', 0x9a9d9e);
    }
  }
  caja(3.82, 4.4, 4.16, 4.44, 0.185, 0.215, 'liso', 0xe0a02c);
  aviso('frente', 3.84, 4.38, 4.18, 4.42, 0.178, 'PELIGRO', { fondo: 0xe0a02c, tinta: 0x2a2115 });

  // ---------- open carport with lean-to roof ----------
  const cx0 = 0.4, cx1 = 4.15, cz0 = 6.2, cz1 = 12.6;
  const yr = x => 3.95 + (x - cx0) / (cx1 - cx0) * 0.85;
  techo(cx0, cx1, cz0, cz1, G + 0.04, 'concreto', 0x8a857b);
  for (const z of [cz0 + 0.3, (cz0 + cz1) / 2, cz1 - 0.3]) {
    for (const x of [0.7, 3.85]) {
      caja(x - 0.05, x + 0.05, G, yr(x) - 0.02, z - 0.05, z + 0.05, 'metal', 0x2f2d2b);
    }
    cuad([cx0, yr(cx0) - 0.16, z], [cx1, yr(cx1) - 0.16, z], [cx1, yr(cx1), z], [cx0, yr(cx0), z], 'liso', 0x80603f);
  }
  // roof sheet, top and timber underside
  cuad([cx0, yr(cx0), cz0], [cx1, yr(cx1), cz0], [cx1, yr(cx1), cz1], [cx0, yr(cx0), cz1], 'liso', 0xa38459);
  cuad([cx0, yr(cx0) + 0.05, cz0], [cx1, yr(cx1) + 0.05, cz0], [cx1, yr(cx1) + 0.05, cz1], [cx0, yr(cx0) + 0.05, cz1], 'metal', 0x77756e);
  for (const z of [cz0, cz1]) {
    cuad([cx0, yr(cx0) - 0.08, z], [cx1, yr(cx1) - 0.08, z], [cx1, yr(cx1) + 0.06, z], [cx0, yr(cx0) + 0.06, z], 'liso', 0x4a443d);
  }
  caja(cx0 - 0.02, cx0 + 0.03, yr(cx0) - 0.08, yr(cx0) + 0.06, cz0, cz1, 'liso', 0x4a443d);
  caja(cx1 - 0.03, cx1 + 0.02, yr(cx1) - 0.08, yr(cx1) + 0.06, cz0, cz1, 'liso', 0x4a443d);
  // purlins and corrugation ribs
  for (let i = 1; i < 7; i++) {
    const x = cx0 + i * (cx1 - cx0) / 7;
    caja(x - 0.03, x + 0.03, yr(x) - 0.1, yr(x) + 0.01, cz0 + 0.02, cz1 - 0.02, 'liso', 0x8c6a43);
  }
  for (let i = 0; i <= 20; i++) {
    const z = cz0 + 0.04 + i * (cz1 - cz0 - 0.12) / 20;
    cuad([cx0, yr(cx0) + 0.075, z], [cx1, yr(cx1) + 0.075, z], [cx1, yr(cx1) + 0.045, z + 0.05], [cx0, yr(cx0) + 0.045, z + 0.05], 'metal', 0x918e85);
  }

  // ---------- glazed garden pavilion at the right ----------
  const kx0 = 4.3, kx1 = 5.78, kz0 = 2.2, kz1 = 5.8, kt = 4.2;
  caja(kx0, kx1, G, kt, kz0, kz1, 'liso', 0x343b42);
  caja(kx0 - 0.12, 5.9, kt, kt + 0.16, kz0 - 0.2, kz1 + 0.12, 'liso', 0xc9cbc8);
  techo(kx0 - 0.08, 5.86, kz0 - 0.16, kz1 + 0.08, kt + 0.17, 'concreto', 0x85857f);
  const op = { vidrio: 0x25313b, marco: BLANCO, grosor: 0.06 };
  ventana('frente', kx0 + 0.04, kx0 + 0.5, G + 0.05, kt - 0.06, kz0, { vidrio: 0x5d6e78, marco: BLANCO, grosor: 0.08, ny: 2 });
  ventana('frente', kx0 + 0.54, kx1 - 0.03, G + 0.35, kt - 0.06, kz0, { vidrio: 0x25313b, marco: BLANCO, grosor: 0.06, nx: 2 });
  for (let i = 0; i < 3; i++) {
    const a = kz0 + 0.1 + i * 1.15;
    ventana('izq', a, a + 1.08, G + 0.35, kt - 0.06, kx0, op);
  }
  ventana('der', kz0 + 0.3, kz1 - 0.3, 3.0, kt - 0.1, kx1, { vidrio: 0x25313b, marco: BLANCO, grosor: 0.06, nx: 3 });
  ventana('fondo', kx0 + 0.25, kx1 - 0.25, 2.4, kt - 0.2, kz1, op);
}

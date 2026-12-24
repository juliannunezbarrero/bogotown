export const medidas = { ancho: 10, fondo: 18.6, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a523f, LAD2 = 0x9c5f4a, LADO = 0x6f4233, CREMA = 0xcfc8ba;
  const MARCO = 0x35261f, VID = 0x4b4544, NEGRO = 0x25221f, GRIS = 0x8b8780;
  const B = 'ladrillo';

  // ---------- main volumes ----------
  caja(0, 3.9, 0, 7.1, 3.3, 14, B, LAD);
  caja(3.9, 9, 0, 7.1, 1.1, 14, B, LAD);
  caja(9, 10, 0, 7.45, 1.1, 14, B, LAD);
  // low rear volume
  caja(0, 10, 0, 3.4, 14, 18.6, B, LADO);
  techo(0.1, 9.9, 14.1, 18.5, 3.42, 'concreto', GRIS);
  // flat roofs
  techo(0.2, 3.9, 3.3, 13.8, 7.12, 'concreto', GRIS);
  techo(3.9, 9, 1.1, 13.8, 7.12, 'concreto', GRIS);
  // side, rear and dividing parapets
  caja(0, 0.2, 7.1, 7.55, 3.3, 14, B, LAD);
  caja(0.2, 9, 7.1, 7.45, 13.8, 14, B, LAD);
  caja(3.9, 4.1, 7.1, 7.6, 1.1, 14, B, LAD);

  // rounded corner of an opening: brick infill, curved reveal and trim ring
  function arco(xa, y0, R, dir, zf, zb) {
    const n = 10, cx = xa + dir * R, cy = y0 + R, e = 0.15;
    const pt = (r, i) => {
      const t = Math.PI / 2 * i / n;
      return [cx - dir * r * Math.cos(t), cy - r * Math.sin(t)];
    };
    for (let i = 0; i < n; i++) {
      const a = pt(R, i), b = pt(R, i + 1);
      const c = pt(R + e, i), d = pt(R + e, i + 1);
      cuad([a[0], y0 - 0.01, zf], [b[0], y0 - 0.01, zf], [b[0], b[1], zf], [a[0], a[1], zf], B, LAD);
      cuad([a[0], a[1], zf - 0.03], [b[0], b[1], zf - 0.03], [b[0], b[1], zb], [a[0], a[1], zb], B, LAD2);
      cuad([a[0], a[1], zf - 0.03], [b[0], b[1], zf - 0.03], [d[0], d[1], zf - 0.03], [c[0], c[1], zf - 0.03], B, LAD2);
      cuad([c[0], c[1], zf - 0.03], [d[0], d[1], zf - 0.03], [d[0], d[1], zf + 0.02], [c[0], c[1], zf + 0.02], B, LAD2);
    }
  }

  // ---------- left, set-back body ----------
  const zl = 2.64, zlw = 3.0;
  caja(0, 2.0, 4.1, 7.55, zl, 3.3, B, LAD);
  caja(2.0, 3.65, 4.1, 5.35, zl, 3.3, B, LAD);
  caja(2.0, 3.65, 6.8, 7.55, zl, 3.3, B, LAD);
  caja(3.65, 3.9, 4.1, 7.55, zl, 3.3, B, LAD);
  caja(2.0, 3.65, 5.35, 6.8, zlw, 3.3, B, LADO);
  ventana('frente', 2.0, 3.65, 5.35, 6.8, zlw, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  arco(2.0, 5.35, 1.15, 1, zl, zlw);
  caja(3.15, 3.65, 5.2, 5.35, zl - 0.03, zl, B, LAD2);
  caja(1.85, 2.0, 6.5, 6.8, zl - 0.03, zl, B, LAD2);
  caja(1.85, 3.9, 6.8, 6.93, zl - 0.03, zl, B, LAD2);
  // vertical brick joint and coping
  caja(1.3, 1.38, 4.1, 7.4, zl - 0.03, zl, B, LADO);
  caja(0, 3.9, 7.4, 7.6, zl - 0.03, 3.35, B, LAD2);
  // pale line under the overhang
  caja(1.5, 3.9, 4.02, 4.1, zl, 3.3, 'liso', CREMA);
  // ground floor: piers, brown canopy, entrance and grille gate
  caja(0, 0.15, 0, 4.1, 2.75, 3.3, B, LAD);
  caja(1.5, 1.9, 0, 4.02, 2.75, 3.3, B, LAD);
  inclinado(0.15, 1.5, 3.5, 2.64, 4.1, 2.95, 'metal', 0x54443b);
  caja(0.15, 1.5, 3.42, 3.5, 2.64, 3.3, 'metal', 0x54443b);
  pano('frente', 0.15, 1.5, 0, 3.42, 3.28, 'liso', NEGRO);
  caja(0.3, 1.35, 0, 2.5, 3.2, 3.3, 'metal', 0x3b2c25);
  ventana('frente', 0.3, 1.35, 2.6, 3.35, 3.27, {vidrio: 0x3a3b3b, marco: MARCO, nx: 2});
  ventana('frente', 1.95, 3.85, 2.65, 3.98, 3.27, {vidrio: 0x39332f, marco: MARCO, nx: 6, ny: 3});
  caja(1.95, 3.85, 0, 2.65, 3.2, 3.3, 'metal', 0x3b2c25);
  ventana('frente', 2.0, 2.85, 0.15, 2.55, 3.2, {vidrio: 0x4a4541, marco: MARCO, nx: 3, ny: 5});
  ventana('frente', 2.95, 3.8, 0.15, 2.55, 3.2, {vidrio: 0x8d9290, marco: 0xc9c9c2, nx: 3, ny: 5});

  // ---------- right, projecting body ----------
  const zr = 0.4, zrw = 0.82, zc = 1.1;
  caja(3.9, 5.5, 4.05, 7.55, zr, zc, B, LAD);
  caja(5.5, 8.7, 4.05, 5.4, zr, zc, B, LAD);
  caja(5.5, 8.7, 6.85, 7.55, zr, zc, B, LAD);
  caja(8.7, 9, 0, 7.55, zr, zc, B, LAD);
  caja(5.5, 8.7, 5.4, 6.85, zrw, zc, B, LADO);
  // upper window, rounded at lower left
  ventana('frente', 5.5, 8.7, 5.4, 6.85, zrw, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  arco(5.5, 5.4, 1.2, 1, zr, zrw);
  caja(6.7, 8.7, 5.25, 5.4, zr - 0.03, zr, B, LAD2);
  caja(5.35, 5.5, 6.6, 6.85, zr - 0.03, zr, B, LAD2);
  caja(5.35, 8.85, 6.85, 6.98, zr - 0.03, zr, B, LAD2);
  // lower window, rounded at lower right
  caja(3.9, 4.7, 0, 4.05, zr, zc, B, LAD);
  caja(4.7, 8.7, 2.3, 2.65, zr, zc, B, LAD);
  ventana('frente', 4.7, 8.7, 2.65, 4.05, zc, {vidrio: 0x443a38, marco: 0x5a3027, nx: 5, ny: 1});
  arco(8.7, 2.65, 1.2, -1, zr, zc);
  caja(4.7, 7.5, 2.5, 2.65, zr - 0.03, zr, B, LAD2);
  caja(8.7, 8.85, 3.85, 4.05, zr - 0.03, zr, B, LAD2);
  // semi-basement: cream band, posts, dark openings
  caja(4.7, 8.7, 1.4, 2.3, zr + 0.1, zc, 'liso', CREMA);
  caja(4.7, 4.95, 0, 1.4, zr + 0.1, zc, 'liso', CREMA);
  caja(6.55, 6.85, 0, 1.4, zr + 0.1, zc, 'liso', CREMA);
  caja(8.45, 8.7, 0, 1.4, zr + 0.1, zc, 'liso', CREMA);
  ventana('frente', 4.95, 6.55, 0.05, 1.4, zc, {vidrio: 0x33302e, marco: NEGRO, nx: 4, ny: 2});
  ventana('frente', 6.85, 8.45, 0.05, 1.4, zc, {vidrio: 0x33302e, marco: NEGRO, nx: 4, ny: 2});
  // coping with clay tile ends
  caja(3.9, 9, 7.42, 7.55, zr - 0.04, zr, B, LAD2);
  caja(3.9, 9, 7.55, 7.6, zr - 0.04, zc + 0.05, B, LAD2);
  for (let i = 0; i < 22; i++) {
    const x = 4.0 + i * 0.225;
    caja(x, x + 0.15, 7.6, 7.69, zr - 0.04, zc, B, 0x75503f);
  }
  // set-back strip on the right
  caja(9, 10, 7.4, 7.52, 1.1, 1.4, B, LAD2);
  caja(9, 10, 4.05, 4.17, 1.1 - 0.03, 1.1, B, LAD2);

  // ---------- rear ----------
  rejilla(0.5, 9.5, 4.3, 6.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.5, margenY: 0.25});
  ventana('fondo', 1, 3.6, 1.1, 2.5, 18.52, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});
  pano('fondo', 1, 3.6, 1.1, 2.5, 18.6, 'vidrio', VID);
  pano('fondo', 5.2, 6.2, 0, 2.3, 18.6, 'metal', 0x4a4038);
  pano('fondo', 7, 9, 1.1, 2.5, 18.6, 'vidrio', VID);

  // ---------- roof: stair hut and TV antenna ----------
  caja(5.6, 8, 7.1, 8.3, 9.5, 12.5, B, LADO);
  techo(5.6, 8, 9.5, 12.5, 8.32, 'concreto', GRIS);
  caja(6.3, 7.1, 7.1, 8.1, 9.45, 9.5, 'metal', 0x5b534b);
  caja(4.4, 4.45, 7.1, 9.4, 2.4, 2.45, 'metal', 0x77746e);
  caja(3.8, 5.2, 9.2, 9.24, 2.4, 2.44, 'metal', 0x77746e);
  for (let i = 0; i < 6; i++) {
    const x = 3.85 + i * 0.25;
    caja(x, x + 0.03, 9.2, 9.23, 2.1, 2.74, 'metal', 0x77746e);
  }
}

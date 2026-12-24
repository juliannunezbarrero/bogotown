export const medidas = { ancho: 17.0, fondo: 30.6, alto: 15.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0x925c48, B2 = 0x84513f, CON = 0xa8a196, DARK = 0x242322;
  const GL = 0x2b353c, MR = 0x1b1c1e, ROOF = 0x77736c;
  const G = 2.9;            // underside of the upper floors
  const R = 12.6;           // roof slab level
  const XR = 16.9;
  const lev = [[4.6, 6.1], [7.6, 9.1], [10.6, 12.1]];

  // Horizontal underside
  const soffit = (x0, x1, z0, z1, y, color) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', color);

  // Brick front with deep-set strip windows
  function frontal(x0, x1, w0, w1, zf, zr, y0, y1, floors, nx) {
    caja(x0, w0, y0, y1, zf, zr, 'ladrillo', B);
    caja(w1, x1, y0, y1, zf, zr, 'ladrillo', B);
    let y = y0;
    for (const [a, b] of floors) {
      if (a - y > 0.01) caja(w0, w1, y, a, zf, zr, 'ladrillo', B);
      // brick-on-edge sill course
      caja(w0, w1, a, a + 0.07, zf + 0.02, zr, 'ladrillo', B2);
      // pale lintel and soffit
      caja(w0, w1, b - 0.12, b, zf + 0.05, zr, 'concreto', CON);
      soffit(w0, w1, zf + 0.05, zr, b - 0.125, CON);
      ventana('frente', w0, w1, a + 0.07, b - 0.13, zr, { vidrio: GL, marco: MR, nx: nx, ny: 1 });
      // low transom
      caja(w0, w1, a + 0.47, a + 0.52, zr - 0.05, zr, 'metal', MR);
      y = b;
    }
    if (y1 - y > 0.01) caja(w0, w1, y, y1, zf, zr, 'ladrillo', B);
  }

  // ---------- MASSING ----------
  caja(0, 9.6, 0, G, 1.9, 13.8, 'ladrillo', B2);
  caja(9.6, XR, 0, G, 4.5, 13.8, 'ladrillo', B2);
  caja(0, XR, G, R, 2.2, 13.8, 'ladrillo', B);
  caja(0, 13.8, 0, R, 13.8, 15.6, 'ladrillo', B);
  caja(0, XR, 0, R, 15.6, 30.45, 'ladrillo', B);

  // cores behind each front bay
  caja(0, 5, G, 10.6, 1.5, 2.2, 'ladrillo', B);
  caja(0, 5, 10.6, R, 2.0, 2.2, 'ladrillo', B);
  caja(5, 11, G, R, 0.9, 2.2, 'ladrillo', B);
  caja(11, XR, G, R, 1.7, 2.2, 'ladrillo', B);

  // ---------- UPPER FRONT ----------
  frontal(0, 5, 0.7, 4.6, 0.9, 1.5, G, 10.6, [lev[0], lev[1]], 4);
  frontal(0, 5, 0.7, 4.6, 1.5, 2.0, 10.6, 12.9, [lev[2]], 4);
  frontal(5, 11, 5.6, 9.7, 0.3, 0.9, G, 13.5, lev, 5);
  frontal(11, XR, 11.35, 15.8, 1.2, 1.7, G, 13.2, lev, 5);

  // ---------- GABLE ----------
  const zg = 0.3, zb = 6;
  caja(5, 11, R, 13.5, 0.9, zb, 'ladrillo', B);
  for (const z of [zg, zb]) {
    cuad([5, 13.5, z], [8, 13.5, z], [8, 15.1, z], [5, 13.6, z], 'ladrillo', B);
    cuad([8, 13.5, z], [11, 13.5, z], [11, 13.6, z], [8, 15.1, z], 'ladrillo', B);
  }
  cuad([5, 13.5, zg], [5, 13.5, zb], [5, 13.6, zb], [5, 13.6, zg], 'ladrillo', B);
  cuad([11, 13.5, zg], [11, 13.5, zb], [11, 13.6, zb], [11, 13.6, zg], 'ladrillo', B);
  cuad([5, 13.6, zg], [8, 15.1, zg], [8, 15.1, zb], [5, 13.6, zb], 'ladrillo', B2);
  cuad([8, 15.1, zg], [11, 13.6, zg], [11, 13.6, zb], [8, 15.1, zb], 'ladrillo', B2);

  // Andesco lettering and red interlaced logo
  aviso('frente', 6.3, 9.7, 12.4, 13.35, zg - 0.03, 'Andesco', { fondo: B, tinta: 0xf4f2ee });
  const RED = 0xb3263a;
  function rombo(cx, cy, r, t) {
    const z = zg - 0.04, q = r - t;
    const o = [[cx, cy + r], [cx + r, cy], [cx, cy - r], [cx - r, cy]];
    const n = [[cx, cy + q], [cx + q, cy], [cx, cy - q], [cx - q, cy]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad([o[i][0], o[i][1], z], [o[j][0], o[j][1], z], [n[j][0], n[j][1], z], [n[i][0], n[i][1], z], 'liso', RED);
    }
  }
  rombo(7.83, 14.08, 0.25, 0.075);
  rombo(8.17, 14.08, 0.25, 0.075);
  rombo(7.83, 13.74, 0.25, 0.075);
  rombo(8.17, 13.74, 0.25, 0.075);

  // ---------- GROUND FLOOR ----------
  soffit(0, 5, 0.9, 1.9, G, 0x6b625a);
  soffit(5, 9.6, 0.3, 1.9, G, 0x6b625a);
  soffit(11, 16.1, 1.2, 4.5, G, 0x4a4541);
  caja(0, 0.45, 0, G, 0.9, 1.9, 'ladrillo', B);
  caja(5, 5.4, 0, G, 0.3, 1.9, 'ladrillo', B);
  caja(9.6, 11, 0, G, 0.3, 4.5, 'ladrillo', B);
  caja(16.1, XR, 0, G, 1.2, 4.5, 'ladrillo', B);

  // left shop
  caja(0.45, 5, 0, 0.3, 1.75, 1.9, 'ladrillo', B2);
  ventana('frente', 0.45, 3.5, 0.3, 2.5, 1.9, { vidrio: GL, marco: MR, nx: 3, ny: 1 });
  ventana('frente', 3.6, 4.95, 0.3, 2.5, 1.9, { vidrio: 0x20282d, marco: MR, nx: 2, ny: 1 });
  pano('frente', 0.45, 5, 2.5, G, 1.87, 'liso', DARK);
  caja(3.95, 4.85, 3.0, 3.65, 0.78, 0.9, 'liso', 0xe9e6df);
  aviso('frente', 3.98, 4.82, 3.03, 3.62, 0.77, 'CAPITAL MARKET', { fondo: 0xf0ede6, tinta: 0x26262a });

  // shop under the gable
  ventana('frente', 5.4, 7.4, 0.15, 2.45, 1.9, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
  ventana('frente', 7.45, 8.5, 0.05, 2.45, 1.9, { vidrio: 0x1d2529, marco: MR, nx: 2, ny: 1 });
  ventana('frente', 8.55, 9.6, 0.15, 2.45, 1.9, { vidrio: GL, marco: MR, nx: 1, ny: 1 });
  pano('frente', 5.4, 9.6, 2.45, G, 1.87, 'liso', DARK);

  // pier with the building name
  aviso('frente', 9.75, 10.85, 1.95, 2.65, zg - 0.02, 'ROYAL 93', { fondo: B, tinta: 0x2a211d });

  // recessed entrance and garage
  pano('frente', 11, 16.1, 0, G, 4.47, 'liso', 0x292725);
  ventana('frente', 11.2, 13.0, 0.05, 2.5, 4.45, { vidrio: 0x20282d, marco: MR, nx: 2, ny: 1 });
  caja(13.3, 15.9, 0, 2.55, 4.38, 4.47, 'metal', 0x3b3a39);
  for (let i = 1; i < 7; i++) {
    caja(13.3, 15.9, i * 0.36, i * 0.36 + 0.03, 4.35, 4.38, 'metal', 0x55524f);
  }

  // ---------- ROOF ----------
  techo(0, 5, 2.0, 13.8, R + 0.02, 'concreto', ROOF);
  techo(5, 11, zb, 13.8, R + 0.02, 'concreto', ROOF);
  techo(11, XR, 1.7, 13.8, R + 0.02, 'concreto', ROOF);
  techo(0, 13.8, 13.8, 15.6, R + 0.02, 'concreto', ROOF);
  techo(0, XR, 15.6, 30.45, R + 0.02, 'concreto', ROOF);
  // parapets
  caja(0, 0.2, R, 12.9, 2.0, 30.45, 'ladrillo', B);
  caja(XR - 0.2, XR, R, 13.2, 1.7, 13.8, 'ladrillo', B);
  caja(XR - 0.2, XR, R, 13.2, 15.6, 30.45, 'ladrillo', B);
  caja(0.2, XR - 0.2, R, 12.9, 30.25, 30.45, 'ladrillo', B);
  caja(13.8, XR - 0.2, R, 12.9, 13.6, 13.8, 'ladrillo', B);
  caja(13.8, XR - 0.2, R, 12.9, 15.6, 15.8, 'ladrillo', B);
  caja(13.6, 13.8, R, 12.9, 13.6, 15.8, 'ladrillo', B);
  // stair head and roof plant
  caja(6, 9.6, R, 14.7, 16.5, 20.5, 'ladrillo', B2);
  techo(6, 9.6, 16.5, 20.5, 14.72, 'concreto', ROOF);
  pano('der', 17.3, 18.3, R, 14.6, 9.63, 'metal', 0x5b5d5e);
  caja(2.5, 4.3, R, 13.5, 18, 19.4, 'metal', 0xa4a7a8);
  caja(12.2, 13.8, R, 13.4, 22, 23.4, 'metal', 0xa4a7a8);

  // ---------- LIGHTWELL ----------
  for (const [a, b] of lev) {
    ventana('der', 14.1, 15.3, a, b, 13.8, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
    ventana('fondo', 14.5, 16.2, a, b, 13.8, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
    ventana('frente', 14.5, 16.2, a, b, 15.6, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
  }

  // ---------- BACK ----------
  for (const [a, b] of lev) {
    rejilla(0.6, 16.3, a, b, 3, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0, y1, 30.45, { vidrio: GL, marco: MR, nx: 4, ny: 1 });
      caja(x0, x1, y0 - 0.1, y0, 30.45, 30.54, 'concreto', CON);
    }, { margenX: 0.4, margenY: 0 });
  }
  ventana('fondo', 1.0, 5.4, 0.9, 2.5, 30.45, { vidrio: GL, marco: MR, nx: 4, ny: 1 });
  ventana('fondo', 11.5, 15.9, 0.9, 2.5, 30.45, { vidrio: GL, marco: MR, nx: 4, ny: 1 });
  pano('fondo', 7.8, 9.0, 0, 2.3, 30.48, 'metal', 0x4b4a48);
}

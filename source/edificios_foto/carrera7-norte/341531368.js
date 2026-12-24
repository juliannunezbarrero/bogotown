export const medidas = { ancho: 13.0, fondo: 17.7, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa4532f, LAD2 = 0x8f4629, GRIS = 0x71767a, GRIS2 = 0x5d6266;
  const BLANCO = 0xe6e7e4, NEGRO = 0x1d2024, VID = 0x55666f, ROOF = 0x8a8780;
  const TOP = 10.95, PAR = 11.55;
  const XI = 0.2, XD = 12.85;

  // The facade is slightly oblique: d = distance from the facade line
  const zf = (x) => 0.093 * x;
  const P = (x, y, d) => [x, y, zf(x) + d];
  function ob(x0, x1, y0, y1, d0, d1, mat, col) {
    cuad(P(x0, y0, d0), P(x1, y0, d0), P(x1, y1, d0), P(x0, y1, d0), mat, col);
    cuad(P(x1, y0, d1), P(x0, y0, d1), P(x0, y1, d1), P(x1, y1, d1), mat, col);
    cuad(P(x0, y0, d1), P(x0, y0, d0), P(x0, y1, d0), P(x0, y1, d1), mat, col);
    cuad(P(x1, y0, d0), P(x1, y0, d1), P(x1, y1, d1), P(x1, y1, d0), mat, col);
    cuad(P(x0, y1, d0), P(x1, y1, d0), P(x1, y1, d1), P(x0, y1, d1), mat, col);
    cuad(P(x0, y0, d1), P(x1, y0, d1), P(x1, y0, d0), P(x0, y0, d0), mat, col);
  }

  // ---------- Massing ----------
  const ZB = 1.25;
  caja(XI, XD, 0, TOP, ZB, 5.05, 'ladrillo', LAD);
  cuad(P(XI, 0, 0), P(XD, 0, 0), P(XD, TOP, 0), P(XI, TOP, 0), 'ladrillo', LAD);
  cuad([XI, 0, ZB], P(XI, 0, 0), P(XI, TOP, 0), [XI, TOP, ZB], 'ladrillo', LAD);
  cuad(P(XD, 0, 0), [XD, 0, ZB], [XD, TOP, ZB], P(XD, TOP, 0), 'ladrillo', LAD);
  cuad(P(XI, TOP, 0), P(XD, TOP, 0), [XD, TOP, ZB], [XI, TOP, ZB], 'concreto', ROOF);
  caja(XI, 9.45, 0, TOP, 5.05, 7.55, 'ladrillo', LAD2);
  caja(4.4, 9.4, 0, TOP, 7.55, 10.0, 'ladrillo', LAD2);
  caja(4.45, XD, 0, TOP, 10.0, 17.55, 'ladrillo', LAD2);

  // ---------- Roof ----------
  const yr = TOP + 0.02;
  techo(XI, XD, ZB, 5.05, yr, 'concreto', ROOF);
  techo(XI, 9.45, 5.05, 7.55, yr, 'concreto', ROOF);
  techo(4.4, 9.4, 7.55, 10.0, yr, 'concreto', ROOF);
  techo(4.45, XD, 10.0, 17.55, yr, 'concreto', ROOF);

  // Parapets
  const t = 0.18;
  ob(XI, XD, TOP, PAR - 0.12, 0, t, 'ladrillo', LAD);
  ob(XI, XD, PAR - 0.12, PAR, -0.08, t + 0.04, 'liso', GRIS);
  function par(x0, x1, z0, z1) {
    caja(x0, x1, TOP, PAR - 0.08, z0, z1, 'ladrillo', LAD2);
    caja(x0, x1, PAR - 0.08, PAR, z0, z1, 'concreto', GRIS);
  }
  par(XI, XI + t, 0.2, 7.55);
  par(XD - t, XD, 1.38, 5.05);
  par(9.45, XD - t, 5.05 - t, 5.05);
  par(9.45 - t, 9.45, 5.05, 7.55);
  par(XI + t, 4.4, 7.55 - t, 7.55);
  par(9.4 - t, 9.4, 7.55, 10.0);
  par(4.45, 4.45 + t, 7.55, 17.55);
  par(9.4, XD, 10.0, 10.0 + t);
  par(XD - t, XD, 10.0 + t, 17.55);
  par(4.45 + t, XD - t, 17.55 - t, 17.55);

  // Stair bulkhead
  caja(5.6, 8.4, TOP, 12.78, 10.8, 13.8, 'ladrillo', LAD2);
  caja(5.5, 8.5, 12.78, 12.9, 10.7, 13.9, 'concreto', ROOF);
  pano('frente', 6.4, 7.3, TOP + 0.03, 12.6, 10.78, 'metal', 0x6c7073);

  // ---------- Ground floor: white doors with dark bars ----------
  function hoja(x0, x1) {
    ob(x0, x1, 0, 2.68, -0.08, 0.02, 'liso', BLANCO);
    ob(x0 + 0.1, x1 - 0.1, 0.32, 2.5, -0.1, -0.07, 'liso', NEGRO);
    const n = Math.max(3, Math.round((x1 - x0 - 0.2) / 0.19));
    const w = (x1 - x0 - 0.2) / n;
    for (let i = 1; i < n; i++) {
      const c = x0 + 0.1 + i * w;
      ob(c - 0.025, c + 0.025, 0.32, 2.5, -0.13, -0.09, 'metal', 0xc9cccb);
    }
    ob(x0 + 0.1, x1 - 0.1, 0.72, 0.79, -0.135, -0.09, 'metal', BLANCO);
  }
  function grupo(x0, x1, n) {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) hoja(x0 + i * w + 0.015, x0 + (i + 1) * w - 0.015);
    ob(x0 - 0.12, x0, 0, 2.72, -0.14, 0.02, 'liso', BLANCO);
    ob(x1, x1 + 0.12, 0, 2.72, -0.14, 0.02, 'liso', BLANCO);
  }
  grupo(0.5, 4.7, 3);
  grupo(6.1, 10.2, 3);
  grupo(10.5, 11.95, 1);
  // entrance door handle
  ob(11.68, 11.74, 1.0, 1.35, -0.19, -0.07, 'metal', 0x8b8f92);

  // Slate-grey band above the doors, with panel joints
  ob(XI, XD, 2.72, 3.3, -0.2, 0.02, 'liso', GRIS);
  ob(XI, XD, 3.3, 3.36, -0.25, 0.02, 'liso', GRIS2);
  for (let i = 1; i < 14; i++) {
    const x = XI + i * (XD - XI) / 14;
    ob(x - 0.012, x + 0.012, 2.74, 3.29, -0.212, -0.19, 'liso', GRIS2);
  }

  // Brick planter at the left
  ob(0.25, 3.5, 0, 0.8, -1.05, -0.08, 'ladrillo', LAD);
  ob(0.25, 3.5, 0.8, 0.86, -1.08, -0.08, 'ladrillo', LAD2);
  ob(0.4, 3.35, 0.86, 0.9, -0.93, -0.22, 'liso', 0x4c5a30);
  ob(0.8, 1.15, 0.9, 1.2, -0.75, -0.4, 'liso', 0x567237);

  // ---------- Upper floors ----------
  const H = 2.55, B = 3.3;
  // grey slab bands on the brick
  for (let k = 1; k < 3; k++) {
    ob(XI, XD, B + k * H - 0.28, B + k * H + 0.18, -0.05, 0.02, 'liso', GRIS);
  }
  ob(XI, XD, TOP - 0.3, TOP + 0.05, -0.05, 0.02, 'liso', GRIS);

  function mirador(xa, xb) {
    const D = -0.5;
    const ancho = xb - xa;
    const cortes = [0, 0.13, 0.5, 0.87, 1];
    for (let k = 0; k < 3; k++) {
      const y0 = B + k * H + 0.78, y1 = B + k * H + 2.15;
      ob(xa + 0.04, xb - 0.04, y0, y1, D + 0.05, 0.02, 'vidrio', VID);
      // sill and head
      ob(xa - 0.06, xb + 0.06, y0 - 0.13, y0 + 0.04, D - 0.07, 0.02, 'liso', BLANCO);
      ob(xa - 0.03, xb + 0.03, y1 - 0.06, y1 + 0.08, D - 0.03, 0.02, 'liso', BLANCO);
      // posts and mullions
      for (let i = 0; i < cortes.length; i++) {
        const c = xa + 0.05 + cortes[i] * (ancho - 0.1);
        ob(c - 0.05, c + 0.05, y0, y1, D, D + 0.1, 'liso', BLANCO);
      }
      ob(xa, xa + 0.07, y0, y1, -0.07, 0.02, 'liso', BLANCO);
      ob(xb - 0.07, xb, y0, y1, -0.07, 0.02, 'liso', BLANCO);
      // louvres in the narrow end panes
      for (let j = 1; j < 7; j++) {
        const y = y0 + j * (y1 - y0) / 7;
        const w = 0.13 * (ancho - 0.1);
        ob(xa + 0.08, xa + w, y - 0.012, y + 0.012, D + 0.02, D + 0.06, 'metal', BLANCO);
        ob(xb - w, xb - 0.08, y - 0.012, y + 0.012, D + 0.02, D + 0.06, 'metal', BLANCO);
      }
      // slate apron up to the next floor's window, or the crown
      const yt = k < 2 ? B + (k + 1) * H + 0.65 : TOP + 0.05;
      ob(xa, xb, y1 + 0.08, yt, D, 0.02, 'liso', GRIS);
      for (let i = 1; i < 6; i++) {
        const x = xa + i * ancho / 6;
        ob(x - 0.012, x + 0.012, y1 + 0.09, yt - 0.01, D - 0.012, D + 0.01, 'liso', GRIS2);
      }
    }
  }
  mirador(1.15, 5.55);
  mirador(7.35, 11.75);

  // ---------- Back and light well ----------
  const op = { vidrio: VID, marco: BLANCO, nx: 2 };
  for (let k = 0; k < 4; k++) {
    const y = k === 0 ? 0.95 : B + (k - 1) * H + 0.8;
    rejilla(4.9, 12.4, y, y + 1.3, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 17.55, op);
    }, { margenX: 0.35, margenY: 0 });
    ventana('der', 5.7, 7.1, y, y + 1.2, 9.45, op);
    ventana('der', 8.0, 9.4, y, y + 1.2, 9.4, op);
    ventana('fondo', 1.2, 3.2, y, y + 1.3, 7.55, op);
    ventana('fondo', 10.4, 12.0, y, y + 1.2, 5.05, op);
    ventana('frente', 10.4, 12.0, y, y + 1.2, 10.0, op);
  }
  for (let k = 1; k < 4; k++) {
    const y = B + k * H - 0.2;
    if (k < 3) caja(4.45, XD, y, y + 0.25, 17.5, 17.6, 'concreto', GRIS);
  }
}

export const medidas = { ancho: 20, fondo: 32.9, alto: 25.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xdcc9a3, CREMA2 = 0xd2bd94, JUNTA = 0xa8946f, BLANCO = 0xe4e4e2;
  const AZUL = 0x3c4778, ROJO = 0xc9303c, PANEL = 0xd6d1d3, ROSA = 0xcf8f98;
  const VID = 0x3f525c, MARCO = 0xb9ab8c, GRIS = 0x8d8b86, NEGRO = 0x26282b;
  const XL = 0.2, XR = 14.9, ZT = 20, ZB = 32.8, ROOF = 22.2;
  const pisos = [7, 10, 13, 16, 19];

  // ---------- main volumes ----------
  caja(XL, XR, 0, 3.7, 1.8, ZT, 'concreto', CREMA2);
  caja(XL, XR, 3.7, ROOF, 0, ZT, 'concreto', CREMA);
  // piers either side of the recessed ground floor
  caja(XL, 1.5, 0, 3.7, 0, 1.8, 'concreto', CREMA);
  caja(14.4, XR, 0, 3.7, 0, 1.8, 'concreto', CREMA);
  // soffit of the recess
  cuad([1.5, 3.69, 0], [14.4, 3.69, 0], [14.4, 3.69, 1.8], [1.5, 3.69, 1.8], 'liso', CREMA2);
  // entrance terrace
  caja(1.5, 14.4, 0, 0.18, 0, 1.8, 'concreto', 0xb58f78);
  caja(1.5, 6.2, 0, 0.18, -1.2, 0, 'concreto', 0xb58f78);

  // lower rear volume
  caja(XL, XR, 0, 10, ZT, ZB, 'concreto', CREMA2);
  techo(XL + 0.2, XR - 0.2, ZT, ZB - 0.2, 10.02, 'concreto', GRIS);
  caja(XL, XR, 10, 10.6, ZB - 0.2, ZB, 'concreto', CREMA);
  caja(XL, XL + 0.2, 10, 10.6, ZT, ZB - 0.2, 'concreto', CREMA);
  caja(XR - 0.2, XR, 10, 10.6, ZT, ZB - 0.2, 'concreto', CREMA);

  // white side wing with its sloping top
  const W0 = 13, WX = 19.9, YB = 4.6, YA = 9;
  caja(XR, WX, 0, YB, W0, ZB, 'liso', BLANCO);
  cuad([XR, YB, W0], [WX, YB, W0], [WX, YB + 0.02, W0], [XR, YA, W0], 'liso', BLANCO);
  cuad([XR, YB, ZB], [WX, YB, ZB], [WX, YB + 0.02, ZB], [XR, YA, ZB], 'liso', BLANCO);
  cuad([XR, YA, W0], [WX, YB + 0.02, W0], [WX, YB + 0.02, ZB], [XR, YA, ZB], 'metal', 0x9b9c9b);
  cuad([XR, YA - 0.16, W0 - 0.02], [WX, YB - 0.14, W0 - 0.02], [WX, YB + 0.02, W0 - 0.02], [XR, YA, W0 - 0.02], 'liso', 0x77797a);

  // ---------- ground floor ----------
  ventana('frente', 2.0, 4.6, 0.18, 3.1, 1.8, {vidrio: VID, marco: 0xe8e6e0, nx: 2, ny: 1});
  ventana('frente', 4.9, 7.5, 0.18, 3.1, 1.8, {vidrio: VID, marco: 0xe8e6e0, nx: 2, ny: 1});
  ventana('frente', 7.8, 9.8, 0.18, 3.1, 1.8, {vidrio: VID, marco: 0xe8e6e0, nx: 2, ny: 1});
  ventana('frente', 10.1, 12.2, 0.18, 3.1, 1.8, {vidrio: VID, marco: 0xe8e6e0, nx: 2, ny: 1});
  // white poster door and red graphics
  caja(8.0, 9.6, 0.25, 2.5, 1.68, 1.8, 'liso', 0xe6e8ea);
  caja(8.35, 9.25, 0.35, 1.9, 1.65, 1.68, 'liso', 0xb9c1cb);
  caja(8.5, 9.1, 0.35, 1.7, 1.63, 1.65, 'liso', 0xeff0f0);
  caja(8.5, 9.1, 2.05, 2.4, 1.64, 1.68, 'liso', ROJO);
  caja(10.3, 12.0, 0.25, 0.95, 1.7, 1.8, 'liso', ROJO);
  aviso('frente', 10.4, 11.9, 0.35, 0.85, 1.68, 'Alliance Française', {fondo: ROJO, tinta: 0xffffff});

  // ---------- second floor ledge with the sign ----------
  caja(4.9, XR, 3.7, 5.2, -1.25, 0, 'concreto', CREMA);
  cuad([4.9, 3.69, -1.25], [XR, 3.69, -1.25], [XR, 3.69, 0], [4.9, 3.69, 0], 'liso', CREMA2);
  caja(5.1, 10.3, 4.1, 4.95, -1.32, -1.25, 'liso', NEGRO);
  aviso('frente', 6.3, 10.2, 4.17, 4.88, -1.335, 'AllianceFrançaise', {fondo: NEGRO, tinta: 0xffffff});
  caja(5.2, 6.15, 3.95, 5.05, -1.38, -1.25, 'liso', ROJO);
  aviso('frente', 5.25, 6.1, 4.1, 4.9, -1.395, 'af', {fondo: ROJO, tinta: 0xffffff});
  ventana('frente', 6.0, 8.0, 5.0, 6.6, 0, {vidrio: VID, marco: 0xe5dfd0, nx: 2, ny: 1});
  ventana('frente', 9.4, 11.6, 5.0, 6.6, 0, {vidrio: VID, marco: 0xe5dfd0, nx: 2, ny: 1});
  ventana('frente', 2.3, 4.3, 4.7, 6.3, 0, {vidrio: VID, marco: AZUL, nx: 2, ny: 1});
  caja(2.2, 4.4, 3.85, 4.55, -0.08, 0, 'liso', ROSA);
  caja(12.9, 13.4, 6.1, 6.25, -0.18, 0, 'liso', 0xe9dfc6); // wall lamp

  // ---------- balconies ----------
  const BX0 = 5.1, BX1 = 14.5, BZ = -1.3, N = 5;
  const pw = (BX1 - BX0) / N;

  // wrought-iron scroll made from short flat strips
  const voluta = (cx, cy, r, s, z) => {
    const n = 7, t = 0.022;
    for (let k = 0; k < n; k++) {
      const a = Math.PI * 1.5 * k / n, b = Math.PI * 1.5 * (k + 1) / n;
      const ra = r * (1 - 0.45 * k / n), rb = r * (1 - 0.45 * (k + 1) / n);
      const P = (ang, rad) => [cx + s * Math.cos(ang) * rad, cy + Math.sin(ang) * rad, z];
      cuad(P(a, ra - t), P(a, ra + t), P(b, rb + t), P(b, rb - t), 'liso', 0x7d7587);
    }
  };

  for (const f of pisos) {
    // slab, fascia and underside
    caja(BX0, BX1, f - 0.25, f + 0.2, BZ, 0, 'concreto', CREMA);
    cuad([BX0, f - 0.26, BZ], [BX1, f - 0.26, BZ], [BX1, f - 0.26, 0], [BX0, f - 0.26, 0], 'liso', CREMA2);
    // decorated parapet
    const y0 = f + 0.2, y1 = f + 1.15;
    caja(BX0, BX1, y0, y1, BZ + 0.02, BZ + 0.07, 'liso', PANEL);
    caja(BX0, BX0 + 0.05, y0, y1, BZ + 0.07, 0, 'liso', PANEL);
    caja(BX1 - 0.05, BX1, y0, y1, BZ + 0.07, 0, 'liso', PANEL);
    // blue frames
    caja(BX0, BX1, y1, y1 + 0.06, BZ, BZ + 0.09, 'metal', AZUL);
    caja(BX0, BX1, y0, y0 + 0.05, BZ, BZ + 0.02, 'metal', AZUL);
    for (const s of [0, 1]) {
      const xa = s ? BX1 - 0.07 : BX0 - 0.02;
      caja(xa, xa + 0.09, y1, y1 + 0.06, BZ + 0.09, 0, 'metal', AZUL);
      caja(xa, xa + 0.09, y0, y0 + 0.05, BZ + 0.09, 0, 'metal', AZUL);
      const xf = s ? BX1 + 0.012 : BX0 - 0.012;
      const cy = (y0 + y1) / 2, cz = BZ / 2;
      cuad([xf, cy - 0.15, cz], [xf, cy, cz + 0.15], [xf, cy + 0.15, cz], [xf, cy, cz - 0.15], 'liso', ROJO);
      cuad([xf, y0 + 0.06, BZ + 0.12], [xf, y0 + 0.1, BZ + 0.12], [xf, y1 - 0.02, -0.05], [xf, y1 - 0.06, -0.05], 'liso', 0x7d7587);
    }
    for (let i = 0; i <= N; i++) {
      const x = Math.min(BX1 - 0.07, Math.max(BX0, BX0 + i * pw - 0.035));
      caja(x, x + 0.07, y0, y1, BZ - 0.01, BZ + 0.02, 'metal', AZUL);
    }
    // scrolls and red flowers
    for (let i = 0; i < N; i++) {
      const cx = BX0 + (i + 0.5) * pw, cy = (y0 + y1) / 2 + 0.02, z = BZ + 0.012;
      voluta(cx - 0.48, cy, 0.34, 1, z);
      voluta(cx + 0.48, cy, 0.34, -1, z);
      const r = 0.17, q = 0.12, zf = BZ + 0.004;
      cuad([cx - r, cy, zf], [cx, cy - r, zf], [cx + r, cy, zf], [cx, cy + r, zf], 'liso', ROJO);
      cuad([cx - q, cy - q, zf], [cx + q, cy - q, zf], [cx + q, cy + q, zf], [cx - q, cy + q, zf], 'liso', ROJO);
    }
    // balcony doors
    ventana('frente', 5.8, 9.1, f + 0.2, f + 2.4, 0, {vidrio: VID, marco: 0xe5dfd0, nx: 3, ny: 1});
    ventana('frente', 10.2, 13.5, f + 0.2, f + 2.4, 0, {vidrio: VID, marco: 0xe5dfd0, nx: 3, ny: 1});
    // blue-framed window with the decorated pink sill panel
    ventana('frente', 2.3, 4.3, f + 0.8, f + 2.4, 0, {vidrio: 0x46618a, marco: AZUL, nx: 2, ny: 1});
    caja(2.2, 4.4, f + 0.05, f + 0.68, -0.08, 0, 'liso', ROSA);
    caja(2.5, 4.1, f - 0.12, f + 0.05, -0.08, 0, 'liso', ROSA);
    for (let k = 0; k < 3; k++) {
      const cx = 2.7 + k * 0.6, cy = f + 0.36;
      cuad([cx - 0.17, cy, -0.09], [cx, cy - 0.17, -0.09], [cx + 0.17, cy, -0.09], [cx, cy + 0.17, -0.09], 'liso', ROJO);
    }
  }

  // ---------- vertical red banner ----------
  caja(0.35, 1.5, 3.9, 21.4, -0.1, 0, 'liso', ROJO);
  const letras = 'ALIANZA FRANCESA';
  for (let i = 0; i < letras.length; i++) {
    if (letras[i] === ' ') continue;
    const yt = 21.1 - i * 1.05;
    aviso('frente', 0.45, 1.4, yt - 0.95, yt, -0.115, letras[i], {fondo: ROJO, tinta: 0xffffff});
  }

  // ---------- wall joints ----------
  for (const y of [3.7, 6.75, 9.75, 12.75, 15.75, 18.75, 21.75]) {
    pano('der', 0, y < YA ? W0 : ZT, y, y + 0.05, XR + 0.012, 'liso', JUNTA);
    pano('izq', 0, ZT, y, y + 0.05, XL - 0.012, 'liso', JUNTA);
    if (y > 5) pano('frente', 1.5, XR, y, y + 0.05, -0.012, 'liso', JUNTA);
    if (y > 10.6) pano('fondo', XL, XR, y, y + 0.05, ZT + 0.012, 'liso', JUNTA);
  }
  pano('der', 2.4, 2.45, 0, ROOF, XR + 0.014, 'liso', JUNTA);

  // ---------- right side windows ----------
  const cols = [4.6, 7.6, 9.8, 12.0, 14.8, 17.4];
  for (const f of [4, 7, 10, 13, 16, 19]) {
    for (const z of cols) {
      if (z > 12.5 && f < 9) continue;
      ventana('der', z - 0.55, z + 0.55, f + 0.95, f + 2.3, XR, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
    }
  }
  ventana('der', 7.0, 8.2, 1.2, 2.6, XR, {vidrio: VID, marco: MARCO});
  ventana('der', 9.4, 10.6, 1.2, 2.6, XR, {vidrio: VID, marco: MARCO});
  caja(XR, XR + 0.05, 0.05, 2.3, 4.0, 5.0, 'metal', 0x8f8874); // service door

  // ---------- back ----------
  rejilla(XL + 0.6, XR - 0.6, 10.6, 21.8, 5, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZT, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.65});
  rejilla(XL + 0.6, XR - 0.6, 0.4, 9.7, 5, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.75});

  // ---------- roof ----------
  techo(XL + 0.2, XR - 0.2, 0.2, ZT - 0.2, ROOF + 0.02, 'concreto', GRIS);
  const PT = 23.0;
  caja(XL, XR, ROOF, PT, 0, 0.2, 'concreto', CREMA);
  caja(XL, XR, ROOF, PT, ZT - 0.2, ZT, 'concreto', CREMA);
  caja(XL, XL + 0.2, ROOF, PT, 0.2, ZT - 0.2, 'concreto', CREMA);
  caja(XR - 0.2, XR, ROOF, PT, 0.2, ZT - 0.2, 'concreto', CREMA);
  // stair and lift housing
  caja(4.5, 10.5, ROOF, 25.1, 8, 14, 'concreto', CREMA);
  caja(4.4, 10.6, 25.1, 25.3, 7.9, 14.1, 'concreto', CREMA2);
  ventana('frente', 6.2, 8.8, 23.3, 24.5, 8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(10.5, 10.55, ROOF, 24.3, 10.2, 11.2, 'metal', 0x77797a);
  // rooftop equipment
  caja(11.6, 13.4, ROOF, 23.5, 15, 17, 'metal', 0xa5a7a6);
  caja(2.0, 3.6, ROOF, 23.4, 15.2, 17.2, 'metal', 0xa5a7a6);
}

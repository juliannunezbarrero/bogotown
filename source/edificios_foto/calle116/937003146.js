export const medidas = { ancho: 13.8, fondo: 26.8, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeceae6, W2 = 0xe2e0db, CON = 0xc9c6bd, BR = 0x8a5140, TEJA = 0xa8573f;
  const VI = 0x2b2a2b, MA = 0x26211e, VERDE = 0x4c6636, GRIS = 0x8f8d88;
  const B = 1.0, H = 2.8, TOP = 12.6, P0 = 11.75, P1 = 13.0;
  const op = (nx, ny) => ({ vidrio: VI, marco: MA, grosor: 0.06, saliente: 0.05, nx: nx || 1, ny: ny || 1 });

  // projecting box with a visible underside
  function vuelo(x0, x1, y0, y1, z0, z1, mat, col){
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  }

  // ---------- MASSING ----------
  // upper body over the recessed entrance
  caja(0.7, 10, 3.5, TOP, 1.9, 21.4, 'liso', W);
  // ground floor, leaving the entrance void z 8.4..11.1
  caja(0.7, 10, 0, 3.5, 1.9, 8.4, 'liso', W);
  caja(0.7, 10, 0, 3.5, 11.1, 21.4, 'liso', W);
  caja(2.3, 10, 0, 3.5, 8.4, 11.1, 'liso', W2);
  cuad([0.7, 3.49, 8.4], [2.3, 3.49, 8.4], [2.3, 3.49, 11.1], [0.7, 3.49, 11.1], 'liso', W2);
  // set-in front corner
  caja(1.2, 10, 0, TOP, 0.6, 1.9, 'liso', W);
  // right-hand recessed strip, light well and rear wing
  caja(10, 13.7, 0, TOP, 1.9, 10.7, 'liso', W);
  caja(10, 12.1, 0, TOP, 10.7, 12.3, 'liso', W2);
  caja(10, 13.7, 0, TOP, 12.3, 21.4, 'liso', W);
  caja(5.8, 13.7, 0, TOP, 21.4, 26.7, 'liso', W);
  // oblique wall between the front plane and the recess
  cuad([10, 0, 0.6], [11.3, 0, 1.9], [11.3, TOP, 1.9], [10, TOP, 0.6], 'liso', W2);
  cuad([10, TOP, 0.6], [11.3, TOP, 1.9], [10.65, TOP, 1.9], [10, TOP, 1.9], 'concreto', GRIS);

  // ---------- CONCRETE CROWN ----------
  vuelo(0.1, 10, P0, P1, 0, 1.0, 'concreto', CON);
  vuelo(0.1, 1.2, P0, P1, 1.0, 21.6, 'concreto', CON);
  cuad([10, P0, 0], [11.9, P0, 1.9], [11.9, P1, 1.9], [10, P1, 0], 'concreto', CON);
  cuad([10, P0, 0], [11.9, P0, 1.9], [10.95, P0, 1.9], [10, P0, 1.9], 'concreto', CON);
  cuad([10, P1, 0], [11.9, P1, 1.9], [11.1, P1, 1.9], [10, P1, 0.8], 'concreto', CON);
  cuad([10, TOP, 0.8], [11.1, TOP, 1.9], [11.1, P1, 1.9], [10, P1, 0.8], 'concreto', CON);
  // rear and party-wall parapets
  caja(1.2, 5.8, TOP, P1, 21.15, 21.4, 'concreto', CON);
  caja(5.8, 6.05, TOP, P1, 21.4, 26.45, 'concreto', CON);
  caja(5.8, 13.7, TOP, P1, 26.45, 26.7, 'concreto', CON);
  caja(13.45, 13.7, TOP, P1, 12.3, 26.45, 'concreto', CON);
  caja(13.45, 13.7, TOP, P1, 8.0, 10.7, 'concreto', CON);

  // ---------- WINDOWS AND PLANTERS, 4 STOREYS ----------
  for (let k = 0; k < 4; k++) {
    const f = B + H * k, y0 = f + (k ? 0.75 : 0.6), y1 = f + 2.3;
    // main facade
    ventana('frente', 1.5, 3.5, y0, y1, 0.6, op(2));
    ventana('frente', 4.1, 9.6, y0, y1, 0.6, op(4));
    ventana('frente', 11.6, 13.4, y0, y1, 1.9, op(2));
    // left facade
    ventana('izq', 2.0, 8.0, y0, y1, 0.7, op(4));
    pano('frente', 0.74, 1.18, y0, y1, 1.87, 'vidrio', VI);
    ventana('izq', 15.3, 20.2, y0, y1, 0.7, op(3));
    if (k > 0) {
      ventana('izq', 8.9, 11.55, y0, y1, 0.7, op(2));
      ventana('izq', 11.9, 14.5, y0, y1, 0.7, op(2));
      // central stepped planter
      vuelo(0.1, 0.7, f + 0.15, f + 0.62, 8.5, 14.9, 'liso', W);
      vuelo(0.38, 0.7, f - 0.15, f + 0.15, 8.8, 14.6, 'liso', W2);
      // wraparound corner planter
      vuelo(0.05, 2.3, f + 0.12, f + 0.62, -0.35, 0.6, 'liso', W);
      vuelo(0.05, 1.2, f + 0.12, f + 0.62, 0.6, 2.9, 'liso', W);
      vuelo(0.4, 1.95, f - 0.18, f + 0.12, 0.0, 0.6, 'liso', W2);
      vuelo(0.4, 1.2, f - 0.18, f + 0.12, 0.6, 2.5, 'liso', W2);
      // small planter at the far end
      vuelo(0.15, 0.7, f + 0.1, f + 0.6, 20.5, 21.7, 'liso', W);
    }
    // back
    ventana('fondo', 1.6, 4.8, y0, y1, 21.4, op(3));
    ventana('fondo', 6.8, 9.3, y0, y1, 26.7, op(2));
    ventana('fondo', 10.3, 12.8, y0, y1, 26.7, op(2));
    ventana('izq', 22.8, 25.4, y0, y1, 5.8, op(2));
    // light well
    ventana('der', 10.95, 12.05, y0, y1, 12.1, op(1));
  }

  // ---------- ENTRANCE ----------
  const n = 6;
  for (let i = 0; i < n; i++) {
    caja(0.1 + i * 0.27, 2.3, i * B / n, (i + 1) * B / n, 8.4, 11.1, 'ladrillo', BR);
  }
  ventana('izq', 8.6, 10.9, B, 3.35, 2.3, { vidrio: 0x201d1c, marco: 0x15120f, grosor: 0.08, saliente: 0.05, nx: 4, ny: 1 });
  ventana('izq', 11.7, 12.4, 1.5, 3.3, 0.7, op(1));
  for (const z of [8.47, 11.0]) {
    cuad([0.15, 0.95, z], [1.5, 1.9, z], [1.5, 1.98, z], [0.15, 1.03, z], 'metal', 0x222222);
    caja(0.15, 0.2, 0.1, 1.0, z - 0.025, z + 0.025, 'metal', 0x222222);
    caja(1.45, 1.5, 0.9, 1.95, z - 0.025, z + 0.025, 'metal', 0x222222);
  }

  // ---------- BRICK PLANTERS AT THE BASE ----------
  function jardinera(x0, x1, z0, z1){
    caja(x0, x1, 0, 0.8, z0, z1, 'ladrillo', BR);
    caja(x0 + 0.12, x1 - 0.02, 0.8, 1.08, z0 + 0.12, z1 - 0.02, 'liso', VERDE);
  }
  jardinera(0.05, 10.0, -1.2, 0.6);
  jardinera(0.05, 1.2, 0.6, 1.9);
  jardinera(0.05, 0.7, 1.9, 8.3);
  jardinera(0.05, 0.7, 11.2, 21.4);
  caja(11.4, 13.7, 0, 0.8, 1.2, 1.9, 'ladrillo', BR);
  caja(11.5, 13.6, 0.8, 1.05, 1.3, 1.88, 'liso', VERDE);
  for (let i = 0; i < 5; i++) {
    pano('frente', 1.0 + i * 1.9, 1.5 + i * 1.9, 0.18, 0.34, -1.215, 'liso', 0x2c211d);
  }

  // ---------- GABLED ATTIC ----------
  const gx0 = 1.9, gx1 = 10.8, za = 3.2, zb = 18.4, zm = 10.8, ye = 14.1, yc = 18.0;
  caja(gx0, gx1, TOP, ye, za, zb, 'liso', W);
  for (const x of [gx0, gx1]) {
    cuad([x, yc, zm], [x, ye, zb], [x, ye, zm], [x, ye, za], 'liso', W);
  }
  const s = (yc - ye) / (zm - za), yb = ye + 0.1 - 0.4 * s, yt = yc + 0.1;
  const rx0 = 1.45, rx1 = 11.0;
  cuad([rx0, yb, za - 0.4], [rx1, yb, za - 0.4], [rx1, yt, zm], [rx0, yt, zm], 'liso', TEJA);
  cuad([rx0, yb, zb + 0.4], [rx1, yb, zb + 0.4], [rx1, yt, zm], [rx0, yt, zm], 'liso', TEJA);
  // white rake boards and eaves
  for (const x of [rx0, rx1]) {
    cuad([x, yb - 0.3, za - 0.4], [x, yt - 0.3, zm], [x, yt + 0.05, zm], [x, yb + 0.05, za - 0.4], 'liso', W);
    cuad([x, yb - 0.3, zb + 0.4], [x, yt - 0.3, zm], [x, yt + 0.05, zm], [x, yb + 0.05, zb + 0.4], 'liso', W);
  }
  // rake soffits
  cuad([rx0, yb - 0.3, za - 0.4], [gx0, yb - 0.3, za - 0.4], [gx0, yt - 0.3, zm], [rx0, yt - 0.3, zm], 'liso', W2);
  cuad([rx0, yb - 0.3, zb + 0.4], [gx0, yb - 0.3, zb + 0.4], [gx0, yt - 0.3, zm], [rx0, yt - 0.3, zm], 'liso', W2);
  caja(rx0, rx1, yb - 0.28, yb, za - 0.42, za, 'liso', W);
  caja(rx0, rx1, yb - 0.28, yb, zb, zb + 0.42, 'liso', W);
  // attic windows
  ventana('izq', 10.4, 12.8, 14.5, 15.75, gx0, op(2));
  ventana('izq', 7.1, 9.7, 14.5, 15.75, gx0, op(2));
  ventana('izq', 4.6, 8.0, 12.95, 13.6, gx0, op(3));
  ventana('izq', 9.4, 12.6, 12.95, 13.6, gx0, op(3));
  ventana('frente', 2.9, 5.7, 12.85, 13.6, za, op(3));
  ventana('frente', 7.0, 10.2, 12.85, 13.6, za, op(3));
  ventana('fondo', 3.2, 5.8, 12.85, 13.6, zb, op(2));
  ventana('fondo', 7.0, 9.6, 12.85, 13.6, zb, op(2));

  // ---------- GLAZED ROOM AND CORE OVER THE RIGHT STRIP ----------
  caja(11.05, 13.6, TOP, 14.9, 1.95, 4.6, 'liso', 0x5b5048);
  ventana('frente', 11.1, 13.55, 12.75, 14.75, 1.95, op(3));
  ventana('izq', 2.05, 4.5, 13.05, 14.75, 11.05, op(2));
  ventana('der', 2.05, 4.5, 12.75, 14.75, 13.6, op(2));
  caja(11.05, 13.6, TOP, 15.7, 4.6, 8.0, 'concreto', 0xb9b1a4);

  // ---------- CHIMNEYS ----------
  function chimenea(x0, x1, z0, z1, h, col){
    caja(x0, x1, TOP, h, z0, z1, 'liso', col);
    pano('frente', x0 + 0.18, x1 - 0.18, h - 0.55, h - 0.18, z0 - 0.015, 'liso', 0x2a2826);
    pano('izq', z0 + 0.18, z1 - 0.18, h - 0.55, h - 0.18, x0 - 0.015, 'liso', 0x2a2826);
  }
  chimenea(1.4, 2.3, 1.3, 2.2, 15.8, W);
  chimenea(1.3, 2.1, 19.9, 20.8, 15.0, W);
  caja(7.6, 8.2, 14.4, 16.6, 5.6, 6.2, 'liso', 0x8f6a5c);

  // ---------- FLAT ROOF FINISHES ----------
  techo(1.2, 10, 1.0, za, TOP + 0.02, 'concreto', GRIS);
  techo(1.2, 13.45, zb, 21.15, TOP + 0.02, 'concreto', GRIS);
  techo(6.05, 13.45, 21.4, 26.45, TOP + 0.02, 'concreto', GRIS);
}

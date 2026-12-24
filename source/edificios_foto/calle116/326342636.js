export const medidas = { ancho: 14.1, fondo: 20.4, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a44, BR2 = 0x8c4e3b, CON = 0xa3968a, WH = 0xd3d4d4, FR = 0xd9dad8;
  const GL = 0x6f7f88, DK = 0x35322f, ROOF = 0x8b8780;
  const XL = 0.15, XR = 13.9, ZF = 1.25, ZB = 20.2;
  const F = [5.0, 7.7, 10.4], TOP = 13.1, PAR = 14.15;
  const GX = 13.1, GZ = 1.7;

  // ---------- Base: garage level + ground floor, set back under the upper floors ----------
  caja(3.8, GX, 0, 5.0, GZ, ZB, 'ladrillo', BR2);
  caja(XL, 3.8, 0, 5.0, GZ, 7.4, 'ladrillo', BR2);
  caja(XL, 3.8, 0, 5.0, 12.6, ZB, 'ladrillo', BR2);

  // ---------- Upper floors ----------
  caja(3.8, XR, 5.0, TOP, ZF, ZB, 'ladrillo', BR);
  caja(XL, 3.8, 5.0, TOP, ZF, 7.4, 'ladrillo', BR);
  caja(XL, 3.8, 5.0, TOP, 12.6, ZB, 'ladrillo', BR);

  // concrete edge beam under the overhang
  caja(XL, XR + 0.04, 4.86, 5.06, ZF - 0.04, GZ + 0.05, 'concreto', CON);
  caja(GX - 0.05, XR + 0.04, 4.86, 5.06, GZ, ZB, 'concreto', CON);

  // ---------- Roof slab, concrete band and brick parapet ----------
  caja(3.8, XR + 0.07, TOP, TOP + 0.2, ZF - 0.07, ZB, 'concreto', CON);
  caja(XL, 3.8, TOP, TOP + 0.2, ZF - 0.07, 7.4, 'concreto', CON);
  caja(XL, 3.8, TOP, TOP + 0.2, 12.6, ZB, 'concreto', CON);
  techo(4.0, XR - 0.2, ZF + 0.2, ZB - 0.2, TOP + 0.22, 'concreto', ROOF);
  const P0 = TOP + 0.2, t = 0.2;
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, P0, PAR, z0, z1, 'ladrillo', BR);
    caja(x0, x1, PAR, PAR + 0.07, z0, z1, 'concreto', CON);
  };
  par(XL, XR, ZF, ZF + t);
  par(XR - t, XR, ZF + t, ZB - t);
  par(XL, XR, ZB - t, ZB);
  par(XL, XL + t, ZF + t, 7.4);
  par(XL + t, 3.8, 7.4 - t, 7.4);
  par(3.8, 3.8 + t, 7.4 - t, 12.6 + t);
  par(XL + t, 3.8, 12.6, 12.6 + t);
  par(XL, XL + t, 12.6, ZB - t);

  // ---------- Stepped rooftop volumes ----------
  caja(8.4, 13.85, P0, 16.35, 7.4, 13.0, 'ladrillo', BR);
  caja(8.35, 13.9, 16.35, 16.5, 7.35, 13.05, 'concreto', CON);
  caja(8.8, 13.85, P0, 15.4, 13.0, 16.3, 'ladrillo', BR);
  caja(8.75, 13.9, 15.4, 15.52, 13.0, 16.35, 'concreto', CON);
  ventana('der', 11.0, 11.8, 14.75, 15.85, 13.85, {vidrio: GL, marco: FR});
  pano('der', 8.2, 9.8, 14.4, 15.2, 13.87, 'liso', DK);
  ventana('frente', 9.4, 12.8, 14.3, 15.8, 7.4, {vidrio: GL, marco: FR, nx: 3});
  ventana('izq', 8.6, 11.6, 14.2, 15.8, 8.4, {vidrio: GL, marco: FR, nx: 3});

  // ---------- Front: white projecting bays with a slanted right return ----------
  const bx0 = 5.6, bx1 = 11.6, bx2 = 12.4, bz = 0.2;
  const slab = (y, m, c) => cuad([bx0, y, bz], [bx1, y, bz], [bx2, y, ZF], [bx0, y, ZF], m, c);
  for (let k = 0; k < 3; k++) {
    const y0 = F[k] - 0.12, y1 = F[k] + 0.95, y2 = F[k] + 2.58;
    // spandrel
    caja(bx0, bx1, y0, y1, bz, ZF, 'liso', WH);
    cuad([bx1, y0, bz], [bx2, y0, ZF], [bx2, y1, ZF], [bx1, y1, bz], 'liso', WH);
    slab(y0, 'liso', WH);
    slab(y1, 'liso', WH);
    // glazing
    ventana('frente', bx0 + 0.05, bx1 - 0.05, y1, y2, bz + 0.08,
      {vidrio: GL, marco: FR, nx: 5, grosor: 0.08});
    pano('izq', bz + 0.08, ZF, y1, y2, bx0 + 0.03, 'vidrio', GL);
    cuad([bx1, y1, bz + 0.08], [bx2 - 0.06, y1, ZF], [bx2 - 0.06, y2, ZF], [bx1, y2, bz + 0.08], 'vidrio', GL);
    caja(bx1 - 0.1, bx1 + 0.02, y1, y2, bz + 0.02, bz + 0.16, 'metal', FR);
    caja(bx0, bx0 + 0.1, y1, y2, bz + 0.02, bz + 0.16, 'metal', FR);
    caja(bx2 - 0.12, bx2 - 0.02, y1, y2, ZF - 0.08, ZF, 'metal', FR);
  }
  // cap over the top bay
  caja(bx0, bx1, F[2] + 2.58, TOP + 0.2, bz, ZF, 'concreto', CON);
  cuad([bx1, F[2] + 2.58, bz], [bx2, F[2] + 2.58, ZF], [bx2, TOP + 0.2, ZF], [bx1, TOP + 0.2, bz], 'concreto', CON);
  slab(TOP + 0.21, 'concreto', CON);
  slab(F[2] + 2.58, 'concreto', CON);

  // front: brick part on the left
  for (let k = 0; k < 3; k++) {
    ventana('frente', 1.2, 4.4, F[k] + 0.95, F[k] + 2.35, ZF, {vidrio: GL, marco: FR, nx: 3});
    caja(1.1, 4.5, F[k] + 0.85, F[k] + 0.95, ZF - 0.1, ZF, 'concreto', CON);
  }

  // ---------- Front ground levels ----------
  const garage = (cara, a0, a1, h, p, s) => {
    pano(cara, a0, a1, 0, h, p + s * 0.03, 'metal', 0x65503f);
    for (let y = 0.3; y < h - 0.1; y += 0.3) {
      if (cara === 'frente') caja(a0, a1, y, y + 0.03, p - 0.06, p, 'metal', 0x4b3b30);
      else caja(p, p + 0.06, y, y + 0.03, a0, a1, 'metal', 0x463c36);
    }
  };
  garage('frente', 6.0, 9.3, 2.2, GZ, -1);
  caja(5.9, 9.4, 2.2, 2.38, GZ - 0.1, GZ, 'concreto', CON);
  const grille = (a0, a1, y0, y1) => {
    for (let x = a0 + 0.2; x < a1 - 0.05; x += 0.2)
      caja(x, x + 0.025, y0, y1, GZ - 0.1, GZ, 'metal', FR);
    caja(a0, a1, (y0 + y1) / 2, (y0 + y1) / 2 + 0.03, GZ - 0.1, GZ, 'metal', FR);
  };
  const gw = [[1.4, 4.2], [6.3, 8.9], [10.3, 12.5]];
  for (let i = 0; i < gw.length; i++) {
    const a = gw[i][0], b = gw[i][1];
    ventana('frente', a, b, 3.0, 4.5, GZ, {vidrio: GL, marco: FR, nx: 3});
    caja(a - 0.1, b + 0.1, 2.9, 3.0, GZ - 0.12, GZ, 'concreto', CON);
    grille(a, b, 3.0, 4.5);
  }
  // brick planter beside the garage
  caja(9.7, 13.0, 0, 0.75, 0.4, GZ, 'ladrillo', BR2);
  techo(9.85, 12.85, 0.55, GZ, 0.77, 'liso', 0x4d5a35);

  // ---------- Right side: long brick facade with window strips ----------
  const seg = [[5.8, 8.35], [8.75, 11.15], [11.35, 13.55], [13.85, 16.0]];
  for (let k = 0; k < 3; k++) {
    const y0 = F[k] + 0.8, y1 = F[k] + 2.3;
    for (let i = 0; i < 4; i++)
      ventana('der', seg[i][0], seg[i][1], y0, y1, XR, {vidrio: GL, marco: FR, nx: 2, grosor: 0.08});
    // pale posts between windows
    for (let i = 0; i < 3; i++)
      caja(XR, XR + 0.05, y0, y1, seg[i][1], seg[i + 1][0], 'liso', 0xc3c2bd);
    caja(XR, XR + 0.12, y0 - 0.1, y0, 5.7, 16.1, 'concreto', CON);
    // small bathroom windows at both ends
    ventana('der', 4.1, 4.85, F[k] + 1.2, F[k] + 2.05, XR, {vidrio: GL, marco: FR});
    ventana('der', 17.3, 17.95, F[k] + 1.2, F[k] + 2.05, XR, {vidrio: GL, marco: FR});
  }

  // right side, lower levels: garage, raised entrance, windows
  garage('der', 2.6, 6.0, 2.1, GX, 1);
  caja(GX, GX + 0.1, 2.1, 2.28, 2.5, 6.1, 'concreto', CON);
  ventana('der', 5.6, 7.3, 2.9, 4.45, GX, {vidrio: GL, marco: FR, nx: 3});
  caja(GX, GX + 0.1, 2.8, 2.9, 5.5, 7.4, 'concreto', CON);
  // steps up to the entrance landing
  for (let i = 0; i < 8; i++)
    caja(GX, 13.95, 0, 0.225 * (i + 1), 6.4 + i * 0.28, 6.4 + (i + 1) * 0.28, 'concreto', 0x94887d);
  caja(GX, 13.95, 0, 1.8, 8.64, 11.6, 'ladrillo', BR2);
  techo(GX, 13.95, 8.64, 11.6, 1.82, 'concreto', 0x94887d);
  baranda('der', 9.9, 11.6, 1.8, 13.9, {alto: 0.9, color: DK, cada: 0.15});
  // entrance
  caja(GX, GX + 0.06, 1.8, 4.6, 8.7, 11.3, 'liso', 0xb9b4ab);
  ventana('der', 8.8, 9.9, 1.85, 4.5, GX + 0.06, {vidrio: GL, marco: FR, ny: 2});
  ventana('der', 9.95, 11.2, 1.85, 4.5, GX + 0.06, {vidrio: 0x3c4448, marco: DK, nx: 2});
  // planter and rear ground-floor window
  caja(GX, 13.95, 0, 2.0, 11.6, 17.2, 'ladrillo', BR2);
  techo(GX, 13.8, 11.75, 17.05, 2.02, 'liso', 0x4d5a35);
  ventana('der', 14.0, 16.3, 2.9, 4.45, GX, {vidrio: GL, marco: FR, nx: 3});
  caja(GX, GX + 0.1, 2.8, 2.9, 13.9, 16.4, 'concreto', CON);

  // ---------- Back ----------
  for (let k = 0; k < 4; k++) {
    const y = k === 0 ? 2.1 : F[k - 1];
    const w = [[1.2, 3.6], [5.0, 7.6], [9.6, 12.2]];
    for (let i = 0; i < 3; i++) {
      ventana('fondo', w[i][0], w[i][1], y + 0.95, y + 2.3, ZB, {vidrio: GL, marco: FR, nx: 2});
      caja(w[i][0] - 0.1, w[i][1] + 0.1, y + 0.85, y + 0.95, ZB, ZB + 0.1, 'concreto', CON);
    }
  }

  // ---------- Left: blank party walls, windows only inside the light well ----------
  for (let k = 0; k < 4; k++) {
    const y = k === 0 ? 2.1 : F[k - 1];
    ventana('izq', 8.3, 9.7, y + 1.0, y + 2.25, 3.8, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', 10.4, 11.8, y + 1.0, y + 2.25, 3.8, {vidrio: GL, marco: FR, nx: 2});
  }
}

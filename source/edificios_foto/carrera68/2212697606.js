export const medidas = { ancho: 8, fondo: 5, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5674a, BR2 = 0xa65a40, BRD = 0x8f4c37;
  const CON = 0xb9b0a0, GRIS = 0x8b8d8c, OSC = 0x3b4146;
  const VID = 0x46586a, VID2 = 0x5d7488, MAR = 0x33383c;
  const X0 = 0.1, X1 = 7.9, ZB = 4.9;

  // ---------- Low left wing ----------
  caja(X0, 2.75, 0, 6.6, 0.4, ZB, 'ladrillo', BR2);
  caja(X0, 2.6, 6.6, 7.7, 2.4, ZB, 'ladrillo', BR);
  caja(X0, 2.3, 6.6, 6.85, 0.4, 0.6, 'ladrillo', BR2);
  caja(X0, 0.3, 6.6, 6.85, 0.6, 2.4, 'ladrillo', BR2);
  techo(0.3, 2.3, 0.6, 2.4, 6.62, 'concreto', GRIS);
  caja(X0, 2.6, 7.7, 7.78, 2.4, ZB, 'concreto', CON);

  // louvred panel on the upper part of the wing
  pano('frente', 0.3, 2.0, 4.1, 6.1, 0.38, 'liso', 0x6f7068);
  for (let i = 0; i < 10; i++) {
    const y = 4.12 + i * 0.2;
    caja(0.3, 2.0, y, y + 0.1, 0.28, 0.4, 'metal', 0xaaa898);
  }
  caja(1.12, 1.18, 4.1, 6.12, 0.26, 0.4, 'metal', 0x8d8b7e);

  // first floor strip and ground floor of the wing
  ventana('frente', 0.35, 2.15, 2.75, 3.4, 0.4, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  ventana('frente', 0.35, 1.25, 0.5, 2.2, 0.4, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('frente', 1.4, 2.3, 0.5, 2.2, 0.4, {vidrio: VID, marco: MAR, nx: 2, ny: 2});

  // ---------- Leaning brick pier ----------
  const H = 11.9;
  const bl = 2.45, br = 3.25, tl = 2.0, tr = 2.9;
  cuad([bl, 0, 0], [br, 0, 0], [tr, H, 0], [tl, H, 0], 'ladrillo', BR);
  cuad([bl, 0, ZB], [br, 0, ZB], [tr, H, ZB], [tl, H, ZB], 'ladrillo', BR);
  cuad([bl, 0, 0], [bl, 0, ZB], [tl, H, ZB], [tl, H, 0], 'ladrillo', BR2);
  cuad([br, 0, 0], [br, 0, ZB], [tr, H, ZB], [tr, H, 0], 'ladrillo', BRD);
  techo(tl, tr, 0, ZB, H, 'concreto', CON);

  // ---------- Recessed glazed slot ----------
  const zs = 0.8;
  caja(2.7, 4.6, 0, 11.3, zs, ZB, 'liso', OSC);
  const pisos = [2.9, 5.7, 8.5];
  for (let k = 0; k < 3; k++) {
    const y = pisos[k];
    const izq = br + (tr - br) * (y / H) + 0.02;
    ventana('frente', izq, 4.5, y + 0.4, y + 2.55, zs, {vidrio: k === 2 ? VID2 : VID, marco: MAR, nx: 3, ny: 3});
    // floor edge
    caja(izq - 0.08, 4.55, y - 0.02, y + 0.26, zs - 0.18, zs + 0.05, 'concreto', 0x77756f);
  }
  // beam closing the slot at the top
  caja(2.8, 4.6, 11.1, 11.75, 0.3, 0.95, 'ladrillo', BRD);

  // entrance
  ventana('frente', 3.3, 4.5, 0.05, 2.3, zs, {vidrio: VID, marco: 0x24282b, nx: 2, ny: 1});
  caja(3.1, 4.7, 2.42, 2.58, -0.7, zs + 0.05, 'metal', 0x55595b);
  caja(3.2, 4.55, 0, 0.05, 0.1, zs + 0.05, 'concreto', CON);

  // ---------- Main brick tower ----------
  const T = 11.55;
  caja(4.5, X1, 0, T, 0, ZB, 'ladrillo', BR);
  // parapet and coping
  caja(4.5, X1, T, 11.9, 0, 0.2, 'ladrillo', BR);
  caja(4.5, X1, T, 11.9, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(4.5, 4.7, T, 11.9, 0.2, ZB - 0.2, 'ladrillo', BR2);
  caja(X1 - 0.2, X1, T, 11.9, 0.2, ZB - 0.2, 'ladrillo', BR2);
  caja(4.5, X1, 11.9, 12, 0, 0.22, 'concreto', CON);
  caja(4.5, X1, 11.9, 12, ZB - 0.22, ZB, 'concreto', CON);
  caja(4.5, 4.72, 11.9, 12, 0.22, ZB - 0.22, 'concreto', CON);
  caja(X1 - 0.22, X1, 11.9, 12, 0.22, ZB - 0.22, 'concreto', CON);
  techo(4.7, X1 - 0.2, 0.2, ZB - 0.2, T + 0.02, 'concreto', GRIS);
  techo(2.8, 4.5, 0.95, ZB, 11.32, 'concreto', GRIS);
  // rooftop service box
  caja(5.6, 6.9, T, 11.95, 2.2, 3.6, 'metal', 0x9a9c9b);

  // high strip window
  ventana('frente', 4.75, 6.5, 10.35, 11.05, 0, {vidrio: VID, marco: MAR, nx: 4, ny: 1});

  // small square windows, one column
  const ys = [3.55, 6.1, 8.55];
  for (let k = 0; k < 3; k++) {
    ventana('frente', 5.15, 5.75, ys[k], ys[k] + 0.62, 0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    caja(5.08, 5.82, ys[k] - 0.1, ys[k], -0.07, 0.02, 'concreto', CON);
  }

  // ground floor of the tower
  ventana('frente', 5.95, 7.5, 0.7, 2.2, 0, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  caja(5.88, 7.57, 0.6, 0.7, -0.07, 0.02, 'concreto', CON);
  // blue information panels beside the entrance
  pano('frente', 4.8, 5.35, 0.9, 2.0, -0.03, 'liso', 0x2f5f9e);
  caja(4.76, 5.39, 0.86, 2.04, -0.02, 0.02, 'metal', 0xd5d8da);
  pano('frente', 2.62, 3.02, 1.0, 1.9, -0.03, 'liso', 0x2f5f9e);
  caja(2.59, 3.05, 0.97, 1.93, -0.02, 0.02, 'metal', 0xd5d8da);

  // ---------- Right side ----------
  for (let k = 0; k < 4; k++) {
    const y = 0.9 + k * 2.75;
    ventana('der', 0.8, 2.1, y, y + 1.3, X1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('der', 2.9, 4.2, y, y + 1.3, X1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }

  // ---------- Left side ----------
  for (let k = 0; k < 2; k++) {
    const y = 0.9 + k * 2.9;
    ventana('izq', 1.0, 2.2, y, y + 1.2, X0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 3.1, 4.3, y, y + 1.2, X0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }

  // ---------- Back ----------
  rejilla(4.7, 7.7, 0.5, 11.3, 2, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0.7});
  ventana('fondo', 0.6, 1.9, 3.8, 5.1, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  pano('fondo', 0.8, 1.7, 0, 2.1, ZB + 0.02, 'metal', 0x5a5f62);
}

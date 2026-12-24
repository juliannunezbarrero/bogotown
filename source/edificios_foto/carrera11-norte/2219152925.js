export const medidas = { ancho: 19.9, fondo: 24.5, alto: 22.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa65a40, BR2 = 0x96492f, CON = 0x918f88, CONL = 0xa5a197;
  const ORA = 0xb8693f, MET = 0xc3c6c8, VID = 0x7d8b94, VOSC = 0x3a4348;
  const SOF = 0xaaa79f, OSC = 0x1c1a1a, ROOF = 0x77736c;
  const H = 2.75, N = 6, B = 2.7, T = 19.7;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Massing: H-shaped plan with two side light wells ----------
  caja(0.05, 19.88, B, T, 1.6, 11.9, 'ladrillo', BR);
  caja(0.05, 19.88, 0, B, 6, 11.9, 'ladrillo', BR);
  caja(4.0, 16.15, B, T, 0.2, 1.6, 'ladrillo', BR);
  caja(4.7, 15.3, 0, T, 11.9, 15, 'ladrillo', BR);
  caja(0.1, 19.78, 0, T, 15, 24.35, 'ladrillo', BR);

  // party-wall fins enclosing balconies and the covered driveway
  caja(0.02, 0.27, 0, T, 0.15, 1.6, 'ladrillo', BR);
  caja(19.63, 19.88, 0, T, 0.15, 1.6, 'ladrillo', BR);
  caja(0.05, 0.27, 0, B, 1.6, 6, 'ladrillo', BR);
  caja(19.63, 19.88, 0, B, 1.6, 6, 'ladrillo', BR);
  caja(0.27, 0.65, 0, B, 0.6, 1.3, 'ladrillo', BR);

  // rendered right-hand party wall
  pano('der', 0.15, 6, B, T, 19.9, 'liso', ORA);
  pano('der', 0.15, 6, 0, B, 19.9, 'liso', ORA);
  pano('der', 6, 11.9, 0, T, 19.9, 'liso', ORA);
  pano('der', 15, 24.35, 0, T, 19.8, 'liso', ORA);

  // ---------- Main facade: central body ----------
  const piers = [[4.0, 4.85], [9.75, 10.7], [15.35, 16.15]];
  for (const [a, b] of piers) caja(a, b, B, 19.4, 0, 0.25, 'ladrillo', BR);
  const bays = [[4.85, 9.75, 7.1], [10.7, 15.35, 13.2]];
  for (const [a, b] of bays) caja(a, b, B, 3.82, 0, 0.2, 'ladrillo', BR);
  caja(4.0, 16.15, B, 2.95, -0.025, 0.02, 'ladrillo', BR2);
  for (const [a, b] of bays) caja(a - 0.12, b + 0.12, 3.82, 3.9, -0.04, 0.2, 'ladrillo', BR2);

  const win = (a, b, y0, y1, right) => {
    ventana('frente', a, b, y0, y1, 0.2, {vidrio: VID, marco: MET, grosor: 0.06, saliente: 0.06});
    const yr = y0 + 0.3;
    caja(a, b, yr, yr + 0.05, 0.12, 0.2, 'metal', MET);
    const xv = right ? b - 0.45 : a + 0.4;
    caja(xv, xv + 0.06, yr, y1, 0.12, 0.2, 'metal', MET);
  };
  for (let k = 0; k < N; k++) {
    const y0 = 3.9 + H * k, y1 = y0 + 1.72;
    for (const [a, b, m] of bays) {
      win(a + 0.03, m - 0.1, y0, y1, true);
      win(m + 0.1, b - 0.03, y0, y1, false);
      caja(m - 0.1, m + 0.1, y0, y1, 0.07, 0.2, 'concreto', CONL);
      if (k < N - 1) {
        caja(a, b, y1, y0 + H, 0.08, 0.2, 'concreto', CON);
        caja(a, b, y0 + H - 0.04, y0 + H, 0.04, 0.2, 'concreto', CONL);
      }
    }
  }

  // ---------- Balconies ----------
  const balc = [[0.27, 4.0, 1.25, 3.9], [16.15, 19.63, 16.25, 18.75]];
  for (const [a, b, d0, d1] of balc) {
    for (let k = 0; k < N; k++) {
      const yb = B + H * k, yt = yb + 0.65;
      caja(a, b, yb, yt, 0.13, 1.6, 'concreto', CONL);
      soffit(a, b, 0.13, 1.6, yb - 0.01, 0xb9b6ae);
      ventana('frente', d0, d1, yt, yt + 2.0, 1.6, {vidrio: 0x59656b, marco: MET, grosor: 0.06, nx: 3});
      // horizontal-bar steel railing
      for (let i = 0; i < 6; i++) {
        const y = yt + 0.13 + i * 0.145;
        caja(a, b, y, y + 0.022, 0.21, 0.235, 'metal', MET);
      }
      caja(a, b, yt + 0.97, yt + 1.02, 0.19, 0.25, 'metal', MET);
      for (let i = 0; i < 4; i++) {
        const x = a + 0.05 + (b - a - 0.14) * i / 3;
        caja(x, x + 0.04, yt, yt + 0.97, 0.2, 0.24, 'metal', MET);
      }
    }
    caja(a, b, 19.35, T, 0.15, 1.6, 'ladrillo', BR);
    soffit(a, b, 0.15, 1.6, 19.34, 0xb9b6ae);
  }

  // ---------- Parapets and roof ----------
  caja(4.0, 16.15, 19.4, 20.45, 0, 0.3, 'ladrillo', BR);
  caja(4.0, 4.25, T, 20.45, 0.3, 1.6, 'ladrillo', BR);
  caja(15.9, 16.15, T, 20.45, 0.3, 1.6, 'ladrillo', BR);
  caja(3.98, 16.17, 20.45, 20.5, 0, 0.32, 'ladrillo', BR2);
  const par = (x0, x1, z0, z1, c) => {
    caja(x0, x1, T, 20.15, z0, z1, 'ladrillo', c || BR);
  };
  par(0.02, 4.0, 0.15, 0.37);
  par(16.15, 19.88, 0.15, 0.37);
  par(0.05, 0.27, 0.37, 11.9);
  par(19.66, 19.88, 0.37, 11.9, ORA);
  par(0.27, 4.7, 11.68, 11.9);
  par(15.3, 19.66, 11.68, 11.9);
  par(4.7, 4.92, 11.68, 15.22);
  par(15.08, 15.3, 11.68, 15.22);
  par(0.1, 4.7, 15, 15.22);
  par(15.3, 19.78, 15, 15.22);
  par(0.1, 0.32, 15.22, 24.35);
  par(19.56, 19.78, 15.22, 24.35, ORA);
  par(0.32, 19.56, 24.13, 24.35);
  techo(0.27, 19.66, 0.37, 11.68, T + 0.02, 'concreto', ROOF);
  techo(4.92, 15.08, 11.68, 15.22, T + 0.02, 'concreto', ROOF);
  techo(0.32, 19.56, 15.22, 24.13, T + 0.02, 'concreto', ROOF);
  // stair and lift housing, out of sight from the street
  caja(8, 12, T, 22, 11, 15, 'ladrillo', BR);
  caja(7.9, 12.1, 22, 22.1, 10.9, 15.1, 'concreto', CON);
  pano('frente', 8.5, 9.4, T + 0.02, 21.7, 10.98, 'metal', 0x6d7173);

  // ---------- Ground floor: covered driveway and lobby ----------
  soffit(0.27, 19.63, 0.15, 6, B - 0.01, SOF);
  caja(4.35, 5.15, 0, B, 0.5, 1.3, 'ladrillo', BR);
  caja(4.5, 4.9, 0, 0.95, 1.3, 4.2, 'ladrillo', BR);
  caja(4.35, 5.25, 0, B, 4.2, 6, 'ladrillo', BR);
  caja(13.1, 13.7, 0, B, 0.8, 1.4, 'concreto', CONL);
  pano('frente', 0.27, 4.35, 0, 2.45, 5.97, 'liso', OSC);
  pano('frente', 5.25, 19.63, 0, B, 5.97, 'concreto', 0x7d7871);
  // garage shutter
  pano('frente', 5.8, 8.7, 0, 2.4, 5.94, 'liso', OSC);
  for (let i = 0; i < 16; i++) {
    const y = 0.08 + i * 0.145;
    caja(5.8, 8.7, y, y + 0.055, 5.88, 5.97, 'metal', 0x5b5a56);
  }
  for (const x of [5.75, 7.22, 8.68]) caja(x, x + 0.07, 0, 2.42, 5.86, 5.97, 'metal', 0x3c3d3e);
  // lobby glazing and entrance
  ventana('frente', 8.85, 10.4, 0.1, 2.45, 5.95, {vidrio: VOSC, marco: 0x8f9395, nx: 2});
  ventana('frente', 11.8, 13.8, 0, 2.45, 5.95, {vidrio: VOSC, marco: 0x4a4c4e, nx: 2});
  caja(12.7, 12.74, 0.8, 1.6, 5.82, 5.95, 'metal', MET);
  ventana('frente', 15.4, 19.4, 0.4, 2.45, 5.95, {vidrio: VOSC, marco: MET, nx: 3});

  // planter with the concrete name wall
  caja(10.4, 19.63, 0, 0.3, 0.35, 3.2, 'concreto', CONL);
  techo(10.55, 19.5, 0.65, 3.05, 0.32, 'liso', 0x4f6b35);
  caja(11.1, 14.9, 0, 1.35, 0.25, 0.6, 'concreto', CONL);
  caja(11.88, 14.17, 0.4, 1.2, 0.21, 0.25, 'metal', 0xb9b6af);
  aviso('frente', 11.93, 14.12, 0.74, 1.17, 0.2, 'PORTAL 121', {fondo: 0xb9b6af, tinta: 0x1d1d1d});
  aviso('frente', 11.93, 14.12, 0.43, 0.74, 0.2, 'CRA. 11 No. 121-49', {fondo: 0xb9b6af, tinta: 0x1d1d1d});

  // ---------- Light wells ----------
  for (let k = 0; k < N; k++) {
    const y0 = 3.9 + H * k, y1 = y0 + 1.5;
    const o = {vidrio: VID, marco: MET, nx: 2};
    ventana('izq', 12.5, 14.4, y0, y1, 4.7, o);
    ventana('der', 12.5, 14.4, y0, y1, 15.3, o);
    ventana('fondo', 1.6, 3.4, y0, y1, 11.9, o);
    ventana('fondo', 16.6, 18.4, y0, y1, 11.9, o);
    ventana('frente', 1.6, 3.4, y0, y1, 15, o);
    ventana('frente', 16.6, 18.4, y0, y1, 15, o);
  }

  // ---------- Rear facade (inferred, same rhythm) ----------
  const rear = [[0.9, 4.5], [5.3, 9.5], [10.4, 14.6], [15.4, 19.0]];
  for (const [a, b] of rear) {
    for (let k = 0; k < N; k++) {
      const y0 = 3.9 + H * k, y1 = y0 + 1.72;
      ventana('fondo', a, b, y0, y1, 24.35, {vidrio: VID, marco: MET, nx: 3});
      if (k < N - 1) pano('fondo', a, b, y1, y0 + H, 24.37, 'concreto', CON);
    }
    ventana('fondo', a, b, 0.5, 2.4, 24.35, {vidrio: VOSC, marco: MET, nx: 3});
  }
}

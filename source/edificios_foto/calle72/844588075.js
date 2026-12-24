export const medidas = { ancho: 26.7, fondo: 25.0, alto: 36.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9c9488, CON2 = 0x8b857b, LAD = 0xa8623f, LAD2 = 0x98583a;
  const VID = 0x4c6668, VERDE = 0x5f9488, TEAL = 0x86b3a8, OSC = 0x33413f;
  const MET = 0xa3a8ac, MAR = 0x5d676a, GRIS = 0x9d9c9b, PANEL = 0x7f858b;
  const Y0 = 8.2, H = 3.2, N = 8, HV = 1.9, R = 32.8;

  // ---------- Main volumes ----------
  caja(2.8, 20.4, 0, R, 2.4, 18.2, 'concreto', CON2);
  caja(10.1, 20.7, 0, R, 4.5, 20.4, 'concreto', CON2);
  // brick core at the left, rising above the roof, and rear wing
  caja(0, 5, 0, 35, 3.2, 12, 'ladrillo', LAD);
  caja(0, 5, 35, 36.1, 3.2, 12, 'metal', 0xa9b7b8);
  caja(0, 5, 36.1, 36.2, 3.15, 12.05, 'metal', PANEL);
  rejilla(0.1, 4.9, 35.1, 36.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: 0x9fb8ba, marco: MET, grosor: 0.05, saliente: 0.04});
  });
  caja(0, 5, 0, R, 12, 24.8, 'ladrillo', LAD2);
  // front brick pier (stands on the podium)
  caja(14.9, 18, 7.6, 33.2, 1.8, 4.5, 'ladrillo', LAD);
  // side brick pier (reaches the ground)
  caja(18.5, 21.15, 0, 33.2, 4.4, 7.6, 'ladrillo', LAD);
  caja(14.85, 18.05, 33.2, 33.3, 1.75, 4.5, 'concreto', CON);
  caja(18.45, 21.2, 33.2, 33.3, 4.35, 7.65, 'concreto', CON);
  // white square panels at the top of the piers
  caja(15.8, 17.2, 31.4, 32.4, 1.72, 1.8, 'liso', 0xd9dcda);
  caja(21.15, 21.23, 31.4, 32.4, 5.3, 6.7, 'liso', 0xd9dcda);
  // glass corner prism
  caja(18, 20.5, 7.6, 33.1, 2.2, 4.5, 'vidrio', VID);
  caja(18, 20.6, 33.1, 33.25, 2.1, 4.5, 'metal', PANEL);

  // ---------- Tower base ----------
  caja(2.6, 14.9, 7.6, Y0, 1.95, 2.4, 'concreto', CON);
  caja(14.8, 20.65, 7.6, Y0 - 0.02, 1.7, 2.4, 'concreto', CON);
  caja(20.4, 20.65, 7.6, Y0 - 0.02, 2.4, 4.4, 'concreto', CON);

  // ---------- 8 typical storeys ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H, yv = y + HV;
    const yb = i === N - 1 ? R + 0.25 : y + H;

    // front: three large bays, each split in panes
    rejilla(2.8, 14.9, y, yv, 3, 1, (a0, a1, b0, b1) => {
      ventana('frente', a0, a1, b0, b1, 2.4, {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 3});
    });
    caja(2.7, 14.9, y + 0.5, y + 0.6, 2.12, 2.4, 'metal', MET);
    caja(2.7, 14.9, y, y + 0.09, 1.98, 2.4, 'metal', MET);
    caja(2.6, 14.9, yv, yb, 2.0, 2.4, 'concreto', CON);

    // glass corner: clear panes and pale green spandrels
    ventana('frente', 18, 20.5, y, yv, 2.2, {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 2});
    ventana('der', 2.2, 4.4, y, yv, 20.5, {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 2});
    const yt = i === N - 1 ? 33.05 : y + H - 0.05;
    ventana('frente', 18, 20.5, yv + 0.05, yt, 2.2, {vidrio: TEAL, marco: MAR, grosor: 0.05, saliente: 0.04});
    ventana('der', 2.2, 4.4, yv + 0.05, yt, 20.5, {vidrio: TEAL, marco: MAR, grosor: 0.05, saliente: 0.04});
    for (const r of [0, 0.5, HV]) {
      caja(18, 20.64, y + r, y + r + 0.08, 2.06, 2.2, 'metal', MET);
      caja(20.5, 20.64, y + r, y + r + 0.08, 2.2, 4.4, 'metal', MET);
    }

    // right side: continuous bands
    rejilla(7.6, 20.4, y, yv, 4, 1, (a0, a1, b0, b1) => {
      ventana('der', a0, a1, b0, b1, 20.7, {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 3});
    });
    caja(20.7, 20.95, y + 0.5, y + 0.6, 7.6, 20.4, 'metal', MET);
    caja(20.7, 21.05, y, y + 0.09, 7.6, 20.4, 'metal', MET);
    caja(20.7, 21.05, yv, yb, 7.6, 20.4, 'concreto', CON);

    // back
    rejilla(10.6, 20.2, y + 0.2, yv, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.1, a1 - 0.1, b0, b1, 20.4, {vidrio: VID, marco: MAR, nx: 2});
    });
    ventana('fondo', 5.6, 9.6, y + 0.2, yv, 18.2, {vidrio: VID, marco: MAR, nx: 3});
    ventana('fondo', 1.6, 3.4, y + 0.4, yv, 24.8, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- Podium: second level ----------
  rejilla(2.8, 20.5, 5.0, 7.0, 5, 1, (a0, a1, b0, b1, i) => {
    ventana('frente', a0, a1, b0, b1, 2.4, {vidrio: i < 2 ? VID : VERDE, marco: MAR, grosor: 0.06, nx: 2});
  });
  caja(2.8, 20.6, 5.35, 5.45, 2.1, 2.4, 'metal', MET);
  ventana('der', 2.4, 4.4, 5.0, 7.0, 20.4, {vidrio: VERDE, marco: MAR, nx: 2});

  // fascia in two pieces, with the building number
  caja(0.7, 8.65, 3.7, 5.0, 1.45, 3.2, 'liso', GRIS);
  caja(8.75, 20.9, 3.7, 5.0, 1.45, 2.4, 'liso', GRIS);
  caja(8.65, 8.75, 3.75, 4.95, 1.55, 2.4, 'liso', 0x3c3d3e);
  caja(20.4, 20.9, 3.7, 5.0, 2.4, 4.4, 'liso', GRIS);
  aviso('frente', 6.5, 7.8, 3.85, 4.85, 1.43, '8-56', {fondo: GRIS, tinta: 0xb8322c});

  // ---------- Ground floor ----------
  rejilla(2.8, 8.7, 0.7, 3.7, 3, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 2.4, {vidrio: OSC, marco: MAR, grosor: 0.06, nx: 2});
  });
  ventana('frente', 8.7, 11, 0.7, 3.7, 2.4, {vidrio: VERDE, marco: MAR, grosor: 0.05, nx: 2});
  ventana('frente', 11, 13, 0.7, 3.0, 2.4, {vidrio: 0x4d7d73, marco: MET, grosor: 0.09, saliente: 0.1, nx: 2});
  ventana('frente', 11, 13, 3.0, 3.7, 2.4, {vidrio: VERDE, marco: MAR, grosor: 0.05});
  caja(11.86, 11.91, 1.4, 2.3, 2.24, 2.4, 'metal', 0xd0d3d4);
  caja(12.09, 12.14, 1.4, 2.3, 2.24, 2.4, 'metal', 0xd0d3d4);
  rejilla(13, 20.4, 0.7, 3.7, 3, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 2.4, {vidrio: VERDE, marco: MAR, grosor: 0.05, nx: 2});
  });
  // pale green columns seen behind the glazing
  for (const x of [8.8, 14.6, 17.5]) pano('frente', x, x + 0.45, 0.75, 3.65, 2.37, 'vidrio', 0x92c8b8);
  ventana('der', 2.4, 4.4, 0.7, 3.7, 20.4, {vidrio: VERDE, marco: MAR, nx: 2});

  // terrace, steps and low concrete walls
  caja(0.7, 20.5, 0, 0.7, 1.1, 3.2, 'concreto', 0x77756f);
  caja(6.2, 18.7, 0, 0.18, -0.1, 1.1, 'concreto', 0x6b6b69);
  caja(6.2, 18.7, 0.18, 0.36, 0.2, 1.1, 'concreto', 0x646463);
  caja(6.2, 18.7, 0.36, 0.53, 0.5, 1.1, 'concreto', 0x5d5d5c);
  caja(6.2, 18.7, 0.53, 0.7, 0.8, 1.1, 'concreto', 0x575756);
  caja(0.7, 6.2, 0, 1.35, -0.3, 1.1, 'concreto', 0xa09a8e);
  caja(18.7, 21, 0, 1.0, -0.1, 1.1, 'concreto', 0xa09a8e);

  // ---------- Large canopy and portal ----------
  caja(0, 20.6, 7.0, 7.6, -0.9, 2.4, 'metal', MET);
  caja(0.1, 20.5, 6.94, 7.0, -0.7, 2.3, 'metal', 0x62676b);
  caja(20.6, 26.7, 7.0, 7.6, -0.9, -0.5, 'metal', MET);
  caja(20.6, 26.7, 7.0, 7.6, 2.0, 2.4, 'metal', MET);
  for (let x = 20.95; x < 25.6; x += 0.36) caja(x, x + 0.08, 7.1, 7.45, -0.5, 2.0, 'metal', PANEL);
  caja(25.7, 26.7, 0, 7.55, -0.85, 2.35, 'metal', PANEL);
  caja(0, 0.7, 0, 7.0, -0.3, 3.2, 'metal', PANEL);
  // panel joints on the portal legs
  for (let y = 1; y < 7; y += 1) {
    pano('frente', 25.7, 26.7, y, y + 0.03, -0.87, 'liso', 0x54595e);
    pano('izq', -0.85, 2.35, y, y + 0.03, 25.68, 'liso', 0x54595e);
    pano('frente', 0, 0.7, y, y + 0.03, -0.32, 'liso', 0x54595e);
  }

  // ---------- Low right annex over the garage entrance ----------
  caja(20.7, 26.5, 0, 5.8, 8.6, 20.4, 'concreto', CON);
  techo(20.7, 26.5, 8.6, 20.4, 5.83, 'concreto', 0x77736b);
  pano('frente', 21.5, 26.0, 0, 2.6, 8.57, 'liso', 0x1f2122);
  caja(21.2, 21.5, 0, 2.7, 8.4, 8.6, 'concreto', CON2);
  caja(26.0, 26.3, 0, 2.7, 8.4, 8.6, 'concreto', CON2);
  caja(21.2, 26.5, 2.6, 3.4, 8.4, 8.6, 'concreto', CON);
  ventana('frente', 21.2, 26.4, 3.4, 4.6, 8.6, {vidrio: VID, marco: MAR, nx: 5});
  caja(21.0, 26.5, 4.6, 6.0, 8.4, 8.6, 'concreto', CON);
  rejilla(9, 20, 3.4, 4.6, 4, 1, (a0, a1, b0, b1) => {
    ventana('der', a0 + 0.15, a1 - 0.15, b0, b1, 26.5, {vidrio: VID, marco: MAR, nx: 2});
  });
  rejilla(10.6, 26, 1.6, 4.4, 5, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, b0, b1, 20.4, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  });
  // tower strip above the annex
  rejilla(7.6, 20.4, 6.0, 7.4, 4, 1, (a0, a1, b0, b1) => {
    ventana('der', a0, a1, b0, b1, 20.7, {vidrio: VID, marco: MAR, nx: 3});
  });
  caja(20.7, 21.05, 7.4, Y0, 7.6, 20.4, 'concreto', CON);

  // ---------- Roof ----------
  techo(5, 18, 4.5, 18.0, R + 0.03, 'concreto', 0x77746d);
  techo(10.1, 20.7, 7.6, 20.2, R + 0.04, 'concreto', 0x77746d);
  caja(2.6, 14.9, R + 0.25, R + 0.37, 1.92, 2.45, 'metal', PANEL);
  caja(20.65, 21.12, R + 0.25, R + 0.37, 7.6, 20.4, 'metal', PANEL);
  caja(10.1, 20.7, R, R + 0.4, 20.15, 20.4, 'concreto', CON);
  caja(5, 10.1, R, R + 0.4, 17.95, 18.2, 'concreto', CON);
  caja(10.1, 10.35, R, R + 0.4, 18.2, 20.15, 'concreto', CON);
  caja(0, 5, R, R + 0.4, 24.55, 24.8, 'ladrillo', LAD2);
  caja(0, 0.25, R, R + 0.4, 12, 24.55, 'ladrillo', LAD2);
  caja(4.75, 5, R, R + 0.4, 12, 24.55, 'ladrillo', LAD2);
  techo(0.25, 4.75, 12, 24.55, R + 0.03, 'concreto', 0x77746d);
  // plant room and equipment
  caja(9, 13.5, R, R + 2.2, 10.5, 15, 'concreto', CON);
  caja(8.9, 13.6, R + 2.2, R + 2.35, 10.4, 15.1, 'concreto', CON2);
  pano('frente', 10.8, 11.7, R + 0.05, R + 2.0, 10.48, 'metal', MAR);
  for (let k = 0; k < 3; k++) {
    caja(15.5, 17, R, R + 1.1, 9.5 + k * 2.6, 11.2 + k * 2.6, 'metal', 0xb4b7b6);
    techo(15.7, 16.8, 9.8 + k * 2.6, 10.9 + k * 2.6, R + 1.12, 'metal', 0x4a4e50);
  }
}

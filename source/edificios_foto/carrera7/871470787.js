export const medidas = { ancho: 23.7, fondo: 26.2, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xae6d50, LAD2 = 0x9c5f46, CON = 0xa39a88, CON2 = 0x8b8373, MAR = 0xb9b09c;
  const VID = 0x2c3536, VCL = 0x7f8c8f, OSC = 0x3a3733, VER = 0x4f6136;
  const X0 = 0.15, X1 = 23.55, ZB = 24.5, W = 1.6, P = 1.0;
  const Y1 = 3.6, H = 2.9, YT = 12.3, YA = 13.9, YP = 16.2;
  const soffit = (a, b, z0, z1, y, c) =>
    cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], 'concreto', c);

  // ---------- Main volumes ----------
  caja(X0, X1, 0, Y1, 3.2, ZB, 'ladrillo', LAD2);
  caja(X0, X1, Y1, YT, W, ZB, 'ladrillo', LAD);
  caja(X0, X1, YT, YA, 3.2, ZB, 'ladrillo', LAD);
  techo(X0, X1, 3.2, ZB, YA + 0.01, 'concreto', 0x8d877b);

  // ---------- Battered brick side walls ----------
  const aleta = (a, b) => {
    for (const x of [a, b]) {
      cuad([x, 0, -1.2], [x, 0, W], [x, YT, W], [x, YT, 0.9], 'ladrillo', LAD2);
    }
    cuad([a, 0, -1.2], [b, 0, -1.2], [b, YT, 0.9], [a, YT, 0.9], 'ladrillo', LAD);
    caja(a, b, 0, YT, W, 3.25, 'ladrillo', LAD2);
  };
  aleta(0.1, 0.55);
  aleta(22.9, 23.6);

  // ---------- First floor slab ----------
  caja(0.55, 22.9, 3.5, 3.9, 0.8, 3.2, 'concreto', CON);
  soffit(0.55, 22.9, 0.8, 3.2, 3.49, CON2);

  // ---------- Left half: projecting window boxes ----------
  const cajas = [[1.4, 3.45], [4.45, 6.5], [7.5, 9.55]];
  const huecos = [[0.6, 1.4], [3.45, 4.45], [6.5, 7.5], [9.55, 10.35]];
  for (let i = 0; i < 3; i++) {
    const f = Y1 + i * H;
    if (i > 0) {
      caja(0.55, 10.4, f - 0.05, f + 0.3, 1.15, W, 'concreto', CON2);
      soffit(0.55, 10.4, 1.15, W, f - 0.06, CON2);
    }
    for (const [a, b] of huecos) {
      ventana('frente', a, b, f + 1.35, f + 2.8, W, { vidrio: VID, marco: OSC, grosor: 0.05 });
      caja(a, b, f + 0.3, f + 1.35, 1.35, W, 'ladrillo', LAD2);
    }
    for (const [a, b] of cajas) {
      const y0 = f + 0.3, y1 = f + 2.8;
      caja(a + 0.1, b - 0.1, y0, y1 - 0.1, 0.72, W, 'ladrillo', LAD);
      caja(a, a + 0.12, y0, y1, 0.6, W, 'concreto', MAR);
      caja(b - 0.12, b, y0, y1, 0.6, W, 'concreto', MAR);
      caja(a + 0.12, b - 0.12, y1 - 0.12, y1, 0.6, W, 'concreto', MAR);
      soffit(a, b, 0.6, W, y0, CON2);
      ventana('frente', a + 0.13, b - 0.13, f + 1.38, y1 - 0.13, 0.72,
        { vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.06 });
    }
  }

  // ---------- Right half: brick planes with a vertical slot ----------
  caja(10.4, 14.4, 3.9, YT, P, W, 'ladrillo', LAD);
  caja(15.7, 22.9, 3.9, YT, P, W, 'ladrillo', LAD);
  caja(14.32, 14.46, 3.9, YT, 0.88, W, 'concreto', CON);
  caja(15.64, 15.78, 3.9, YT, 0.88, W, 'concreto', CON);
  for (let i = 0; i < 3; i++) {
    const f = Y1 + i * H, t = f + 2.85;
    ventana('frente', 10.7, 14.2, t - 0.8, t, P,
      { vidrio: i === 1 ? VCL : VID, marco: MAR, grosor: 0.07, nx: 4 });
    ventana('frente', 15.9, 18.1, t - 0.75, t, P,
      { vidrio: VID, marco: OSC, grosor: 0.06, nx: 2 });
    ventana('frente', 18.3, 22.6, t - 1.7, t, P,
      { vidrio: i === 2 ? 0xa9afa9 : VID, marco: MAR, grosor: 0.08, nx: i === 2 ? 2 : 3 });
    // thin concrete joint at each floor line
    if (i > 0) {
      caja(14.46, 15.64, f - 0.05, f + 0.35, 0.95, W, 'concreto', CON);
      soffit(14.46, 15.64, 0.95, W, f - 0.06, CON2);
    }
    ventana('frente', 14.5, 15.6, f + 0.4, f + 2.75, W,
      { vidrio: VID, marco: MAR, grosor: 0.08, ny: 2 });
    baranda('frente', 14.46, 15.64, f + 0.34, 1.05, { alto: 0.85, color: 0xc4beb0, cada: 0.14 });
  }

  // ---------- Concrete crown band and terrace ----------
  caja(0.1, 23.6, YT, YA, 0.4, 3.2, 'concreto', CON);
  soffit(0.1, 23.6, 0.4, W, YT - 0.01, CON2);
  caja(0.1, 23.6, YT + 0.02, YT + 0.2, 0.34, 0.4, 'concreto', CON2);
  baranda('frente', 0.25, 23.45, YA, 0.65, { alto: 0.75, color: 0xa9b0ae, vidrio: 0x9fb3b0 });
  for (const [a, b, h] of [[0.9, 2.6, 0.45], [12.2, 13.6, 0.4], [16.4, 17.6, 0.5]]) {
    caja(a, b, YA, YA + h, 0.95, 1.45, 'liso', VER);
  }

  // ---------- Penthouse, set back ----------
  caja(X0, 22.6, YA, YP, 4.2, 20, 'ladrillo', LAD);
  caja(X0, 22.6, 15.3, YP, 3.6, 4.2, 'ladrillo', LAD);
  soffit(X0, 22.6, 3.6, 4.2, 15.29, CON2);
  for (let k = 0; k < 7; k++) {
    const a = 0.8 + k * 3.1;
    ventana('frente', a, a + 2.85, 14.0, 15.25, 4.2, { vidrio: VID, marco: MAR, nx: 2 });
  }
  techo(X0 + 0.2, 22.4, 3.8, 19.8, YP + 0.02, 'concreto', 0x8d877b);
  caja(X0, 22.6, YP, YP + 0.1, 3.6, 3.85, 'concreto', CON);
  // left wall climbing from the terrace to the penthouse
  for (const x of [X0, 0.5]) {
    cuad([x, YA, 1.8], [x, YA, 4.2], [x, YP, 4.2], [x, YP, 3.6], 'ladrillo', LAD);
  }
  cuad([X0, YA, 1.8], [0.5, YA, 1.8], [0.5, YP, 3.6], [X0, YP, 3.6], 'ladrillo', LAD);
  // roof planting
  for (const [a, b, h] of [[13.2, 14.4, 0.6], [16, 17, 0.5], [19.4, 21.6, 0.7]]) {
    caja(a, b, YP, YP + h, 4.4, 5.2, 'liso', VER);
  }
  // stair and lift core
  caja(9.5, 13, YP, 17.4, 9, 13, 'ladrillo', LAD2);
  caja(9.4, 13.1, 17.4, 17.55, 8.9, 13.1, 'concreto', CON);
  // radio mast
  const mx = 9.0, mz = 8;
  for (const [dx, dz] of [[0, 0], [0.35, 0], [0.17, 0.3]]) {
    caja(mx + dx, mx + dx + 0.05, YP, 22, mz + dz, mz + dz + 0.05, 'metal', 0x9a9c9e);
  }
  for (let k = 0; k < 11; k++) {
    const y = YP + 0.3 + k * 0.5;
    caja(mx, mx + 0.4, y, y + 0.04, mz, mz + 0.35, 'metal', 0x9a9c9e);
  }
  caja(mx - 1.3, mx + 1.7, 21.3, 21.35, mz, mz + 0.05, 'metal', 0x9a9c9e);
  caja(mx + 0.17, mx + 0.22, 21.95, 22.2, mz, mz + 0.35, 'metal', 0x9a9c9e);

  // ---------- Ground floor ----------
  for (let k = 0; k < 4; k++) {
    const a = 0.65 + k * 2.8;
    ventana('frente', a, a + 2.7, 1.15, 3.4, 3.2, { vidrio: VID, marco: OSC, nx: 2 });
  }
  // long brick planter over a concrete base
  caja(0.55, 11.8, 0, 1.0, -0.8, 3.2, 'liso', 0x4a4a30);
  caja(0.55, 11.8, 0.35, 1.3, -1.1, -0.8, 'ladrillo', LAD);
  caja(0.55, 11.8, 0, 0.35, -1.0, -0.8, 'concreto', CON);
  caja(11.5, 11.8, 0, 1.3, -0.8, 3.2, 'ladrillo', LAD);
  for (let k = 0; k < 9; k++) {
    const a = 0.75 + k * 1.18;
    caja(a, a + 1.05, 1.0, 1.45 + 0.12 * ((k * 2) % 3), -0.6, 0.5, 'liso', k % 2 ? VER : 0x66713f);
  }
  // entrance with steps
  caja(11.8, 15.2, 0, 0.16, 1.2, 3.2, 'concreto', CON);
  caja(11.8, 15.2, 0.16, 0.32, 1.7, 3.2, 'concreto', CON);
  caja(11.8, 15.2, 0.32, 0.48, 2.2, 3.2, 'concreto', CON);
  ventana('frente', 12.1, 15.0, 0.48, 3.0, 3.2, { vidrio: 0x23292a, marco: 0x4b3a2c, grosor: 0.1, nx: 3 });
  // windows right of the entrance
  ventana('frente', 15.4, 18.3, 1.1, 3.0, 3.2, { vidrio: VID, marco: OSC, nx: 3 });
  // brick planter by the entrance
  caja(15.4, 18.0, 0, 0.95, -0.9, 1.2, 'ladrillo', LAD);
  caja(15.6, 17.8, 0.95, 1.3, -0.7, 1.0, 'liso', 0x7d8436);
  // garage and strip window above
  caja(18.6, 18.9, 0, 1.9, 0.4, 3.2, 'ladrillo', LAD);
  pano('frente', 18.9, 22.9, 0, 1.75, 3.17, 'liso', 0x171716);
  for (let k = 0; k < 14; k++) {
    const a = 19.0 + k * 0.28;
    caja(a, a + 0.04, 0, 1.75, 3.08, 3.14, 'metal', 0x2b2b2a);
  }
  caja(18.9, 22.9, 1.75, 2.1, 2.9, 3.2, 'concreto', CON);
  ventana('frente', 18.95, 22.85, 2.15, 3.05, 3.2, { vidrio: VID, marco: OSC, nx: 4 });

  // ---------- Entrance canopy ----------
  caja(11.6, 23.6, 3.1, 3.5, -1.4, 3.2, 'concreto', CON);
  soffit(11.6, 23.6, -1.4, 3.2, 3.09, CON2);
  caja(14.9, 15.25, 0, 3.1, -1.0, -0.6, 'concreto', CON);
  caja(18.15, 18.5, 0, 3.1, -1.0, -0.6, 'concreto', CON);
  aviso('frente', 18.8, 21.2, 3.15, 3.45, -1.42, 'EAST HAPEL', { fondo: CON, tinta: 0x3a352e });

  // ---------- Left side: brick with concrete panels and slim windows ----------
  for (const z of [6, 11, 16]) {
    caja(0.08, X0, 3.6, 11.4, z, z + 2.6, 'concreto', 0xb0a998);
    for (let i = 0; i < 3; i++) {
      const y = Y1 + i * H;
      ventana('izq', z + 2.75, z + 3.45, y + 0.6, y + 2.5, X0, { vidrio: VID, marco: MAR });
    }
  }

  // ---------- Right side: mostly blank party wall ----------
  for (let i = 0; i < 3; i++) {
    const y = Y1 + i * H;
    pano('der', 3.3, ZB, y - 0.05, y + 0.25, X1 + 0.02, 'concreto', CON2);
    for (const z of [9, 15.5]) {
      ventana('der', z, z + 1.6, y + 1.3, y + 2.4, X1, { vidrio: VID, marco: MAR, nx: 2 });
    }
  }

  // ---------- Back ----------
  for (let i = 0; i < 3; i++) {
    const y = Y1 + i * H;
    caja(X0, X1, y - 0.05, y + 0.3, ZB, ZB + 0.08, 'concreto', CON);
  }
  rejilla(0.8, 22.9, Y1, YT, 6, 3, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 1.15, y0 + 2.65, ZB, { vidrio: VID, marco: MAR, nx: 3 });
  });
  for (let k = 0; k < 4; k++) {
    const a = 1.6 + k * 5.4;
    ventana('fondo', a, a + 3.6, 0.9, 2.9, ZB, { vidrio: VID, marco: OSC, nx: 3 });
    ventana('fondo', a, a + 3.6, 14.1, 15.5, 20, { vidrio: VID, marco: MAR, nx: 3 });
  }
  caja(X0, X1, YA, YA + 0.7, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(X0, X0 + 0.2, YA, YA + 0.7, 20, ZB - 0.2, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, YA, YA + 0.7, 3.2, ZB - 0.2, 'ladrillo', LAD);
}

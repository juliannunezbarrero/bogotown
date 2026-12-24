export const medidas = { ancho: 12, fondo: 23.2, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9684c, BRD = 0x8f543d, STU = 0xb58d7d, CON = 0xc9c3b4, DARK = 0x2f2826, SLAT = 0x463c39;
  const MAR = 0xd5d5d0, GL = 0x9fb0ba, GLD = 0x5d6b72, RAIL = 0xa3a39c, ROOF = 0x8b8680;
  const XL = 0.1, XR = 11.93, Z0 = 0.1, ZB = 0.7, Y1 = 3.5, YR = 14.5, YP = 15.0;
  const pisos = [3.9, 6.55, 9.2, 11.85];

  // ---------- main volumes ----------
  caja(XL, XR, 0, Y1, 2.6, 8.7, 'ladrillo', BR);
  caja(XL, XR, Y1, YR, ZB, 8.7, 'ladrillo', BR);
  caja(3.92, 8.18, 0, YR, 8.7, 12.5, 'ladrillo', BR);
  caja(XL, XR, 0, YR, 12.5, 23.03, 'ladrillo', BR);
  // projecting brick bays of the upper facade
  caja(XL, 3.6, Y1, YP, Z0, ZB, 'ladrillo', BR);
  caja(5.75, 6.25, Y1, YP, Z0, ZB, 'ladrillo', BR);
  caja(8.4, XR, Y1, YP, Z0, ZB, 'ladrillo', BR);

  // ---------- ground floor ----------
  const G = 0.5;
  caja(XL, 0.45, 0, Y1, G, 2.6, 'ladrillo', BR);
  caja(0.45, 2.8, 0, Y1, 0.85, 2.6, 'ladrillo', BR);
  caja(2.8, 5.4, 0, Y1, G, 2.6, 'ladrillo', BR);
  caja(7.4, 7.8, 0, Y1, G, 2.6, 'ladrillo', BR);
  caja(7.8, 11.65, 0, Y1, 0.85, 2.6, 'ladrillo', BR);
  caja(11.65, XR, 0, Y1, G, 2.6, 'ladrillo', BR);
  // oblique brick wall leading into the entrance
  cuad([5.4, 0, G], [6.0, 0, 2.6], [6.0, Y1, 2.6], [5.4, Y1, G], 'ladrillo', BR);

  // slatted garage doors
  const garaje = (a, b, m) => {
    const y0 = 0.35, y1 = 3.42, yt = 2.8;
    caja(a, b, 0, y1, 0.78, 0.86, 'metal', DARK);
    for (const [u, v] of [[a, m], [m, b]]) {
      for (let k = 0; k < 15; k++) {
        const y = y0 + 0.12 + k * 0.155;
        caja(u + 0.08, v - 0.08, y, y + 0.09, 0.73, 0.79, 'metal', SLAT);
      }
      for (let k = 0; k < 3; k++) {
        const y = yt + 0.12 + k * 0.155;
        caja(u + 0.08, v - 0.08, y, y + 0.09, 0.73, 0.79, 'metal', SLAT);
      }
    }
    for (const x of [a, m - 0.04, b - 0.08]) caja(x, x + 0.08, y0, y1, 0.7, 0.79, 'metal', DARK);
    caja(a, b, yt - 0.02, yt + 0.07, 0.7, 0.79, 'metal', DARK);
    // access ramp
    inclinado(a, b, 0.02, -1.4, 0.35, 0.8, 'concreto', 0x85827b);
    cuad([a, 0, -1.4], [a, 0, 0.8], [a, 0.35, 0.8], [a, 0.02, -1.4], 'concreto', 0x85827b);
    cuad([b, 0, -1.4], [b, 0, 0.8], [b, 0.35, 0.8], [b, 0.02, -1.4], 'concreto', 0x85827b);
  };
  garaje(0.45, 2.8, 1.62);
  garaje(7.8, 11.65, 9.55);
  caja(9.05, 9.35, 2.05, 2.12, 0.71, 0.75, 'metal', 0xb9a66a);

  // ground floor window
  ventana('frente', 3.15, 5.0, 1.25, 2.05, G, {vidrio: 0x9da5a6, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 3.15, 5.0, 2.05, 3.3, G, {vidrio: GLD, marco: MAR, nx: 2, ny: 1});
  caja(3.05, 5.1, 1.15, 1.25, G - 0.06, G, 'ladrillo', BRD);

  // entrance: steps, dark door, lamp
  for (let k = 0; k < 6; k++) caja(5.4, 7.4, 0, 0.16 * (k + 1), 0.35 + k * 0.28, 2.6, 'ladrillo', k % 2 ? 0x83533f : 0x8d5b46);
  caja(6.05, 7.35, 0.96, 3.4, 2.5, 2.6, 'metal', DARK);
  ventana('frente', 6.15, 6.65, 1.1, 3.25, 2.5, {vidrio: 0x39424a, marco: DARK, nx: 1, ny: 3});
  ventana('frente', 6.75, 7.25, 1.1, 3.25, 2.5, {vidrio: 0x39424a, marco: DARK, nx: 1, ny: 1});
  caja(6.9, 7.15, 3.28, 3.5, 0.75, 1.0, 'metal', 0x26282a);
  pano('frente', 6.94, 7.11, 3.32, 3.46, 0.74, 'liso', 0xf0ead2);

  // brick planter and low walls
  caja(2.85, 5.3, 0, 0.5, -1.2, -1.02, 'ladrillo', BR);
  caja(2.85, 3.03, 0, 0.5, -1.02, G, 'ladrillo', BR);
  caja(5.12, 5.3, 0, 0.5, -1.02, G, 'ladrillo', BR);
  caja(3.03, 5.12, 0, 0.42, -1.02, G, 'liso', 0x4a3b2c);
  caja(3.15, 5.0, 0.42, 0.68, -0.9, -0.4, 'liso', 0x55753a);
  caja(3.15, 5.0, 0.42, 0.88, -0.25, 0.35, 'liso', 0x3f5c2e);
  caja(7.45, 7.75, 0, 0.55, -1.4, G, 'ladrillo', BR);

  // ---------- upper facade ----------
  const balcon = (a, b, y, h) => {
    caja(a, b, y - h, y, -0.7, ZB, 'concreto', CON);
    caja(a - 0.02, b + 0.02, y - 0.07, y, -0.74, Z0, 'concreto', 0xd6d0c2);
  };
  const reja = (a, b, y) => {
    baranda('frente', a + 0.04, b - 0.04, y, -0.66, {alto: 0.95, color: RAIL, cada: 0.55});
    baranda('izq', -0.66, Z0, y, a + 0.05, {alto: 0.95, color: RAIL, cada: 0.4});
    baranda('der', -0.66, Z0, y, b - 0.05, {alto: 0.95, color: RAIL, cada: 0.4});
    for (let k = 1; k <= 5; k++) {
      const h = y + k * 0.15;
      caja(a + 0.04, b - 0.04, h, h + 0.025, -0.68, -0.65, 'metal', RAIL);
      caja(a + 0.04, a + 0.07, h, h + 0.025, -0.66, Z0, 'metal', RAIL);
      caja(b - 0.07, b - 0.04, h, h + 0.025, -0.66, Z0, 'metal', RAIL);
    }
  };
  const bays = [[3.6, 5.8, 3.7, 5.25], [6.2, 8.4, 6.75, 8.3]];
  pisos.forEach((y, i) => {
    for (const [a, b, d0, d1] of bays) {
      balcon(a, b, y, 0.5);
      reja(a, b, y);
      ventana('frente', d0, d1, y + 0.03, y + 2.12, ZB, {vidrio: i === 0 ? 0x8f9a9c : GLD, marco: MAR, nx: 2, ny: 1});
    }
    for (const [a, b] of [[1.0, 2.9], [9.1, 11.0]]) {
      ventana('frente', a, b, y + 0.8, y + 2.15, Z0, {vidrio: i % 2 ? GL : 0xb4bfc5, marco: MAR, nx: 1, ny: 1});
      const m = a + 0.68;
      caja(m - 0.025, m + 0.025, y + 0.84, y + 2.11, Z0 - 0.05, Z0, 'metal', MAR);
      caja(a - 0.08, b + 0.08, y + 0.7, y + 0.8, Z0 - 0.07, Z0, 'ladrillo', BRD);
      caja(a - 0.08, b + 0.08, y + 2.15, y + 2.36, Z0 - 0.015, Z0, 'ladrillo', BRD);
    }
  });
  // top slabs over the last balconies, with roof-terrace railing
  for (const [a, b] of bays) {
    balcon(a, b, YR + 0.05, 0.5);
    baranda('frente', a + 0.04, b - 0.04, YR + 0.05, -0.6, {alto: 0.6, color: RAIL, cada: 0.55});
    baranda('izq', -0.6, Z0, YR + 0.05, a + 0.05, {alto: 0.6, color: RAIL, cada: 0.4});
    baranda('der', -0.6, Z0, YR + 0.05, b - 0.05, {alto: 0.6, color: RAIL, cada: 0.4});
  }
  // coping on the front
  for (const [a, b] of [[XL, 3.6], [5.75, 6.25], [8.4, XR]]) caja(a, b, YP, YP + 0.07, Z0 - 0.03, ZB, 'ladrillo', BRD);

  // ---------- right side: pinkish render with brick corner ----------
  const PX = 11.94;
  pano('der', 2.6, 8.7, 0, Y1, PX, 'concreto', STU);
  pano('der', 0.7, 8.7, Y1, YP, PX, 'concreto', STU);
  pano('der', 12.5, 23.03, 0, YP, PX, 'concreto', STU);
  for (const y of pisos) {
    caja(11.9, 11.97, y - 0.2, y - 0.12, 0.7, 8.7, 'concreto', 0x9c7568);
    caja(11.9, 11.97, y - 0.2, y - 0.12, 12.5, 23.03, 'concreto', 0x9c7568);
    for (const [a, b] of [[2.6, 3.5], [5.6, 6.8], [14.2, 15.4], [17.4, 18.3], [20.2, 21.4]])
      ventana('der', a, b, y + 0.9, y + 2.1, PX, {vidrio: GLD, marco: 0x8d8a85, saliente: 0.05, nx: 2, ny: 1});
  }

  // ---------- light wells ----------
  for (const y of pisos) {
    ventana('izq', 9.5, 11.7, y + 0.8, y + 2.1, 3.92, {vidrio: GLD, marco: MAR, nx: 2, ny: 1});
    ventana('der', 9.5, 11.7, y + 0.8, y + 2.1, 8.18, {vidrio: GLD, marco: MAR, nx: 2, ny: 1});
    for (const [a, b] of [[1.2, 2.8], [9.2, 10.8]]) {
      ventana('fondo', a, b, y + 0.8, y + 2.1, 8.7, {vidrio: GLD, marco: MAR, nx: 2, ny: 1});
      ventana('frente', a, b, y + 0.8, y + 2.1, 12.5, {vidrio: GLD, marco: MAR, nx: 2, ny: 1});
    }
  }

  // ---------- back ----------
  for (const y of pisos) {
    for (const [a, b] of [[0.9, 2.7], [3.6, 5.4], [6.6, 8.4], [9.3, 11.1]]) {
      ventana('fondo', a, b, y + 0.8, y + 2.15, 23.03, {vidrio: GLD, marco: MAR, nx: 2, ny: 1});
      caja(a - 0.08, b + 0.08, y + 0.7, y + 0.8, 23.03, 23.09, 'ladrillo', BRD);
    }
  }
  ventana('fondo', 1.2, 4.8, 0.2, 2.5, 23.03, {vidrio: GLD, marco: MAR, nx: 4, ny: 1});
  ventana('fondo', 7.2, 10.8, 0.2, 2.5, 23.03, {vidrio: GLD, marco: MAR, nx: 4, ny: 1});

  // ---------- roof ----------
  techo(XL, XR, ZB, 8.7, YR + 0.02, 'concreto', ROOF);
  techo(3.92, 8.18, 8.7, 12.5, YR + 0.02, 'concreto', ROOF);
  techo(XL, XR, 12.5, 23.03, YR + 0.02, 'concreto', ROOF);
  const par = (a, b, c, d) => caja(a, b, YR, YP, c, d, 'ladrillo', BR);
  par(XL, XL + 0.18, ZB, 8.7);
  par(XR - 0.18, XR, ZB, 8.7);
  par(XL, 3.92, 8.52, 8.7);
  par(8.18, XR, 8.52, 8.7);
  par(3.92, 4.1, 8.7, 12.5);
  par(8.0, 8.18, 8.7, 12.5);
  par(XL, 3.92, 12.5, 12.68);
  par(8.18, XR, 12.5, 12.68);
  par(XL, XL + 0.18, 12.68, 23.03);
  par(XR - 0.18, XR, 12.68, 23.03);
  par(XL + 0.18, XR - 0.18, 22.85, 23.03);
  // stair / lift head and skylight
  caja(4.6, 7.5, YR, 16.45, 9.0, 12.2, 'ladrillo', BR);
  caja(4.5, 7.6, 16.45, 16.6, 8.9, 12.3, 'concreto', CON);
  pano('frente', 5.5, 6.4, YR + 0.02, 16.3, 8.98, 'metal', 0x5a5550);
  caja(5.0, 7.0, YR, 14.85, 16.0, 18.0, 'concreto', CON);
  techo(5.1, 6.9, 16.1, 17.9, 14.87, 'vidrio', GL);
}

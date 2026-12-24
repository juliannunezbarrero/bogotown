export const medidas = { ancho: 14.9, fondo: 26.0, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdad9d4, GRIS = 0xaeaca5, GRIS2 = 0x96958f, NEGRO = 0x25262a;
  const ROJO = 0xa8323c, ROJO2 = 0x8a2731, VID = 0x3d474d, MARCO = 0x55585a;
  const OSC = 0x34363a, LOSA = 0x85847f, ZOC = 0x6d6a65;

  // ---------- main volumes ----------
  caja(0, 5, 0, 8.4, 0, 8, 'concreto', GRIS);            // tall grey block
  caja(5, 9.8, 0, 6.6, 0, 6.4, 'liso', BLANCO);          // white front wing
  caja(0, 13.5, 0, 6.6, 6.4, 26, 'liso', BLANCO);        // long rear body
  caja(8.2, 10.9, 0, 9.5, 0, 2.6, 'liso', NEGRO);        // black sign tower
  caja(8.15, 10.95, 9.45, 9.6, 0, 2.65, 'metal', 0x3a3b3f);

  // ---------- parapets and roofs ----------
  const P = 7.1;
  caja(5, 8.2, 6.6, P, 0, 0.22, 'liso', BLANCO);
  caja(9.58, 9.8, 6.6, P, 2.6, 6.6, 'liso', BLANCO);
  caja(9.58, 13.5, 6.6, P, 6.4, 6.62, 'liso', BLANCO);
  caja(13.28, 13.5, 6.6, P, 6.62, 26, 'liso', BLANCO);
  caja(0, 13.28, 6.6, P, 25.78, 26, 'liso', BLANCO);
  caja(0, 0.22, 6.6, P, 8, 25.78, 'liso', BLANCO);
  // dark copings
  caja(5, 8.2, P, P + 0.1, -0.06, 0.28, 'metal', OSC);
  caja(9.54, 9.86, P, P + 0.1, 2.6, 6.4, 'metal', OSC);
  caja(9.54, 13.56, P, P + 0.1, 6.34, 6.66, 'metal', OSC);
  caja(13.24, 13.56, P, P + 0.1, 6.66, 26, 'metal', OSC);
  techo(5, 9.58, 0.22, 6.6, 6.62, 'concreto', LOSA);
  techo(0.22, 13.28, 8, 25.78, 6.62, 'concreto', LOSA);
  // dark sloping roof beside the grey block
  inclinado(5, 8.2, 7.1, 0.25, 7.9, 4, 'metal', 0x4a4b4d);
  caja(5, 8.2, 6.6, 7.9, 4, 4.15, 'liso', GRIS2);
  cuad([8.2, 6.6, 0.25], [8.2, 6.6, 4], [8.2, 7.9, 4], [8.2, 7.1, 0.25], 'liso', GRIS2);
  // stepped parapet of the grey block
  caja(0, 5, 8.4, 8.6, 0, 0.25, 'concreto', GRIS);
  caja(2.6, 5, 8.6, 8.95, 0, 0.25, 'concreto', GRIS);
  caja(4.75, 5, 8.4, 8.95, 0.25, 8, 'concreto', GRIS);
  caja(0, 0.25, 8.4, 8.6, 0.25, 8, 'concreto', GRIS);
  caja(0.25, 4.75, 8.4, 8.6, 7.75, 8, 'concreto', GRIS);
  techo(0.25, 4.75, 0.25, 7.75, 8.42, 'concreto', LOSA);
  // rooftop equipment
  caja(3, 5.4, 6.6, 8.3, 17, 19.6, 'concreto', GRIS2);
  caja(8.5, 9.9, 6.6, 7.5, 13, 14.2, 'metal', 0x9da0a0);
  caja(8.5, 9.6, 6.6, 7.4, 20, 21, 'metal', 0x9da0a0);
  rejilla(6.5, 11.5, 9, 24, 1, 3, (a0, a1, z0, z1) => {
    caja(a0 + 0.6, a0 + 1.6, 6.6, 6.85, z0 + 1, z0 + 2.4, 'vidrio', 0x77858b);
  }, {margenX: 0, margenY: 0});

  // ---------- upper floor, main facade ----------
  // grey block: big gridded window between projecting fins
  ventana('frente', 1.35, 3.65, 4.55, 7.05, 0, {vidrio: VID, marco: MARCO, nx: 5, ny: 3});
  ventana('frente', 0.35, 0.95, 4.55, 7.05, 0, {vidrio: VID, marco: MARCO, nx: 1, ny: 3});
  ventana('frente', 4.05, 4.65, 4.55, 7.05, 0, {vidrio: VID, marco: MARCO, nx: 1, ny: 3});
  for (const x of [0, 1.05, 3.75, 4.78])
    caja(x, x + 0.22, 3.9, 8.0, -0.22, 0, 'concreto', GRIS2);
  caja(0, 5, 7.15, 7.35, -0.25, 0, 'concreto', GRIS);
  caja(0, 5, 4.2, 4.42, -0.25, 0, 'concreto', GRIS);
  // white wing
  ventana('frente', 5.5, 7.8, 4.6, 5.9, 0, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(5, 8.2, 4.35, 4.5, -0.12, 0, 'liso', 0xc4c3be);

  // ---------- upper floor, right side ----------
  ventana('der', 3.2, 5.6, 4.6, 5.9, 9.8, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 10.5, 12.9, 4.6, 5.9, 6.4, {vidrio: VID, marco: MARCO, nx: 3});
  for (const z of [8, 14.4, 20.8])
    ventana('der', z, z + 3.2, 4.6, 5.9, 13.5, {vidrio: VID, marco: MARCO, nx: 4});
  caja(13.5, 13.65, 4.32, 4.46, 6.4, 26, 'liso', 0xc4c3be);
  caja(9.8, 9.95, 4.32, 4.46, 2.6, 6.4, 'liso', 0xc4c3be);

  // ---------- black sign tower ----------
  for (let i = 0; i < 12; i++) {
    const y = 4.0 + i * 0.23;
    caja(8.2, 10.9, y, y + 0.05, -0.05, 0, 'metal', 0x3d3e43);
    caja(10.9, 10.95, y, y + 0.05, 0, 2.6, 'metal', 0x3d3e43);
  }
  aviso('frente', 8.35, 10.75, 7.5, 9.1, -0.04, 'Britye', {fondo: NEGRO, tinta: 0xf0f0ec});
  aviso('der', 0.15, 2.45, 7.5, 9.1, 10.94, 'Britye', {fondo: NEGRO, tinta: 0xf0f0ec});
  aviso('frente', 8.5, 10.6, 6.85, 7.25, -0.04, 'PASTELERIA', {fondo: NEGRO, tinta: 0xc9c9c5});
  aviso('der', 0.3, 2.3, 6.85, 7.25, 10.94, 'PASTELERIA', {fondo: NEGRO, tinta: 0xc9c9c5});

  // ---------- ground floor glazing ----------
  caja(0, 8.2, 0, 0.35, -0.06, 0, 'concreto', ZOC);
  ventana('frente', 0.25, 1.75, 0.35, 2.9, 0, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 1.9, 2.9, 0.05, 2.9, 0, {vidrio: 0x2b3337, marco: OSC, nx: 2, saliente: 0.1});
  ventana('frente', 3.2, 5.6, 0.35, 2.9, 0, {vidrio: VID, marco: 0x6b4a3a, nx: 3, ny: 2});
  ventana('frente', 5.8, 7.0, 0.05, 2.9, 0, {vidrio: 0x2b3337, marco: 0x6b4a3a, nx: 2, saliente: 0.1});
  ventana('frente', 7.15, 8.1, 0.35, 2.9, 0, {vidrio: VID, marco: 0x6b4a3a, ny: 2});
  ventana('frente', 8.5, 10.6, 0.4, 2.5, 0, {vidrio: VID, marco: 0x6b4a3a, nx: 3});
  ventana('der', 2.9, 6.2, 0.35, 2.9, 9.8, {vidrio: VID, marco: 0x6b4a3a, nx: 4, ny: 2});
  ventana('frente', 10.1, 13.2, 0.35, 2.9, 6.4, {vidrio: VID, marco: 0x6b4a3a, nx: 4, ny: 2});
  for (let i = 0; i < 6; i++) {
    const z = 6.8 + i * 3.2;
    if (i === 2)
      ventana('der', z, z + 2.7, 0.05, 2.9, 13.5, {vidrio: 0x2b3337, marco: OSC, nx: 3, saliente: 0.1});
    else
      ventana('der', z, z + 2.7, 0.35, 2.9, 13.5, {vidrio: VID, marco: 0x6b4a3a, nx: 3, ny: 2});
  }

  // ---------- awnings ----------
  const YB = 2.75, YT = 3.75;
  const toldoF = (x0, x1, zf, zw, col, col2) => {
    inclinado(x0, x1, YB, zf, YT, zw, 'liso', col);
    caja(x0, x1, YB - 0.3, YB, zf, zf + 0.05, 'liso', col2);
    for (const x of [x0, x1])
      cuad([x, YB, zf], [x, YB, zw], [x, YT, zw], [x, YT, zw], 'liso', col2);
    const n = Math.max(1, Math.round((x1 - x0) / 2.4));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.07) * i / n;
      caja(x, x + 0.07, 0, YB, zf + 0.03, zf + 0.1, 'metal', 0x4a3a36);
    }
  };
  const toldoD = (z0, z1, xf, xw, col, col2) => {
    cuad([xf, YB, z0], [xf, YB, z1], [xw, YT, z1], [xw, YT, z0], 'liso', col);
    caja(xf - 0.05, xf, YB - 0.3, YB, z0, z1, 'liso', col2);
    for (const z of [z0, z1])
      cuad([xf, YB, z], [xw, YB, z], [xw, YT, z], [xw, YT, z], 'liso', col2);
    const n = Math.max(1, Math.round((z1 - z0) / 2.4));
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - 0.07) * i / n;
      caja(xf - 0.1, xf - 0.03, 0, YB, z, z + 0.07, 'metal', 0x4a3a36);
    }
  };
  toldoF(0.02, 3, -1.4, 0, 0x2c2c30, 0x1f1f23);
  toldoF(3, 10.9, -1.4, 0, ROJO, ROJO2);
  toldoD(2.6, 6.4, 10.9, 9.8, ROJO, ROJO2);
  toldoF(10.95, 14.85, 5.15, 6.4, ROJO, ROJO2);
  toldoD(6.4, 19, 14.85, 13.5, ROJO, ROJO2);
  toldoD(19, 25.95, 14.85, 13.5, 0xcfc8b4, 0xb5ae9b);

  // terrace railings under the red awnings
  const BR = {alto: 1.0, color: 0x6a4438, cada: 0.3};
  baranda('frente', 3.05, 5.6, 0, -1.33, BR);
  baranda('frente', 7.1, 10.85, 0, -1.33, BR);
  baranda('der', 2.65, 5, 0, 10.83, BR);
  baranda('der', 6.4, 12.8, 0, 14.78, BR);
  baranda('der', 16, 19, 0, 14.78, BR);

  // ---------- back ----------
  rejilla(0.6, 12.9, 4.4, 6.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.6, margenY: 0.15});
  pano('fondo', 1.5, 3.9, 0, 2.7, 26.0, 'metal', 0x6f7375);
  ventana('fondo', 6, 8, 1.2, 2.6, 26, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 9.5, 11.5, 1.2, 2.6, 26, {vidrio: VID, marco: MARCO, nx: 2});
}

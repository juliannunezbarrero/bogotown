export const medidas = { ancho: 10.0, fondo: 25.1, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9674a, BRICK2 = 0x9c5c42;
  const STONE = 0xcfc3a9, STONE2 = 0xc2b08c, SOFFIT = 0xb9b3a5, JOINT = 0x9d9480;
  const GLASS = 0x2f3a3e, FRAME = 0xb9b8b2, WHITE = 0xd8d6ce, RAILGLASS = 0x9fb2b6, STEEL = 0xb4b8ba;
  const XL = 0.2, XR = 9.8, ZB = 24.85;
  const BL = 1.4, BR = 8.6;          // central bay between the brick piers
  const Y2 = 4.0, PITCH = 2.9;       // underside of first balcony, storey pitch
  const YT = 16.0, YC = 18.1, YR = 19.0;

  // ---------- main volumes ----------
  caja(XL, XR, 0, YT, 1.5, ZB, 'ladrillo', BRICK);
  caja(XL, BL, 0, YT, 0, 1.5, 'ladrillo', BRICK);
  caja(BR, XR, 0, YT, 0, 1.5, 'ladrillo', BRICK);
  caja(BL, BR, Y2, YT, 0.6, 1.5, 'liso', STONE2);
  caja(XL, XR, YT, YC, 0, ZB, 'liso', STONE);
  caja(0, 10, YC, YR, -1.0, 25.1, 'liso', STONE);

  // cornice joints
  for (const y of [18.4, 18.7]) {
    pano('frente', 0, 10, y, y + 0.02, -1.006, 'liso', JOINT);
  }
  pano('der', -1.0, 25.1, 18.55, 18.57, 9.999, 'liso', JOINT);

  // ---------- balcony storeys 2 to 5 ----------
  const bx0 = 1.33, bx1 = 8.67, zf = -1.2;
  for (let k = 0; k < 4; k++) {
    const yb = Y2 + k * PITCH;
    const yp = yb + 1.2;
    // slab and solid stone parapet
    caja(bx0, bx1, yb, yb + 0.5, zf, 0, 'liso', STONE);
    caja(BL, BR, yb, yb + 0.5, 0, 0.6, 'liso', STONE);
    caja(bx0, bx1, yb + 0.5, yp, zf, zf + 0.15, 'liso', STONE);
    caja(bx0, bx0 + 0.15, yb + 0.5, yp, zf + 0.15, 0, 'liso', STONE);
    caja(bx1 - 0.15, bx1, yb + 0.5, yp, zf + 0.15, 0, 'liso', STONE);
    // stone course joints
    for (const d of [0.42, 0.82]) {
      pano('frente', bx0, bx1, yb + d, yb + d + 0.02, zf - 0.006, 'liso', JOINT);
      pano('der', zf, 0, yb + d, yb + d + 0.02, bx1 + 0.006, 'liso', JOINT);
      pano('izq', zf, 0, yb + d, yb + d + 0.02, bx0 - 0.006, 'liso', JOINT);
    }
    // glass balustrade
    baranda('frente', bx0 + 0.07, bx1 - 0.07, yp, zf + 0.08, {alto: 0.62, color: STEEL, vidrio: RAILGLASS});
    baranda('izq', zf + 0.08, 0, yp, bx0 + 0.08, {alto: 0.62, color: STEEL, vidrio: RAILGLASS});
    baranda('der', zf + 0.08, 0, yp, bx1 - 0.08, {alto: 0.62, color: STEEL, vidrio: RAILGLASS});
    // recessed window wall
    const w0 = yb + 0.52, w1 = yb + 2.83;
    caja(BL, 1.58, yb + 0.5, yb + PITCH, 0.5, 0.6, 'ladrillo', BRICK2);
    caja(8.2, BR, yb + 0.5, yb + PITCH, 0.35, 0.6, 'ladrillo', BRICK2);
    ventana('frente', 1.6, 3.5, w0, w1, 0.6, {vidrio: GLASS, marco: FRAME, grosor: 0.06, nx: 2, ny: 1});
    ventana('frente', 3.5, 4.35, w0, w1, 0.6, {vidrio: GLASS, marco: WHITE, grosor: 0.11, saliente: 0.09, nx: 1, ny: 1});
    caja(4.5, 5.0, yb + 0.5, yb + PITCH, 0.45, 0.6, 'liso', STONE2);
    ventana('frente', 5.1, 8.17, w0, w1, 0.6, {vidrio: GLASS, marco: FRAME, grosor: 0.07, nx: 3, ny: 1});
  }

  // canopy over the fifth-storey balcony
  caja(BL, BR, 15.72, 16.0, -0.9, 0.6, 'liso', STONE2);
  pano('frente', BL, BR, 15.72, 15.78, -0.906, 'liso', JOINT);

  // ---------- top storey ----------
  ventana('frente', 1.6, 4.4, 16.35, 17.9, 0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  ventana('frente', 5.0, 8.2, 16.35, 17.9, 0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  pano('frente', XL, 1.55, 17.0, 17.02, -0.006, 'liso', JOINT);
  pano('frente', 8.25, XR, 17.0, 17.02, -0.006, 'liso', JOINT);

  // ---------- recessed ground floor ----------
  caja(BL, BR, 0.9, Y2, 1.35, 1.5, 'liso', STONE2);
  caja(BL, 6.3, 0, 0.9, 0, 1.5, 'liso', STONE);
  pano('frente', BL, 6.3, 0.84, 0.9, -0.006, 'liso', JOINT);
  // entrance steps
  for (let i = 0; i < 3; i++) {
    caja(4.8, 6.3, 0, 0.68 - i * 0.22, -0.3 * (i + 1), -0.3 * i, 'concreto', 0xb9b2a2);
  }
  ventana('frente', 1.45, 2.75, 0.95, 3.75, 1.35, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  caja(2.8, 2.98, 0.9, Y2, 1.2, 1.35, 'liso', WHITE);
  // white double doors
  ventana('frente', 3.3, 4.6, 0.92, 3.6, 1.35, {vidrio: GLASS, marco: WHITE, grosor: 0.12, saliente: 0.08, nx: 2, ny: 1});
  // intercom
  caja(3.05, 3.2, 2.1, 2.45, 1.29, 1.35, 'metal', 0xd0d0cc);
  // dark main entrance
  ventana('frente', 5.0, 6.25, 0.92, 3.7, 1.35, {vidrio: 0x15191b, marco: 0x2b2b2b, grosor: 0.06, nx: 2, ny: 1});

  // ---------- guard booth ----------
  caja(6.3, BR, 0, 2.5, -0.9, 1.35, 'liso', STONE);
  caja(6.4, 8.5, 2.5, 3.5, -0.8, 1.35, 'liso', STONE2);
  caja(6.3, BR, 3.5, Y2, -0.9, 1.35, 'liso', STONE2);
  ventana('frente', 6.4, 8.5, 2.52, 3.48, -0.8, {vidrio: 0x31484a, marco: 0x4a4f4e, grosor: 0.05, nx: 2, ny: 1});
  ventana('izq', -0.8, 0.7, 2.52, 3.48, 6.4, {vidrio: 0x31484a, marco: 0x4a4f4e, grosor: 0.05, nx: 1, ny: 1});
  pano('frente', 6.3, BR, 1.42, 1.44, -0.906, 'liso', JOINT);
  // sign
  caja(6.62, 8.3, 1.83, 2.33, -0.95, -0.9, 'metal', 0x30231e);
  aviso('frente', 6.65, 8.27, 1.86, 2.3, -0.96, 'INSIGNIA', {fondo: 0x30231e, tinta: 0xd8d2c4});
  // ventilation grilles
  for (const x of [7.4, 7.98]) {
    pano('frente', x, x + 0.44, 0.42, 1.08, -0.907, 'metal', 0x77787a);
    for (let i = 0; i < 6; i++) {
      caja(x, x + 0.44, 0.45 + i * 0.105, 0.5 + i * 0.105, -0.935, -0.9, 'metal', 0xc3c2bc);
    }
  }

  // ---------- right side: vertical window strip with stone spandrels ----------
  const sideStrip = (z0, z1, nx) => {
    for (let k = 0; k < 4; k++) {
      const yb = Y2 + k * PITCH;
      caja(XR, XR + 0.04, yb, yb + 0.92, z0, z1, 'liso', STONE);
      ventana('der', z0, z1, yb + 0.94, yb + 2.88, XR, {vidrio: GLASS, marco: 0x55504a, grosor: 0.06, nx: nx, ny: 1});
    }
    ventana('der', z0, z1, 16.35, 17.9, XR, {vidrio: GLASS, marco: 0x55504a, grosor: 0.06, nx: nx, ny: 1});
  };
  sideStrip(1.6, 4.6, 3);
  sideStrip(17.5, 20.5, 3);
  for (let k = 0; k < 5; k++) {
    const y = Y2 + k * PITCH + (k === 4 ? 0.8 : 1.3);
    for (const z of [9.6, 13.2]) {
      ventana('der', z, z + 1.1, y, y + 1.45, XR, {vidrio: GLASS, marco: 0x55504a, grosor: 0.06, nx: 1, ny: 1});
    }
  }
  pano('der', 0, ZB, 16.0, 16.05, XR + 0.006, 'liso', JOINT);

  // ---------- left side: mostly blank, small service windows ----------
  for (let k = 0; k < 5; k++) {
    const y = Y2 + k * PITCH + (k === 4 ? 0.9 : 1.4);
    for (const z of [8.5, 16.0]) {
      ventana('izq', z, z + 0.9, y, y + 1.2, XL, {vidrio: GLASS, marco: 0x55504a, grosor: 0.06, nx: 1, ny: 1});
    }
  }
  pano('izq', 0, ZB, 16.0, 16.05, XL - 0.006, 'liso', JOINT);

  // ---------- back ----------
  for (let k = 0; k < 5; k++) {
    const yb = Y2 + k * PITCH;
    const y0 = k === 4 ? 16.35 : yb + 0.95;
    const y1 = k === 4 ? 17.9 : yb + 2.75;
    if (k < 4) caja(1.4, 8.6, yb, yb + 0.9, ZB, ZB + 0.06, 'liso', STONE);
    ventana('fondo', 1.5, 4.5, y0, y1, ZB, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    ventana('fondo', 5.5, 8.5, y0, y1, ZB, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  }
  ventana('fondo', 1.5, 4.5, 0.9, 3.2, ZB, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  ventana('fondo', 6.2, 7.4, 0.05, 2.4, ZB, {vidrio: 0x3a3f40, marco: 0x55504a, nx: 1, ny: 1});

  // ---------- roof ----------
  techo(0.25, 9.75, -0.75, 24.85, YR + 0.012, 'concreto', 0x9b968b);
  // glass balustrade of the roof terrace
  baranda('frente', 2.0, 9.4, YR, 1.6, {alto: 0.95, color: STEEL, vidrio: RAILGLASS});
  baranda('der', 1.6, 9.0, YR, 9.4, {alto: 0.95, color: STEEL, vidrio: RAILGLASS});
  baranda('izq', 1.6, 9.0, YR, 2.0, {alto: 0.95, color: STEEL, vidrio: RAILGLASS});
  // brick stair and lift core
  caja(2.0, 9.4, YR, 21.3, 9.0, 14.5, 'ladrillo', BRICK);
  caja(1.9, 9.5, 21.3, 21.5, 8.9, 14.6, 'liso', STONE2);
  ventana('frente', 3.0, 5.4, 19.05, 21.0, 9.0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  // rooftop services
  caja(3.0, 5.0, YR, 20.1, 17.5, 19.5, 'concreto', 0xa7a298);
  caja(6.2, 7.6, YR, 19.9, 18.0, 19.4, 'metal', 0xa9adae);
}

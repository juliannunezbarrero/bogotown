export const medidas = { ancho: 77.8, fondo: 53.8, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa27c66, BRICK2 = 0x94705c, WHITE = 0xe4e7ea, RIB = 0xc6cbd0, BLUE = 0x2c55a0;
  const GREY = 0x9da1a7, GREYRIB = 0x868b92, CONC = 0xb9b0a2, ROOF = 0x868e96, LOWROOF = 0x8ba3c4;
  const DARK = 0x23272c, GLASS = 0x59656e, FRAME = 0xc9ccce;
  const X0 = 30.5, XP = 65.7, XS = 76.0, XR = 77.5, ZB = 53.5, ZR = 27, EAVE = 10.9, RIDGE = 16.8, TOP = 17.2;
  const bay = (XP - X0) / 8;

  // ---------- main hangar volume ----------
  caja(X0, XS + 0.1, 0, 6.1, 0.35, ZB - 0.1, 'ladrillo', BRICK);
  caja(X0, XS + 0.1, 6.1, EAVE, 0.25, ZB, 'metal', WHITE);
  // gable roof
  inclinado(X0 - 0.15, XS + 0.05, EAVE + 0.1, 0.1, RIDGE, ZR, 'metal', ROOF);
  cuad([X0 - 0.15, RIDGE, ZR], [XS + 0.05, RIDGE, ZR], [XS + 0.05, EAVE + 0.1, ZB], [X0 - 0.15, EAVE + 0.1, ZB], 'metal', ROOF);
  for (const x of [X0, XS + 0.05]) {
    cuad([x, EAVE - 0.05, 0.25], [x, EAVE - 0.05, ZR], [x, EAVE - 0.05, ZB], [x, RIDGE - 0.03, ZR], 'metal', WHITE);
  }
  caja(X0 - 0.15, XS, RIDGE - 0.1, RIDGE + 0.08, ZR - 0.3, ZR + 0.3, 'metal', 0x767e87);
  // roof sheet seams
  for (let x = X0 + 1.5; x < XS - 0.5; x += 1.5) {
    inclinado(x, x + 0.07, EAVE + 0.13, 0.1, RIDGE + 0.03, ZR, 'metal', 0x727a83);
  }

  // ---------- long street facade: 8 bays ----------
  for (let x = X0 + 0.3; x < XP; x += 0.4) {
    pano('frente', x, x + 0.06, 6.3, 10.65, 0.235, 'metal', RIB);
  }
  for (let i = 0; i < 8; i++) {
    const a = X0 + i * bay, c = a + bay / 2;
    caja(a, a + 0.6, 0, 6.0, 0.2, 0.4, 'ladrillo', BRICK2);
    ventana('frente', c - 1.55, c + 1.85, 4.45, 5.85, 0.35, { vidrio: GLASS, marco: FRAME, nx: 4, ny: 1 });
    if (i % 2 === 1) pano('frente', c - 0.1, c + 0.55, 4.52, 5.78, 0.27, 'liso', 0xd5d8d8);
    caja(c - 1.6, c + 1.9, 4.25, 4.43, 0.2, 0.4, 'concreto', CONC);
    caja(a + 0.6, a + bay, 2.92, 3.12, 0.28, 0.4, 'concreto', CONC);
    // grey corrugated panels where the upper windows were
    caja(c - 1.75, c + 1.75, 7.4, 9.05, 0.19, 0.3, 'metal', GREY);
    for (let k = 1; k < 9; k++) {
      const x = c - 1.75 + k * 3.5 / 9;
      pano('frente', x - 0.03, x + 0.03, 7.42, 9.03, 0.18, 'metal', GREYRIB);
    }
  }
  caja(XP - 0.5, XP, 0, 6.0, 0.2, 0.4, 'ladrillo', BRICK2);
  caja(X0, XP, 6.0, 6.2, 0.12, 0.4, 'metal', BLUE);
  // floodlights
  for (const x of [32.2, 41.3, 53.1]) {
    caja(x - 0.04, x + 0.04, 9.65, 9.73, -0.45, 0.3, 'metal', 0x6d7276);
    caja(x - 0.22, x + 0.22, 9.4, 9.8, -0.7, -0.4, 'metal', 0x33373b);
  }

  // ---------- large white panel at the right ----------
  caja(XP, XS, 2.8, 10.9, 0.12, 0.4, 'metal', WHITE);
  for (let x = XP + 1.1; x < 75.2; x += 0.6) {
    pano('frente', x, x + 0.05, 2.9, 10.6, 0.105, 'metal', RIB);
  }
  caja(XP, XP + 0.45, 2.8, 10.9, 0.04, 0.4, 'metal', BLUE);
  caja(75.35, XS, 2.8, 10.9, 0.04, 0.4, 'metal', BLUE);
  caja(XP, XS, 2.7, 2.85, 0.06, 0.4, 'metal', 0x8b9198);
  for (let x = XP + 3; x < 75; x += 3.4) {
    caja(x, x + 0.5, 0, 2.7, 0.22, 0.4, 'ladrillo', BRICK2);
  }
  caja(X0 - 0.15, XS, 10.62, 11.08, 0.0, 0.4, 'metal', BLUE);

  // ---------- tall hangar portal slab, facing right ----------
  const D0 = 7.5, D1 = 52, DH = 12.1;
  caja(XS, XR, 0, TOP, 0.25, D0, 'metal', WHITE);
  caja(XS, XR, 0, TOP, D1, ZB, 'metal', WHITE);
  caja(XS, XR, DH, TOP, D0, D1, 'metal', WHITE);
  caja(XS - 0.05, XR + 0.06, TOP, TOP + 0.12, 0.2, ZB + 0.05, 'metal', 0xb9bec3);
  caja(XS, XR, 0, 2.75, 0.2, 0.3, 'ladrillo', BRICK);
  for (let x = XS + 0.35; x < XR; x += 0.38) {
    pano('frente', x, x + 0.05, 2.8, TOP, 0.235, 'metal', RIB);
  }
  for (let z = 0.8; z < ZB; z += 0.6) {
    const low = (z < D0 - 0.1 || z > D1) ? 0.1 : DH + 0.1;
    pano('der', z, z + 0.05, low, TOP, XR + 0.012, 'metal', RIB);
    pano('izq', z, z + 0.05, 11.2, TOP, XS - 0.012, 'metal', 0xc3c9c4);
  }
  // door recess
  pano('der', D0, D1, 0, DH, XS + 0.13, 'liso', DARK);
  const hojas = (z0, z1, n, x0, x1) => {
    const w = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * w;
      caja(x0, x1, 0, DH - 0.35, a, a + w, 'metal', 0xd3d7da);
      caja(x1 - 0.02, x1 + 0.1, 0, DH - 0.35, a, a + 0.22, 'metal', BLUE);
      pano('der', a + w / 2, a + w / 2 + 0.06, 0.1, DH - 0.45, x1 + 0.012, 'metal', 0xb4babf);
    }
    caja(x1 - 0.02, x1 + 0.1, 0, DH - 0.35, z1 - 0.2, z1, 'metal', BLUE);
  };
  hojas(9.4, 25.2, 5, XS + 0.1, XS + 0.45);
  hojas(31, 51.8, 5, XS + 0.1, XS + 0.75);
  caja(XS + 0.1, XS + 0.3, 0, DH - 0.35, 29.4, 31, 'metal', 0x8d959b);
  caja(XS + 0.1, XR + 0.08, DH - 0.35, DH + 0.1, D0, D1, 'metal', BLUE);
  caja(XR - 0.1, XR + 0.08, 0, DH, D0 - 0.12, D0 + 0.12, 'metal', 0x4c535a);
  caja(XR - 0.05, XR + 0.08, DH + 0.1, DH + 1.0, 27, 29.5, 'metal', 0xb8bcb9);
  // downpipe
  caja(XR - 0.02, XR + 0.1, 0, 7.6, 1.6, 1.75, 'metal', 0xd2d6d8);

  // signs
  caja(XR - 0.02, XR + 0.08, 14.7, 16.4, 1.0, 3.7, 'liso', 0xf2f2f0);
  aviso('der', 1.05, 3.65, 14.75, 16.35, XR + 0.1, 'ZFB', { fondo: 0xf4f4f2, tinta: 0x26323a });
  caja(XR - 0.02, XR + 0.08, 12.1, 13.8, 0.7, 4.9, 'liso', 0xb4b8bb);
  aviso('der', 0.75, 4.85, 12.15, 13.75, XR + 0.1, 'DINAMART', { fondo: 0xb9bdc0, tinta: 0x34414f });
  aviso('der', 21, 28.6, 14.75, 16.7, XR + 0.04, 'CIAC', { fondo: 0xe4e7ea, tinta: 0x7c858e });
  aviso('der', 11, 41.5, 13.3, 14.4, XR + 0.04, 'CORPORACION DE LA INDUSTRIA AERONAUTICA COLOMBIANA SA', { fondo: 0xe4e7ea, tinta: 0x2b3f78 });
  aviso('der', 52.1, 53.3, 13.2, 14.4, XR + 0.04, 'CIAC', { fondo: 0xf4f4f2, tinta: 0x2b3f78 });
  aviso('frente', XS + 0.08, XR - 0.08, 11.7, 12.5, 0.2, 'XC', { fondo: 0xf2f2f0, tinta: 0x3a3f45 });

  // lights along the portal top
  for (const z of [11, 26, 41]) {
    caja(76.9, 76.98, TOP, TOP + 0.6, z, z + 0.08, 'metal', 0x6d7276);
    caja(76.75, 77.3, TOP + 0.5, TOP + 0.8, z - 0.25, z + 0.35, 'metal', 0x44494e);
  }
  // roof masts
  for (const m of [[33.5, 14], [38.5, 17], [57, 20], [73.5, 9]]) {
    const y = EAVE + (RIDGE - EAVE) * m[1] / ZR;
    caja(m[0], m[0] + 0.07, y - 0.4, Math.min(18.7, y + 3.4), m[1], m[1] + 0.07, 'metal', 0x7a7f84);
  }

  // ---------- main volume: left side and back ----------
  for (let z = 1; z < ZB; z += 0.8) {
    pano('izq', z, z + 0.06, 6.3, 10.8, X0 - 0.012, 'metal', RIB);
  }
  caja(X0 - 0.08, X0 + 0.1, 6.0, 6.2, 0.2, 6, 'metal', BLUE);
  ventana('izq', 1.6, 4.9, 4.45, 5.85, X0, { vidrio: GLASS, marco: FRAME, nx: 4 });
  const bw = (XS - X0) / 10;
  for (let i = 0; i < 10; i++) {
    const a = X0 + i * bw;
    ventana('fondo', a + 0.6, a + bw - 0.6, 4.45, 5.85, ZB - 0.1, { vidrio: GLASS, marco: FRAME, nx: 4 });
    pano('fondo', a + 0.5, a + bw - 0.5, 7.4, 9.05, ZB + 0.02, 'metal', GREY);
  }
  caja(X0, XS, 6.0, 6.2, ZB - 0.2, ZB + 0.1, 'metal', BLUE);
  caja(X0, XS, 10.65, 11.05, ZB - 0.2, ZB + 0.1, 'metal', BLUE);

  // ---------- low left wing, set back, blue sheet roofs ----------
  const nave = (x0, z0, z1, rid) => {
    const zm = (z0 + z1) / 2, e = 5.2;
    caja(x0, X0, 0, 3.7, z0, z1, 'ladrillo', BRICK);
    caja(x0, X0, 3.7, e, z0, z1, 'metal', 0xdde0e3);
    inclinado(x0, X0, e + 0.05, z0 - 0.2, rid, zm, 'metal', LOWROOF);
    cuad([x0, rid, zm], [X0, rid, zm], [X0, e + 0.05, z1], [x0, e + 0.05, z1], 'metal', LOWROOF);
    cuad([x0 + 0.02, e - 0.03, z0], [x0 + 0.02, e - 0.03, zm], [x0 + 0.02, e - 0.03, z1], [x0 + 0.02, rid - 0.03, zm], 'metal', 0xdde0e3);
    for (let x = x0 + 1; x < X0; x += 1.2) {
      inclinado(x, x + 0.08, e + 0.08, z0 - 0.2, rid + 0.03, zm, 'metal', 0x6f8ab2);
    }
    // translucent roof strips
    for (let x = x0 + 4; x < X0 - 2; x += 6) {
      const h = rid - e - 0.05, d = zm - z0 + 0.2;
      inclinado(x, x + 0.95, e + 0.09 + h * 0.2, z0 - 0.2 + d * 0.2, e + 0.09 + h * 0.8, z0 - 0.2 + d * 0.8, 'metal', 0xc4d0dc);
    }
  };
  const LZ = 6;
  nave(0.1, LZ, 26.9, 8.4);
  nave(5.1, 26.9, ZB, 8.8);
  caja(0.1, X0, 5.0, 5.25, LZ - 0.25, LZ + 0.1, 'metal', BLUE);
  caja(0.1, X0, 3.55, 3.75, LZ - 0.1, LZ + 0.1, 'concreto', CONC);
  for (let x = 0.6; x < X0; x += 0.6) {
    pano('frente', x, x + 0.06, 3.8, 4.95, LZ - 0.012, 'metal', RIB);
  }
  const lw = (X0 - 0.1) / 7;
  for (let i = 0; i < 7; i++) {
    const a = 0.1 + i * lw;
    caja(a, a + 0.45, 0, 3.55, LZ - 0.14, LZ + 0.1, 'concreto', CONC);
    if (i === 3) {
      caja(a + 0.9, a + lw - 0.5, 0, 2.9, LZ - 0.06, LZ + 0.1, 'metal', 0x6d7c90);
      for (let k = 1; k < 7; k++) {
        pano('frente', a + 0.9, a + lw - 0.5, k * 0.4, k * 0.4 + 0.04, LZ - 0.075, 'metal', 0x515e70);
      }
    } else {
      ventana('frente', a + 0.7, a + lw - 0.25, 2.2, 3.3, LZ, { vidrio: GLASS, marco: FRAME, nx: 5 });
      caja(a + 0.6, a + lw - 0.15, 2.02, 2.18, LZ - 0.12, LZ + 0.1, 'concreto', CONC);
    }
  }
  for (let i = 0; i < 4; i++) {
    ventana('izq', LZ + 1 + i * 5, LZ + 4.4 + i * 5, 2.2, 3.3, 0.1, { vidrio: GLASS, marco: FRAME, nx: 4, saliente: 0.04 });
    ventana('izq', 28.5 + i * 6.2, 32.3 + i * 6.2, 2.2, 3.3, 5.1, { vidrio: GLASS, marco: FRAME, nx: 4, saliente: 0.04 });
    ventana('fondo', 7 + i * 6, 11 + i * 6, 2.2, 3.3, ZB, { vidrio: GLASS, marco: FRAME, nx: 4 });
  }
}

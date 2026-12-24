export const medidas = { ancho: 6.8, fondo: 7.4, alto: 3.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdbf9c, CREMA2 = 0xc2b390, PIEDRA = 0x74695c, MADERA = 0x4a3428;
  const COPA = 0x6b5748, MARCO = 0x33271f, VID = 0x3b4a50;
  const TOTEM = 0x3b4c51, VERDE = 0x164a3b;
  const tejas = [0x9c6a54, 0x8a5f4d, 0xa97c66, 0x7d5a4b, 0xb08d79];
  const piedras = [0x7d7163, 0x685e53, 0x8a7d6d, 0x5e564d, 0x766656];

  // ---- Rear volume with flat roof and parapet ----
  caja(0.06, 4.74, 0, 3.4, 2.14, 7.34, 'liso', CREMA);
  techo(0.2, 4.6, 2.3, 7.2, 3.41, 'concreto', 0x8b857a);
  caja(0.01, 4.79, 3.4, 3.62, 2.11, 2.33, 'concreto', COPA);
  caja(0.01, 4.79, 3.4, 3.62, 7.17, 7.39, 'concreto', COPA);
  caja(0.01, 0.23, 3.4, 3.62, 2.33, 7.17, 'concreto', COPA);
  caja(4.57, 4.79, 3.4, 3.62, 2.33, 7.17, 'concreto', COPA);

  // ---- Front booth ----
  caja(0.1, 4.79, 0, 2.45, 0.56, 2.16, 'liso', CREMA);
  caja(4.79, 5.0, 0, 2.45, 0.56, 1.98, 'liso', CREMA);

  // Stonework: flat stones of varying tone on the wall face
  function mamposteria(cara, a0, a1, y0, y1, p){
    const nx = Math.max(1, Math.round((a1 - a0) / 0.36));
    const ny = Math.max(1, Math.round((y1 - y0) / 0.2));
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1, i, j) => {
      pano(cara, b0 + 0.012, b1 - 0.012, c0 + 0.012, c1 - 0.012, p, 'concreto', piedras[(i * 3 + j * 2 + i * j) % 5]);
    });
  }

  // Stone plinth of the booth
  caja(2.0, 5.03, 0, 1.0, 0.5, 0.57, 'concreto', PIEDRA);
  mamposteria('frente', 2.0, 5.03, 0, 1.0, 0.49);
  caja(4.99, 5.04, 0, 1.0, 0.5, 0.8, 'concreto', PIEDRA);
  caja(2.0, 5.05, 1.0, 1.06, 0.46, 0.58, 'concreto', 0x9a8d7b);

  // Stone pier behind the sign
  caja(0.03, 2.0, 0, 2.15, 0.13, 0.57, 'concreto', PIEDRA);
  mamposteria('frente', 0.03, 2.0, 0, 2.15, 0.12);
  mamposteria('der', 0.13, 0.5, 0, 2.15, 2.01);
  caja(0.02, 2.04, 2.15, 2.24, 0.11, 0.58, 'concreto', 0x8a5f4d);

  // Main windows
  ventana('frente', 2.75, 4.45, 1.08, 2.2, 0.56, {vidrio: VID, marco: MARCO, nx: 3, ny: 2, grosor: 0.07});
  ventana('izq', 0.85, 1.75, 1.15, 2.1, 0.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // Entrance door under the porch
  caja(4.99, 5.04, 0.2, 2.25, 0.92, 1.8, 'liso', MARCO);
  caja(5.03, 5.06, 0.25, 1.15, 0.99, 1.73, 'liso', 0x5b4030);
  ventana('der', 1.0, 1.72, 1.22, 2.18, 5.04, {vidrio: VID, marco: MARCO, nx: 2, ny: 2, grosor: 0.04, saliente: 0.03});

  // ---- Porch: platform, step, posts and beams ----
  caja(4.99, 6.6, 0, 0.2, 0.5, 1.96, 'concreto', 0x8b8378);
  caja(5.1, 6.5, 0, 0.1, 0.18, 0.51, 'concreto', 0x9a9287);
  caja(6.36, 6.52, 0, 2.42, 0.32, 0.48, 'liso', MADERA);
  caja(6.36, 6.52, 0.19, 2.42, 1.76, 1.92, 'liso', MADERA);
  caja(4.99, 6.56, 2.22, 2.42, 0.34, 0.46, 'liso', MADERA);
  caja(6.38, 6.5, 2.22, 2.42, 0.46, 1.78, 'liso', MADERA);

  // ---- Clay tile roof, hipped at the right end ----
  const YE = 2.52, YR = 3.3, ZF = 0.14, ZB = 1.98, XD = 6.72, XR = 4.65;
  caja(0.05, XD - 0.03, 2.42, 2.5, ZF + 0.03, ZB, 'liso', 0x5a4030);
  for (let x = 0.3; x < 6.6; x += 0.45) {
    caja(x, x + 0.07, 2.34, 2.43, ZF + 0.05, 0.57, 'liso', MADERA);
  }
  cuad([0.05, YE, ZF], [XD, YE, ZF], [XR, YR, ZB], [0.05, YR, ZB], 'concreto', 0x74503f);
  cuad([XD, YE, ZF], [XD, YE, ZB], [XR + 0.05, YR, ZB], [XR, YR, ZB], 'concreto', 0x74503f);
  cuad([4.7, 2.45, ZB], [XD, 2.45, ZB], [XD, YE, ZB], [4.7, YR, ZB], 'liso', CREMA2);
  cuad([0.05, 2.45, ZF], [0.05, 2.45, 2.14], [0.05, YR, 2.14], [0.05, YE, ZF], 'liso', CREMA2);
  caja(0.05, 4.72, 3.2, 3.36, 1.93, 2.15, 'concreto', 0x8a5f4d);

  const h = 0.06, w = 0.085, segs = 4;
  // Front slope: rows of barrel tiles in alternating tones
  let n = 0;
  for (let x = 0.15; x < XD - 0.1; x += 0.2) {
    const tm = x > XR ? (XD - x) / (XD - XR) : 1;
    const s = Math.max(1, Math.ceil(segs * tm));
    for (let k = 0; k < s; k++) {
      const t0 = tm * k / s, t1 = tm * (k + 1) / s;
      const ya = YE + (YR - YE) * t0, yb = YE + (YR - YE) * t1;
      const za = ZF + (ZB - ZF) * t0, zb = ZF + (ZB - ZF) * t1;
      const c = tejas[(n * 2 + k * 3 + n * k) % 5];
      cuad([x - w, ya, za], [x, ya + h, za], [x, yb + h * 0.7, zb], [x - w, yb, zb], 'concreto', c);
      cuad([x, ya + h, za], [x + w, ya, za], [x + w, yb, zb], [x, yb + h * 0.7, zb], 'concreto', c);
    }
    caja(x - 0.06, x + 0.06, 2.47, 2.56, ZF - 0.02, ZF + 0.08, 'concreto', tejas[(n * 3 + 1) % 5]);
    n++;
  }
  // Right-hand slope
  n = 0;
  for (let z = ZF + 0.12; z < ZB - 0.05; z += 0.2) {
    const tm = (z - ZF) / (ZB - ZF);
    const s = Math.max(1, Math.ceil(segs * tm));
    for (let k = 0; k < s; k++) {
      const t0 = tm * k / s, t1 = tm * (k + 1) / s;
      const ya = YE + (YR - YE) * t0, yb = YE + (YR - YE) * t1;
      const xa = XD - (XD - XR) * t0, xb = XD - (XD - XR) * t1;
      const c = tejas[(n + k * 2 + n * k) % 5];
      cuad([xa, ya, z - w], [xa, ya + h, z], [xb, yb + h * 0.7, z], [xb, yb, z - w], 'concreto', c);
      cuad([xa, ya + h, z], [xa, ya, z + w], [xb, yb, z + w], [xb, yb + h * 0.7, z], 'concreto', c);
    }
    caja(XD - 0.08, XD + 0.03, 2.47, 2.56, z - 0.06, z + 0.06, 'concreto', tejas[(n * 2 + 3) % 5]);
    n++;
  }
  // Hip cap
  cuad([XD - 0.1, YE + 0.05, ZF], [XD, YE + 0.1, ZF + 0.04], [XR + 0.05, YR + 0.09, ZB], [XR - 0.08, YR + 0.05, ZB], 'concreto', 0xa97c66);
  cuad([XD, YE + 0.1, ZF + 0.04], [XD, YE + 0.03, ZF + 0.14], [XR + 0.14, YR + 0.03, ZB], [XR + 0.05, YR + 0.09, ZB], 'concreto', 0x8a5f4d);

  // ---- Universidad Externado sign ----
  caja(0.25, 1.45, 0, 2.75, -0.14, 0.11, 'metal', TOTEM);
  // Curved top, stepped
  const pasos = 8;
  for (let i = 0; i < pasos; i++) {
    const f = (i + 1) / pasos;
    const ancho = 0.35 + 0.85 * Math.sqrt(Math.max(0, 1 - f * f));
    caja(0.25, 0.25 + ancho, 2.75 + i * 0.05, 2.75 + (i + 1) * 0.05, -0.14, 0.11, 'metal', TOTEM);
  }
  caja(0.12, 1.62, 1.55, 2.2, -0.19, 0.12, 'metal', VERDE);
  aviso('frente', 0.35, 1.35, 2.58, 2.73, -0.15, 'Sede', {fondo: TOTEM, tinta: 0xe8ecea});
  aviso('frente', 0.28, 1.42, 2.42, 2.58, -0.15, 'Social y Deportiva', {fondo: TOTEM, tinta: 0xe8ecea});
  aviso('frente', 0.35, 1.35, 2.23, 2.41, -0.15, 'El Alcázar', {fondo: TOTEM, tinta: 0xe8ecea});
  aviso('frente', 0.4, 1.34, 2.03, 2.15, -0.2, 'Universidad', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 0.16, 1.58, 1.75, 2.03, -0.2, 'Externado', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 0.4, 1.34, 1.6, 1.74, -0.2, 'de Colombia', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 0.65, 1.05, 1.12, 1.46, -0.15, '→', {fondo: TOTEM, tinta: 0xffffff});
  aviso('frente', 0.4, 1.3, 0.84, 1.06, -0.15, 'Acceso', {fondo: TOTEM, tinta: 0xffffff});

  // ---- Sides and back of the rear volume ----
  caja(0.03, 0.07, 0, 0.45, 2.14, 7.34, 'concreto', PIEDRA);
  caja(4.73, 4.77, 0, 0.45, 2.14, 7.34, 'concreto', PIEDRA);
  caja(0.06, 4.74, 0, 0.45, 7.33, 7.37, 'concreto', PIEDRA);
  ventana('der', 4.6, 5.8, 1.3, 2.3, 4.74, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
  ventana('izq', 4.2, 5.4, 1.3, 2.3, 0.06, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
  ventana('fondo', 0.8, 2.0, 1.3, 2.3, 7.34, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
  caja(3.1, 4.0, 0, 2.15, 7.33, 7.385, 'liso', MADERA);
}

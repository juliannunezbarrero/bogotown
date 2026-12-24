export const medidas = { ancho: 4.4, fondo: 10.2, alto: 6.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3de, ROJO = 0xa23a32, ROJO2 = 0x86302b, FRANJA = 0xc2402f;
  const NARANJA = 0xc98a35, OSCURO = 0x2b2a2b, VIDRIO = 0x2c3338, MADERA = 0xb58a3c, GRIS = 0x4d545e;
  const XL = 0.12, XR = 4.15, XB = 2.5, XC = 1.9, ZM = 7.2, ZF = 10.1;
  const YB = 2.9, YC = 6.4;
  const kl = 2.5 / (XC - XL), kr = 3.5 / (XR - XC);
  const h = (x) => x <= XC ? YC - (XC - x) * kl : YC - (x - XC) * kr;

  // ---- Main volumes ----
  caja(XL, XR, 0, YB, 0, ZM, 'ladrillo', BLANCO);
  caja(XL, XB, 0, YB, ZM, ZF, 'ladrillo', BLANCO);

  // ---- Upper storey walls under the gable ----
  const muro = (x0, x1, z, col) => cuad([x0, YB, z], [x1, YB, z], [x1, h(x1), z], [x0, h(x0), z], 'ladrillo', col);
  muro(XL, XC, 0, BLANCO);
  muro(XC, 3.0, 0, BLANCO);
  muro(3.0, XR - 0.01, 0, BLANCO);
  muro(XL, XC, ZF, BLANCO);
  muro(XC, XB, ZF, BLANCO);
  muro(XB, XR - 0.01, ZM, BLANCO);
  pano('izq', 0, ZF, YB, h(XL), XL, 'ladrillo', BLANCO);
  pano('der', ZM, ZF, YB, h(XB), XB, 'ladrillo', BLANCO);

  // ---- Red corrugated roof ----
  const T = 0.1;
  const faldon = (x0, x1, z0, z1) => {
    const a = h(x0), b = h(x1);
    cuad([x0, a + T, z0], [x1, b + T, z0], [x1, b + T, z1], [x0, a + T, z1], 'metal', ROJO);
    cuad([x0, a - 0.02, z0], [x1, b - 0.02, z0], [x1, b - 0.02, z1], [x0, a - 0.02, z1], 'liso', 0x5b3a30);
    for (const z of [z0, z1]) {
      cuad([x0, a - 0.06, z], [x1, b - 0.06, z], [x1, b + T, z], [x0, a + T, z], 'liso', ROJO2);
    }
    const n = Math.round((z1 - z0) / 0.3);
    for (let i = 1; i < n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      cuad([x0, a + T + 0.02, z - 0.03], [x1, b + T + 0.02, z - 0.03], [x1, b + T + 0.02, z + 0.03], [x0, a + T + 0.02, z + 0.03], 'metal', ROJO2);
    }
  };
  const Z0 = -0.4, Z1 = 10.17, XE = 4.28, XBE = 2.57;
  faldon(0.01, XC, Z0, Z1);
  faldon(XC, XE, Z0, 7.25);
  faldon(XC, XBE, 7.25, Z1);
  // eave edges
  pano('izq', Z0, Z1, h(0.01) - 0.06, h(0.01) + T, 0.01, 'liso', ROJO2);
  pano('der', Z0, 7.25, h(XE) - 0.06, h(XE) + T, XE, 'liso', ROJO2);
  pano('der', 7.25, Z1, h(XBE) - 0.06, h(XBE) + T, XBE, 'liso', ROJO2);
  // ridge cap
  caja(XC - 0.1, XC + 0.1, YC - 0.05, YC + 0.17, Z0, Z1, 'metal', ROJO2);

  // ---- Dormer and white chimney on the right slope ----
  caja(2.6, 3.4, 3.9, 5.08, 3.9, 5.4, 'liso', 0x7a3029);
  caja(2.6, 3.48, 5.06, 5.14, 3.82, 5.48, 'metal', ROJO);
  ventana('der', 4.02, 5.28, 4.3, 4.98, 3.4, {vidrio: VIDRIO, marco: 0x4a3a34, nx: 2, ny: 1});
  caja(3.05, 3.45, 3.7, 5.45, 2.9, 3.3, 'liso', 0xd9d8d2);
  caja(3.0, 3.5, 5.45, 5.53, 2.85, 3.35, 'concreto', 0xb9b6ae);

  // ---- Front facade: upper storey ----
  const triV = (x0, x1, y0) => {
    cuad([x0, y0, -0.02], [x1, y0, -0.02], [x1, h(x1) - 0.16, -0.02], [x0, h(x0) - 0.16, -0.02], 'vidrio', VIDRIO);
    caja(x0 - 0.04, x1 + 0.04, y0 - 0.06, y0, -0.07, 0, 'liso', BLANCO);
  };
  triV(0.2, 0.62, 3.3);
  triV(2.72, 3.72, 3.0);
  for (const x of [2.72, 3.05, 3.38, 3.7]) {
    caja(x - 0.02, x + 0.02, 3.0, h(x) - 0.18, -0.05, 0, 'liso', OSCURO);
  }
  caja(2.72, 3.55, 3.66, 3.7, -0.05, 0, 'liso', OSCURO);
  caja(0.39, 0.43, 3.3, h(0.41) - 0.18, -0.05, 0, 'liso', OSCURO);

  // green window
  ventana('frente', 1.14, 1.74, 3.92, 4.78, 0, {vidrio: 0x1f6b3c, marco: 0x1d5a34, nx: 2, ny: 2});

  // dark apex with wooden truss
  const yA = 5.5, xa = XC - (YC - yA) / kl + 0.1, xb = XC + (YC - yA) / kr - 0.1;
  cuad([xa, yA, -0.02], [xb, yA, -0.02], [XC, YC - 0.14, -0.02], [XC, YC - 0.14, -0.02], 'liso', OSCURO);
  caja(xa - 0.08, xb + 0.08, yA - 0.05, yA + 0.05, -0.1, 0, 'liso', MADERA);
  caja(XC - 0.045, XC + 0.045, yA - 0.25, YC - 0.05, -0.12, 0, 'liso', MADERA);

  // ---- Projecting sign and red band ----
  caja(XL, XR, 2.48, 2.68, -0.1, 0, 'liso', FRANJA);
  caja(0.55, 3.4, 2.7, 3.72, -0.28, 0, 'liso', 0xe9e8e4);
  aviso('frente', 1.0, 2.75, 3.03, 3.68, -0.3, 'YerPar', {fondo: 0xe9e8e4, tinta: 0xc23a22});
  aviso('frente', 0.62, 3.33, 2.75, 3.0, -0.3, 'Parques Infantiles y Deportivos', {fondo: 0xe9e8e4, tinta: 0x222222});

  // ---- Front facade: ground floor ----
  pano('frente', 1.78, 2.52, 0, 2.2, -0.015, 'liso', OSCURO);
  caja(1.72, 1.8, 0, 2.26, -0.06, 0, 'liso', 0x3a2f2a);
  caja(2.5, 2.58, 0, 2.26, -0.06, 0, 'liso', 0x3a2f2a);
  caja(1.72, 2.58, 2.2, 2.28, -0.06, 0, 'liso', 0x3a2f2a);
  caja(2.24, 2.5, 0.02, 2.18, -0.05, 0, 'liso', 0xb8562c);
  ventana('frente', 3.0, 3.95, 0.9, 2.15, 0, {vidrio: VIDRIO, marco: 0x3a3a3a, nx: 3, ny: 2});
  caja(2.95, 4.0, 0.82, 0.9, -0.09, 0, 'liso', BLANCO);

  // ---- Right side: ochre wall, grey section ----
  pano('der', 0.02, 4.2, 0, 2.6, XR + 0.012, 'liso', NARANJA);
  pano('der', 4.2, ZM - 0.02, 0, 2.6, XR + 0.012, 'liso', GRIS);
  ventana('der', 0.8, 1.8, 0.95, 2.05, XR + 0.012, {vidrio: VIDRIO, marco: 0xe8e6df, nx: 2, ny: 1});
  pano('der', 2.6, 3.5, 0, 2.1, XR + 0.025, 'liso', 0x6e3a26);
  ventana('der', 5.7, 6.6, 1.0, 1.95, XR + 0.012, {vidrio: VIDRIO, marco: 0xf0efea, nx: 2, ny: 2});
  pano('der', 4.5, 5.3, 0, 2.1, XR + 0.025, 'liso', 0x30343b);
  for (const z of [0.05, 2.2, 4.15, 7.05]) {
    caja(XR, XR + 0.07, 0, 2.6, z, z + 0.1, 'liso', 0x5a3b2a);
  }

  // ---- Left side ----
  ventana('izq', 1.6, 2.7, 0.95, 2.1, XL, {vidrio: VIDRIO, marco: 0x3a3a3a, saliente: 0.05, nx: 2, ny: 1});
  ventana('izq', 5.8, 6.9, 0.95, 2.1, XL, {vidrio: VIDRIO, marco: 0x3a3a3a, saliente: 0.05, nx: 2, ny: 1});
  pano('izq', 0.12, 10.05, 2.48, 2.68, XL - 0.015, 'liso', FRANJA);

  // ---- Back ----
  ventana('fondo', 0.8, 1.8, 3.5, 4.5, ZF, {vidrio: VIDRIO, marco: 0x3a3a3a, saliente: 0.05, nx: 2, ny: 1});
  pano('fondo', 1.0, 1.85, 0, 2.1, ZF + 0.02, 'liso', 0x4a3a30);
  ventana('fondo', 2.9, 3.8, 1.0, 2.0, ZM, {vidrio: VIDRIO, marco: 0x3a3a3a, saliente: 0.05, nx: 2, ny: 1});
}

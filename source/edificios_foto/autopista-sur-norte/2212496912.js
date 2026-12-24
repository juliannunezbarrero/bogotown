export const medidas = { ancho: 19.9, fondo: 32.2, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1e1c1d, RIB = 0x2b292a, MADERA = 0x43372f, MADERA2 = 0x3a302a, FONDO = 0x211c1a;
  const ROJO = 0xb23a45, ROJO2 = 0xa6343f, FALDON = 0x8f2b36, BLANCO = 0xe4e2dc, GRIS = 0x8b8a86;
  const ORO = 0xe0a02c, VID = 0x1c2226;
  const W = 6, X1 = 19.84, ZB = 26.3, ZF = 32.05;
  const R1 = 4.35, R2 = 4.2, T1 = 5.25, T2 = 4.95;

  // ---------- volumes: front wing and rear bar (L plan) ----------
  caja(0, W, 0, R1, 0, ZB, 'liso', NEGRO);
  caja(0, X1, 0, R2, ZB, ZF, 'liso', NEGRO);

  // ---------- roofs ----------
  techo(0.15, W - 0.15, 0.15, ZB, R1 + 0.02, 'metal', GRIS);
  techo(0.15, X1 - 0.15, ZB + 0.15, ZF - 0.15, R2 + 0.02, 'metal', GRIS);
  for (let z = 1; z < 26; z += 1) caja(0.15, W - 0.15, R1, R1 + 0.06, z, z + 0.06, 'metal', 0x7d7c79);
  for (let x = 1; x < 19.5; x += 1) caja(x, x + 0.06, R2, R2 + 0.06, ZB + 0.15, ZF - 0.15, 'metal', 0x7d7c79);

  // party-wall and rear parapets
  caja(0, 0.15, R2, 4.8, 0.15, ZF, 'concreto', 0xb9b6ae);
  caja(0.15, X1, R2, 4.7, ZF - 0.15, ZF, 'concreto', 0xb9b6ae);
  pano('izq', 0.02, ZF, 0, R2, -0.0, 'concreto', 0xc4c1b9);
  pano('fondo', 0, X1, 0, R2, ZF + 0.02, 'concreto', 0xb9b6ae);

  // ---------- timber slat parapets ----------
  const N1 = 7, P1 = (T1 - 3.88) / N1;
  for (let i = 0; i < N1; i++) {
    const y = 3.88 + i * P1, c = i % 2 ? MADERA : MADERA2;
    caja(0, W + 0.06, y, y + P1 - 0.045, -0.06, 0, 'liso', c);
    caja(W, W + 0.06, y, y + P1 - 0.045, 0, ZB, 'liso', c);
  }
  for (let i = 0; i <= 4; i++) {
    const x = i * (W - 0.1) / 4;
    caja(x, x + 0.1, R1, T1, 0, 0.08, 'metal', FONDO);
  }
  for (let i = 0; i <= 16; i++) {
    const z = 0.1 + i * (ZB - 0.2) / 16;
    caja(W - 0.08, W, R1, T1, z, z + 0.1, 'metal', FONDO);
  }
  // solid backing behind the lettering side
  caja(W - 0.05, W, R1, T1 - 0.05, 3, ZB, 'liso', FONDO);

  const N2 = 6, P2 = (T2 - 3.75) / N2;
  caja(W, X1, R2, T2 - 0.04, ZB, ZB + 0.08, 'liso', FONDO);
  caja(X1 - 0.08, X1, R2, T2 - 0.04, ZB, ZF, 'liso', FONDO);
  for (let i = 0; i < N2; i++) {
    const y = 3.75 + i * P2, c = i % 2 ? MADERA : MADERA2;
    caja(W + 0.06, X1 + 0.05, y, y + P2 - 0.04, ZB - 0.06, ZB, 'liso', c);
    caja(X1, X1 + 0.05, y, y + P2 - 0.04, ZB, ZF, 'liso', c);
  }

  // ---------- signs ----------
  aviso('der', 10.8, 16.1, 3.98, 5.2, W + 0.09, 'La Munich', {fondo: 0x33291f, tinta: ORO});
  aviso('der', 16.1, 18.9, 3.98, 5.0, W + 0.09, '1974', {fondo: 0x33291f, tinta: 0xe9e7e2});
  aviso('frente', 7.2, 12.7, 3.8, 4.9, ZB - 0.09, 'CARNES', {fondo: 0x33291f, tinta: 0xf0eeea});
  aviso('frente', 13.6, 17.9, 3.8, 4.9, ZB - 0.09, 'FINAS', {fondo: 0x33291f, tinta: ORO});

  // ---------- red awnings (continuous, mitred at the front corner) ----------
  const AT = 3.86, AB = 3.05, V = 1.2, AV = 2.83;
  const XE = W + V, ZE = ZB - V;
  // front
  cuad([0, AT, 0], [3, AT, 0], [3, AB, -V], [0, AB, -V], 'liso', ROJO);
  cuad([3, AT, 0], [W, AT, 0], [XE, AB, -V], [3, AB, -V], 'liso', ROJO2);
  cuad([0, AB, -V], [XE, AB, -V], [XE, AV, -V], [0, AV, -V], 'liso', FALDON);
  cuad([0, AT, 0], [0, AB, -V], [0, AB, 0], [0, AB, 0], 'liso', FALDON);
  // courtyard side
  const NS = 8;
  for (let i = 0; i < NS; i++) {
    const a = i * ZB / NS, b = (i + 1) * ZB / NS;
    const ea = i === 0 ? -V : a, eb = i === NS - 1 ? ZE : b;
    cuad([W, AT, a], [W, AT, b], [XE, AB, eb], [XE, AB, ea], 'liso', i % 2 ? ROJO : ROJO2);
    // support arms
    if (i > 0) cuad([W, AB, a], [XE, AB, a], [XE, AB - 0.05, a], [W, AB - 0.05, a], 'metal', 0x3a3838);
  }
  cuad([XE, AB, -V], [XE, AB, ZE], [XE, AV, ZE], [XE, AV, -V], 'liso', FALDON);
  // rear bar
  const cortes = [W, 10.4, 14.2, 17.7, X1];
  for (let i = 0; i < 4; i++) {
    const a = cortes[i], b = cortes[i + 1], ea = i === 0 ? XE : a;
    cuad([a, AT - 0.1, ZB], [b, AT - 0.1, ZB], [b, AB, ZE], [ea, AB, ZE], 'liso', i % 2 ? ROJO : ROJO2);
    cuad([ea, AB, ZE], [b, AB, ZE], [b, AV, ZE], [ea, AV, ZE], 'liso', FALDON);
  }
  cuad([X1, AT - 0.1, ZB], [X1, AB, ZE], [X1, AB, ZB], [X1, AB, ZB], 'liso', FALDON);

  // ---------- ground floor, street front ----------
  caja(0, W, 0, 0.22, -0.05, 0, 'concreto', 0x4a4644);
  for (let i = 0; i < 3; i++) {
    const a = 0.2 + i * 1.9;
    ventana('frente', a, a + 1.8, 0.25, 2.85, 0, {vidrio: VID, marco: 0x141314, nx: 3, ny: 2});
  }
  caja(0, W, 2.88, 3.0, -0.08, 0, 'metal', RIB);

  // ---------- ground floor, long courtyard side: dark ribbed shutters ----------
  for (let i = 0; i < NS; i++) {
    const a = i * ZB / NS, b = (i + 1) * ZB / NS;
    caja(W, W + 0.12, 0, 3.0, a, a + 0.18, 'liso', 0x151415);
    if (i === 2 || i === 5) {
      ventana('der', a + 0.3, b - 0.12, 0.1, 2.75, W, {vidrio: VID, marco: 0x141314, nx: 4, ny: 1});
    } else {
      for (let z = a + 0.36; z < b - 0.1; z += 0.24)
        caja(W, W + 0.04, 0.08, 2.75, z, z + 0.09, 'metal', RIB);
    }
    caja(W, W + 0.08, 2.78, 2.95, a + 0.18, b, 'metal', RIB);
  }
  // white downpipe in the inner corner
  caja(W + 0.02, W + 0.14, 0, 3.7, ZB - 0.16, ZB, 'metal', BLANCO);

  // ---------- ground floor, rear bar facing the main street ----------
  for (let i = 0; i < 4; i++) {
    const a = 6.3 + i * 2.95, b = a + 2.75;
    if (i === 1 || i === 2) {
      ventana('frente', a, b, 0.1, 2.75, ZB, {vidrio: VID, marco: 0x141314, nx: 4, ny: 1});
    } else {
      for (let x = a + 0.05; x < b - 0.05; x += 0.24)
        caja(x, x + 0.09, 0.08, 2.75, ZB - 0.04, ZB, 'metal', RIB);
    }
    caja(b + 0.02, b + 0.18, 0, 3.0, ZB - 0.1, ZB, 'liso', 0x151415);
  }
  caja(W, X1, 2.78, 2.95, ZB - 0.08, ZB, 'metal', RIB);
  // small notice board by the street corner
  caja(18.45, 19.45, 1.45, 2.5, ZB - 0.06, ZB, 'liso', 0x4a4340);
  aviso('frente', 18.52, 19.38, 1.98, 2.43, ZB - 0.08, 'La Munich', {fondo: 0x2a2523, tinta: 0xe9e7e2});
  aviso('frente', 18.52, 19.38, 1.52, 1.93, ZB - 0.08, 'CARNES', {fondo: 0x2a2523, tinta: 0xe9e7e2});

  // ---------- side-street face of the rear bar ----------
  for (let z = ZB + 0.3; z < 29.2; z += 0.24)
    caja(X1, X1 + 0.03, 0.08, 3.0, z, z + 0.09, 'metal', RIB);
  caja(X1, X1 + 0.05, 0, 2.6, 29.7, 31.3, 'metal', 0x4b4d4f);
  caja(X1, X1 + 0.05, 3.0, 3.15, ZB, ZF, 'metal', RIB);

  // ---------- rooftop extractors and corner lamp ----------
  for (const z of [11.5, 15.5]) {
    caja(3.9, 4.7, R1, 4.85, z, z + 0.8, 'metal', 0x9a9b99);
    caja(4.12, 4.48, 4.85, 5.5, z + 0.22, z + 0.58, 'metal', 0xb0b1af);
    caja(4.0, 4.6, 5.5, 5.62, z + 0.1, z + 0.7, 'metal', 0x9a9b99);
  }
  caja(0.02, 0.1, T1 - 0.1, 5.6, 0, 0.08, 'metal', 0x2a2a2a);
  caja(0.02, 0.1, 5.54, 5.6, -0.45, 0, 'metal', 0x2a2a2a);
  caja(0, 0.16, 5.48, 5.56, -0.6, -0.35, 'metal', 0x3a3a3a);
}

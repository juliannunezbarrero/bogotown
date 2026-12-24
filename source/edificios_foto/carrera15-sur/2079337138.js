export const medidas = { ancho: 41.6, fondo: 34.1, alto: 30.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.2, X1 = 41.3, ZF = 0.4, ZB = 32.0, ZB2 = 33.9, XN = 10.9;
  const GRIS = 0x8f959c, GRIS2 = 0x868c94, JUNTA = 0x666c74, BLANCO = 0xd9dcdc, PANEL = 0xc6cacb;
  const VID = 0x4c5b66, VERDE = 0x6f8f92, METAL = 0x7d858a, OSC = 0x3c4246;
  const YB = 7.6, H = 3.55, N = 5, YT = YB + H * N, YP = 26.2, YA = 28.0, ZA = 8.0;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, YB, 1.9, ZB, 'concreto', GRIS);
  caja(X0, X1, YB, YP, ZF, ZB, 'concreto', GRIS);
  caja(XN, X1, 0, YP, ZB, ZB2, 'concreto', GRIS2);
  // side walls run down to the ground, framing the recessed base
  caja(X0, X0 + 0.45, 0, YB, ZF, 1.9, 'concreto', GRIS);
  caja(X1 - 0.45, X1, 0, YB, ZF, 1.9, 'concreto', GRIS);
  // higher rear part, set back from the main facade
  caja(X0, X1, YP, YA, ZA, ZB, 'concreto', GRIS);

  // ---------- Office facade: 5 storeys, narrow windows between white fins ----------
  const A0 = X0 + 0.5, A1 = X1 - 0.5, M = 20, w = (A1 - A0) / M;
  pano('frente', X0, X1, YB, YP, ZF - 0.02, 'liso', BLANCO);
  for (let j = 0; j < N; j++) {
    const y = YB + j * H;
    for (let i = 0; i < M; i++) {
      const a = A0 + i * w;
      ventana('frente', a + 0.2, a + 1.3, y + 0.85, y + 3.0, ZF - 0.03,
        {vidrio: (i * 7 + j * 3) % 11 === 0 ? 0x65747c : VID, marco: 0x9ba3a7, grosor: 0.06, saliente: 0.05, ny: 2});
      pano('frente', a + 1.42, a + w - 0.1, y + 0.2, y + H - 0.12, ZF - 0.04, 'liso', PANEL);
    }
    if (j > 0) pano('frente', X0, X1, y - 0.04, y + 0.05, ZF - 0.05, 'liso', 0x9ca2a5);
  }
  for (let i = 0; i <= M; i++) {
    const a = A0 + i * w;
    caja(a - 0.06, a + 0.06, YB, YT + 0.2, 0.08, ZF, 'liso', 0xe2e4e3);
  }
  // facade frame
  caja(X0, X0 + 0.35, YB, YP, 0, ZF, 'concreto', 0xb4b9bc);
  caja(X1 - 0.35, X1, YB, YP, 0, ZF, 'concreto', 0xb4b9bc);
  caja(X0, X1, YT + 0.2, YP, 0, ZF, 'liso', 0xcbd0d1);

  // ---------- Ledge and base ----------
  caja(X0, X1, YB - 0.4, YB + 0.05, -0.65, 1.9, 'concreto', 0x989ea2);
  caja(X0 + 0.45, X1 - 0.45, 4.5, YB - 0.4, 0.7, 1.9, 'liso', 0xcfd3d3);
  for (let i = 1; i < M; i++) {
    const a = A0 + i * w;
    caja(a - 0.04, a + 0.04, 4.5, YB - 0.4, 0.58, 0.7, 'liso', 0xe2e4e3);
  }
  // metal canopy
  caja(X0 + 0.45, X1 - 0.45, 4.3, 4.55, -0.35, 1.9, 'metal', 0x65777a);
  // recessed glazed ground floor
  const B = 10, bw = (A1 - A0) / B;
  for (let i = 0; i < B; i++) {
    const a = A0 + i * bw;
    if (i === 4 || i === 5) {
      ventana('frente', a + 0.15, a + bw - 0.15, 0.08, 2.75, 1.88, {vidrio: 0x3f5157, marco: OSC, grosor: 0.1, saliente: 0.09, nx: 2});
      ventana('frente', a + 0.15, a + bw - 0.15, 2.85, 4.2, 1.88, {vidrio: VERDE, marco: OSC, grosor: 0.07, nx: 2});
    } else {
      caja(a + 0.1, a + bw - 0.1, 0, 0.4, 1.72, 1.9, 'concreto', 0x757b80);
      ventana('frente', a + 0.15, a + bw - 0.15, 0.42, 4.2, 1.88, {vidrio: VERDE, marco: OSC, grosor: 0.07, nx: 3, ny: 2});
    }
  }
  for (let i = 1; i < B; i += 2) {
    const a = A0 + i * bw;
    caja(a - 0.22, a + 0.22, 0, 4.3, 0.75, 1.2, 'concreto', 0xa3a8ab);
  }

  // ---------- Left side: blank concrete wall with storey joints ----------
  const lateral = (cara, p, zf) => {
    pano(cara, 1.95, ZB, 3.75, 3.84, p, 'liso', JUNTA);
    for (let j = 0; j <= N; j++) {
      const y = YB + j * H;
      pano(cara, ZF, zf, y - 0.05, y + 0.05, p, 'liso', JUNTA);
      // slight tone changes between concrete pours
      if (j < N && j % 2 === 0) pano(cara, ZF, zf, y + 0.05, y + H - 0.05, p + (cara === 'izq' ? 0.02 : -0.02), 'concreto', 0x8a9098);
    }
    pano(cara, ZA, ZB, YP - 0.03, YP + 0.04, p, 'liso', JUNTA);
  };
  lateral('izq', X0 - 0.04, ZB);
  lateral('der', X1 + 0.04, ZB2);

  // ---------- Back: simpler rhythm of windows ----------
  const trasera = (a0, a1, n, p) => {
    rejilla(a0, a1, YB, YT, n, N, (u0, u1, v0, v1) => {
      ventana('fondo', u0, u1, v0 + 0.95, v1 - 0.65, p, {vidrio: VID, marco: 0x90989c, nx: 2});
    }, {margenX: 0.65, margenY: 0});
    for (let j = 0; j <= N; j++) pano('fondo', a0, a1, YB + j * H - 0.05, YB + j * H + 0.05, p + 0.03, 'liso', JUNTA);
  };
  trasera(X0 + 0.3, XN - 0.2, 3, ZB);
  trasera(XN + 0.3, X1 - 0.3, 9, ZB2);
  ventana('fondo', 14, 17, 0.1, 3.0, ZB2, {vidrio: 0x46535a, marco: OSC, nx: 2});
  for (let i = 0; i < 5; i++) ventana('fondo', 19 + i * 4.2, 21.8 + i * 4.2, 3.9, 5.7, ZB2, {vidrio: VID, marco: 0x90989c, nx: 2});

  // ---------- Front terrace ----------
  techo(X0 + 0.1, X1 - 0.1, ZF, ZA, YP + 0.02, 'concreto', 0x9b9c99);
  baranda('frente', X0 + 0.1, X1 - 0.1, YP, 0.25, {alto: 1.25, color: METAL, vidrio: 0x9db4bf});
  baranda('izq', 0.3, ZA, YP, X0 + 0.12, {alto: 1.25, color: METAL, vidrio: 0x9db4bf});
  baranda('der', 0.3, ZA, YP, X1 - 0.12, {alto: 1.25, color: METAL, vidrio: 0x9db4bf});
  // light steel frame running along the front edge
  for (let i = 0; i <= M; i++) {
    const a = X0 + 0.2 + i * (X1 - X0 - 0.4) / M;
    caja(a - 0.04, a + 0.04, YP, YP + 1.5, 0.3, 0.38, 'metal', METAL);
    caja(a - 0.03, a + 0.03, YP + 1.42, YP + 1.5, 0.38, 1.5, 'metal', METAL);
  }
  caja(X0 + 0.15, X1 - 0.15, YP + 1.42, YP + 1.52, 0.26, 0.38, 'metal', METAL);
  caja(X0 + 0.15, X1 - 0.15, YP + 1.42, YP + 1.52, 1.44, 1.54, 'metal', METAL);
  for (const x of [X0 + 0.2, 10.5, 20.75, 31, X1 - 0.2]) caja(x - 0.05, x + 0.05, YP, YP + 1.45, 1.44, 1.54, 'metal', METAL);
  // set-back wall facing the terrace
  for (let i = 0; i < 10; i++) {
    const a = A0 + i * bw;
    ventana('frente', a + 0.35, a + bw - 0.35, YP + 0.12, YA - 0.3, ZA, {vidrio: 0x586a73, marco: METAL, nx: 3});
  }

  // ---------- Rear roof ----------
  techo(X0 + 0.25, X1 - 0.25, ZA + 0.25, ZB - 0.25, YA + 0.03, 'concreto', 0x8d8e8c);
  const c = 0xa0a5a8;
  caja(X0, X1, YA, YA + 0.3, ZA, ZA + 0.25, 'concreto', c);
  caja(X0, X1, YA, YA + 0.3, ZB - 0.25, ZB, 'concreto', c);
  caja(X0, X0 + 0.25, YA, YA + 0.3, ZA + 0.25, ZB - 0.25, 'concreto', c);
  caja(X1 - 0.25, X1, YA, YA + 0.3, ZA + 0.25, ZB - 0.25, 'concreto', c);
  // machine room and equipment
  caja(17, 24, YA, 29.6, 18, 25, 'concreto', 0x92979b);
  techo(16.9, 24.1, 17.9, 25.1, 29.62, 'liso', 0x858986);
  ventana('frente', 19.8, 20.9, YA + 0.05, 29.4, 18, {vidrio: 0x4a5357, marco: OSC});
  for (let i = 0; i < 3; i++) {
    const z = 13 + i * 2.6;
    caja(2.0, 4.0, YA, YA + 1.0, z, z + 1.9, 'metal', 0xa8adae);
    caja(2.3, 3.7, YA + 1.0, YA + 1.15, z + 0.3, z + 1.6, 'metal', 0x6d7476);
  }
  for (let i = 0; i < 4; i++) caja(28 + i * 2.8, 30 + i * 2.8, YA, YA + 1.1, 20, 22, 'metal', 0xa8adae);
  // antennas
  caja(0.9, 0.97, YA, 30.4, 9.5, 9.57, 'metal', METAL);
  caja(0.9, 0.97, YA, 30.4, 22, 22.07, 'metal', METAL);
}

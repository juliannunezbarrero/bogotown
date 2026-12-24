export const medidas = { ancho: 49.5, fondo: 31.5, alto: 34 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 11, X1 = 45.4, ZB = 27.5;      // tower footprint
  const YP = 0.9, YS = 6.6, YT = 7.2;       // platform, canopy underside, tower start
  const NF = 7, HF = 3.4, YR = YT + NF * HF; // office floors, roof level (31.0)
  const YC = 32;                             // front parapet top
  const ZL = 1.2;                            // recessed shopfront plane
  const NEGRO = 0x242528, GRAFITO = 0x55565a, PIEDRA = 0x8b8c8d, CLARO = 0xc9c5bd;
  const BLANCO = 0xe6e6e3, MARCO = 0x34404c, ALU = 0xa9adb0;
  const VID = [0x587a9f, 0x527497, 0x5e80a4], ANT = [0x46627f, 0x415c78, 0x4b6885];

  // ---------- Main volumes ----------
  caja(X0, X1, 0, YP, 0.2, ZB, 'concreto', 0x77777a);
  caja(X0, X1, YP, YS, ZL, ZB, 'liso', 0xbfbdb8);
  caja(X0, X1, YS, YT, -0.8, 1.5, 'liso', NEGRO);
  caja(X0 - 0.5, X1 + 0.9, YS, YT, 1.5, ZB, 'liso', NEGRO);
  caja(X0, X1, YT, YR, 0, ZB, 'liso', CLARO);

  // ---------- Entrance steps and planters ----------
  for (let i = 0; i < 4; i++) {
    caja(X0, X1, 0, 0.18 * (i + 1), -1.2 + i * 0.35, 0.2, 'concreto', i % 2 ? 0x707072 : 0x7c7c7e);
  }
  const jardineras = [[18.1, 21.8], [28.2, 32.3], [40.6, 43.4]];
  for (const [a, b] of jardineras) {
    caja(a, b, 0, 1.05, -1.4, 0.3, 'liso', 0x2c2d30);
    caja(a + 0.12, b - 0.12, 1.05, 1.2, -1.28, 0.18, 'liso', 0x3d5230);
  }

  // ---------- Dark columns of the ground floor ----------
  const B = (X1 - X0) / 4;
  for (let i = 1; i < 4; i++) {
    const c = X0 + i * B;
    caja(c - 0.32, c + 0.32, YP, YS, 0.45, ZL, 'liso', 0x35363a);
  }
  caja(X1 - 0.65, X1, YP, YS, 0.45, ZL, 'liso', 0x35363a);

  // ---------- Bay 1: Marlon Becerra dental clinic ----------
  const P = ZL;
  let a = X0 + 0.05, b = X0 + B - 0.34;
  pano('frente', a, b, YP, YS, P - 0.01, 'liso', BLANCO);
  ventana('frente', a + 0.05, a + 1.65, YP + 0.05, 3.8, P - 0.02, {vidrio: 0xa9b6b8, marco: ALU, grosor: 0.05});
  ventana('frente', a + 1.75, a + 3.75, YP + 0.05, 3.8, P - 0.02, {vidrio: 0x59656a, marco: ALU, nx: 2});
  ventana('frente', a + 3.85, a + 6.7, YP + 0.05, 3.8, P - 0.02, {vidrio: 0x8b999d, marco: ALU, nx: 2});
  ventana('frente', a + 0.05, a + 2.9, 4.72, YS - 0.05, P - 0.02, {vidrio: 0x8b999d, marco: ALU, nx: 2});
  ventana('frente', a + 3.0, a + 6.7, 4.72, YS - 0.05, P - 0.02, {vidrio: 0x4a565c, marco: ALU, nx: 3});
  caja(a, b, 3.86, 4.66, P - 0.22, P, 'liso', 0xeeeeec);
  aviso('frente', a + 0.3, a + 5.4, 3.92, 4.6, P - 0.24, 'MARLON BECERRA', {fondo: 0xeeeeec, tinta: 0x4b4b4d});
  aviso('frente', a + 5.6, b - 0.1, 4.0, 4.5, P - 0.24, 'Odontología', {fondo: 0xeeeeec, tinta: 0xb04a4a});

  // ---------- Bay 2: papered-over shopfront ----------
  a = X0 + B + 0.34; b = X0 + 2 * B - 0.34;
  rejilla(a, b, YP + 0.02, YS - 0.02, 5, 2, (p, q, r, s, i, j) => {
    ventana('frente', p, q, r, s, P - 0.02, {vidrio: (i + j) % 3 ? 0xc3cac8 : 0xb4bdbc, marco: 0x55595c, grosor: 0.06});
    if (j === 1) pano('frente', p + 0.09, q - 0.09, r + 0.09, s - 0.75 - 0.12 * (i % 2), P - 0.05, 'liso', 0xdededa);
  }, {margenX: 0.02, margenY: 0.03});

  // ---------- Bay 3: blue shop ----------
  a = X0 + 2 * B + 0.34; b = X0 + 3 * B - 0.34;
  rejilla(a, b, YP + 0.02, 3.8, 5, 1, (p, q, r, s, i) => {
    ventana('frente', p, q, r, s, P - 0.02, {vidrio: 0x46545f, marco: 0x55595c});
    if (i === 0) pano('frente', p + 0.2, q - 0.2, r + 0.7, s - 0.5, P - 0.05, 'liso', 0x2f56a8);
    if (i === 3) pano('frente', p + 0.12, q - 0.12, r + 0.15, s - 0.15, P - 0.05, 'liso', 0x2a2350);
    if (i === 4) pano('frente', p + 0.2, q - 0.2, r + 0.4, s - 0.4, P - 0.05, 'liso', 0xb9b4d6);
  }, {margenX: 0.03, margenY: 0.03});
  ventana('frente', a, b, 4.7, YS - 0.05, P - 0.02, {vidrio: 0x46545f, marco: 0x55595c, nx: 5});
  caja(a, b, 3.86, 4.66, P - 0.22, P, 'liso', 0x25409a);
  aviso('frente', a + 3.2, b - 0.3, 3.92, 4.6, P - 0.24, '100', {fondo: 0x25409a, tinta: 0xffffff});

  // ---------- Bay 4: bank on the corner ----------
  a = X0 + 3 * B + 0.34; b = X1 - 0.67;
  ventana('frente', a, b, YP + 0.05, 3.8, P - 0.02, {vidrio: 0x5b6a72, marco: ALU, nx: 5});
  ventana('frente', a, b, 4.7, YS - 0.05, P - 0.02, {vidrio: 0x5b6a72, marco: ALU, nx: 5});
  caja(a, b, 3.8, 4.68, P - 0.25, P, 'liso', 0xd3202a);
  aviso('frente', a + 0.2, b - 0.2, 3.86, 4.62, P - 0.27, 'Scotiabank COLPATRIA', {fondo: 0xd3202a, tinta: 0xffffff});

  // ---------- Curtain walls ----------
  // k(u, v, y0, y1, off, thickness) places flat bars on either glazed face
  const barra = (cara, u0, u1, y0, y1, d, col) => {
    if (cara === 'frente') caja(u0, u1, y0, y1, -d, 0, 'metal', col);
    else caja(X1, X1 + d, y0, y1, u0, u1, 'metal', col);
  };
  const cortina = (cara, u0, u1, n) => {
    const p = cara === 'frente' ? -0.03 : X1 + 0.03;
    const w = (u1 - u0) / n;
    for (let f = 0; f < NF; f++) {
      const y = YT + f * HF;
      for (let i = 0; i < n; i++) {
        const t = (i * 5 + f * 7 + ((i * f) % 4)) % 3;
        pano(cara, u0 + i * w, u0 + (i + 1) * w, y, y + 0.95, p, 'vidrio', ANT[t]);
        pano(cara, u0 + i * w, u0 + (i + 1) * w, y + 0.95, y + HF, p, 'vidrio', VID[t]);
      }
      barra(cara, u0, u1, y - 0.03, y + 0.03, 0.06, MARCO);
      barra(cara, u0, u1, y + 0.93, y + 0.97, 0.05, MARCO);
    }
    for (let i = 0; i <= n; i++) {
      const c = Math.min(u1 - 0.02, Math.max(u0 + 0.02, u0 + i * w));
      barra(cara, c - 0.02, c + 0.02, YT, YR, 0.055, MARCO);
    }
  };
  cortina('frente', 14.7, 42.5, 20);
  cortina('der', 4.6, 25, 15);

  // Glass parapet continuing the main facade
  caja(14.7, 42.5, YR, YC, 0, 0.3, 'liso', 0x6d7276);
  for (let i = 0; i < 20; i++) {
    const w = 27.8 / 20;
    pano('frente', 14.7 + i * w, 14.7 + (i + 1) * w, YR, YC, -0.03, 'vidrio', VID[i % 3]);
  }
  caja(14.7, 42.5, YR - 0.03, YR + 0.03, -0.06, 0, 'metal', MARCO);
  caja(14.7, 42.5, YC, YC + 0.12, -0.08, 0.35, 'metal', 0x44484c);

  // ---------- Stone cladding ----------
  const piedra = (cara, u0, u1, y0, y1, p, nx, ny, cols) => {
    rejilla(u0, u1, y0, y1, nx, ny, (q0, q1, r0, r1, i, j) => {
      pano(cara, q0, q1, r0, r1, p, 'liso', cols[(i * 2 + j * 3 + ((i * j) % 5)) % cols.length]);
    }, {margenX: 0.012, margenY: 0.012});
  };
  const OSC = [0x55565a, 0x4f5054, 0x5b5c60, 0x525357];
  const GRI = [0x8b8c8d, 0x858687, 0x919293, 0x88898b];
  // left strip, dark granite
  caja(X0, 13.1, YT, YC + 0.12, -0.12, 1.5, 'liso', 0x3c3d40);
  piedra('frente', X0, 13.1, YT, YC + 0.12, -0.14, 2, 28, OSC);
  piedra('izq', -0.12, 1.5, YT, YC + 0.12, X0 - 0.02, 1, 28, OSC);
  // right strip, grey stone wrapping the corner
  caja(42.5, X1, YT, YC + 0.6, -0.12, 3, 'liso', 0x707173);
  piedra('frente', 42.5, X1, YT, YC + 0.6, -0.14, 3, 28, GRI);
  piedra('der', -0.12, 3, YT, YC + 0.6, X1 + 0.02, 3, 28, GRI);

  // ---------- Louvre strips ----------
  pano('frente', 13.1, 14.7, YT, YR, -0.015, 'liso', 0x26282b);
  pano('der', 3, 4.6, YT, YR, X1 + 0.015, 'liso', 0x26282b);
  for (let y = YT + 0.15; y < YR - 0.1; y += 0.36) {
    caja(13.1, 14.7, y, y + 0.13, -0.09, 0, 'metal', 0x75797c);
    caja(X1, X1 + 0.09, y, y + 0.13, 3, 4.6, 'metal', 0x6a6e71);
  }
  caja(13.1, 14.7, YR, YC + 0.12, -0.05, 0.3, 'liso', GRAFITO);

  // ---------- Portal frame of the right facade, with open slot at the top ----------
  caja(X1 - 0.9, X1 + 0.35, YT, YC + 0.6, 25, ZB, 'liso', PIEDRA);
  piedra('der', 25, ZB, YT, YC + 0.6, X1 + 0.37, 2, 28, GRI);
  caja(X1 - 0.9, X1 + 0.35, YC - 0.2, YC + 0.6, 3, 25, 'liso', 0x96979a);
  caja(X1 - 0.3, X1, YR, YR + 0.25, 3, 25, 'liso', 0x6d7276);
  for (let i = 1; i < 5; i++) {
    const z = 3 + i * 4.4;
    caja(X1 - 0.6, X1 - 0.3, YR, YC - 0.2, z - 0.12, z + 0.12, 'metal', 0x606468);
  }

  // ---------- Right side, ground floor ----------
  for (let i = 0; i < 5; i++) {
    const z0 = 1.6 + i * 5.1, z1 = z0 + 4.6;
    ventana('der', z0, z1, YP + 0.05, 3.8, X1, {vidrio: 0x56656d, marco: ALU, nx: 3});
    ventana('der', z0, z1, 4.7, YS - 0.05, X1, {vidrio: 0x56656d, marco: ALU, nx: 3});
    caja(X1, X1 + 0.18, YP, YS, z1 + 0.05, z1 + 0.45, 'liso', 0x35363a);
  }
  caja(X1, X1 + 0.25, 3.85, 4.65, 1.6, 11.3, 'liso', 0xd3202a);
  aviso('der', 2, 11, 3.9, 4.6, X1 + 0.27, 'Scotiabank COLPATRIA', {fondo: 0xd3202a, tinta: 0xffffff});

  // ---------- Left side ----------
  ventana('izq', 1.4, 3.9, YP + 0.05, YS - 0.05, X0, {vidrio: 0x93a3a6, marco: ALU, nx: 2, ny: 2});
  ventana('izq', 4.0, 17.8, 4.3, YS - 0.05, X0, {vidrio: 0x74858b, marco: ALU, nx: 8});
  for (let f = 0; f < NF; f++) {
    const y = YT + f * HF;
    caja(X0 - 0.03, X0, y - 0.02, y + 0.03, 1.5, ZB, 'liso', 0xaaa69e);
    ventana('izq', 19.5, 21.3, y + 1, y + 2.7, X0, {vidrio: 0x4d5f6c, marco: 0x5a5e61, nx: 2});
    ventana('izq', 23.3, 25.1, y + 1, y + 2.7, X0, {vidrio: 0x4d5f6c, marco: 0x5a5e61, nx: 2});
  }

  // ---------- Low glazed pavilion and terrace on the left ----------
  caja(0.6, X0, 0, 0.9, 2, 18.5, 'concreto', 0x6b6b6d);
  caja(2.2, X0, 0.9, 3.75, 5, 18, 'liso', 0xb9b6af);
  caja(1.6, X0, 3.75, 4.05, 4.2, 18.4, 'liso', NEGRO);
  ventana('frente', 2.25, X0 - 0.1, 0.95, 3.7, 5, {vidrio: 0x7d9092, marco: 0x4a4e51, nx: 6});
  ventana('izq', 5.1, 17.9, 0.95, 3.7, 2.2, {vidrio: 0x7d9092, marco: 0x4a4e51, nx: 8});
  caja(0.6, 7.2, 0, 1.35, 1.7, 2.3, 'liso', 0x2c2d30);
  caja(7.2, X0, 0, 1.1, 1.55, 3, 'liso', 0x2c2d30);
  caja(7.35, X0 - 0.15, 1.1, 1.28, 1.7, 2.85, 'liso', 0x3d5230);
  baranda('izq', 2.3, 18.4, 0.9, 0.7, {alto: 1, color: 0x3a3c3f, vidrio: 0x9fb0b2});

  // ---------- Back ----------
  for (let f = 0; f < NF; f++) {
    const y = YT + f * HF;
    caja(X0, X1, y - 0.03, y + 0.04, ZB, ZB + 0.05, 'liso', 0xaaa69e);
    rejilla(12.2, 44.2, y + 0.95, y + 2.75, 8, 1, (p, q, r, s) => {
      ventana('fondo', p, q, r, s, ZB, {vidrio: 0x4d6274, marco: 0x5a5e61, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  }
  rejilla(12.2, 44.2, 1.2, 4.2, 6, 1, (p, q, r, s, i) => {
    if (i === 2) pano('fondo', p, q, 0.9, s, ZB + 0.03, 'metal', 0x55595c);
    else ventana('fondo', p, q, r, s, ZB, {vidrio: 0x4d6274, marco: 0x5a5e61, nx: 3});
  }, {margenX: 0.5, margenY: 0});

  // ---------- Roof ----------
  techo(X0, X1, 0, ZB, YR + 0.02, 'concreto', 0x85847f);
  caja(X0, X0 + 0.3, YR, YC, 1.5, ZB, 'liso', CLARO);
  caja(X0, X1 - 0.9, YR, YC, ZB - 0.3, ZB, 'liso', CLARO);
  caja(X0 - 0.04, X0 + 0.34, YC, YC + 0.1, 1.5, ZB, 'metal', 0x6d7276);
  caja(X0, X1 - 0.9, YC, YC + 0.1, ZB - 0.34, ZB + 0.04, 'metal', 0x6d7276);
  // lift and stair housing
  caja(18, 27, YR, 33.7, 13, 20, 'liso', 0xa5a39d);
  caja(17.8, 27.2, 33.7, 33.9, 12.8, 20.2, 'liso', 0x6d6e6f);
  pano('frente', 19, 20, YR, 33.1, 12.97, 'metal', 0x55595c);
  for (let i = 0; i < 6; i++) caja(22, 26, 31.7 + i * 0.28, 31.82 + i * 0.28, 12.93, 13, 'metal', 0x606468);
  // air-conditioning units
  for (let i = 0; i < 4; i++) {
    const x = 30.5 + i * 3;
    caja(x, x + 2.1, YR, 32.5, 14, 16.2, 'metal', 0xb0b3b4);
    caja(x + 0.4, x + 1.7, 32.5, 32.65, 14.45, 15.75, 'metal', 0x4a4d50);
  }
  caja(27, 41.6, YR, YR + 0.45, 17.2, 17.8, 'metal', 0x9a9d9f);
}

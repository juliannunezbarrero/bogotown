export const medidas = { ancho: 10, fondo: 14.7, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xc1932f, OCRE2 = 0xa87c26, BLANCO = 0xdedfdc, NEGRO = 0x25262a;
  const AZUL = 0x39434f, MARCO = 0xd9dcda, MURO = 0xb9b2a2, OSC = 0x1d2123;

  // ---------- Main volumes ----------
  caja(0, 10, 0, 3.1, 1.5, 14.7, 'concreto', MURO);
  caja(0, 10, 3.1, 6.05, 0.2, 14.7, 'concreto', MURO);
  // party walls enclosing the recessed ground floor
  caja(0, 0.3, 0, 3.1, 0, 1.5, 'liso', OCRE);
  caja(9.7, 10, 0, 3.1, 0, 1.5, 'liso', OCRE);

  // ---------- Upper facade: ochre frame around recessed windows ----------
  caja(0, 10, 5.65, 6.45, 0, 0.2, 'liso', OCRE);
  caja(0, 0.4, 3.1, 5.65, 0, 0.2, 'liso', OCRE);
  caja(3.7, 4.1, 3.1, 5.65, 0, 0.2, 'liso', OCRE);
  caja(6.0, 6.6, 3.1, 5.65, 0, 0.2, 'liso', OCRE);
  caja(9.7, 10, 3.1, 5.65, 0, 0.2, 'liso', OCRE);
  caja(0.4, 3.7, 3.1, 3.5, 0, 0.2, 'liso', OCRE);
  caja(6.6, 9.7, 3.1, 3.5, 0, 0.2, 'liso', OCRE);
  // projecting pilasters and mouldings
  caja(3.75, 4.05, 3.1, 5.65, -0.07, 0, 'liso', OCRE);
  caja(6.1, 6.5, 3.1, 5.65, -0.07, 0, 'liso', OCRE);
  caja(0, 10, 5.65, 5.75, -0.07, 0, 'liso', OCRE2);
  caja(0.4, 3.7, 3.44, 3.52, -0.05, 0.2, 'liso', OCRE2);
  caja(6.6, 9.7, 3.44, 3.52, -0.05, 0.2, 'liso', OCRE2);
  // dark slab edge under the central window
  caja(4.05, 6.1, 3.0, 3.16, -0.08, 0.2, 'liso', NEGRO);

  // left window: sidelight, large pane, two sidelights
  const persiana = 0x9b9780, claro = 0xa9b0ab, gris = 0x7f8e96;
  const V = (a, b, y0, col) => ventana('frente', a, b, y0, 5.65, 0.2,
    {vidrio: col, marco: MARCO, grosor: 0.06, saliente: 0.06});
  V(0.4, 0.9, 3.52, claro);
  V(0.9, 2.85, 3.52, persiana);
  V(2.85, 3.27, 3.52, claro);
  V(3.27, 3.7, 3.52, claro);
  // central window, taller
  V(4.1, 4.5, 3.16, claro);
  V(4.5, 6.0, 3.16, gris);
  // right window
  V(6.6, 7.1, 3.52, claro);
  V(7.1, 8.85, 3.52, persiana);
  V(8.85, 9.27, 3.52, claro);
  V(9.27, 9.7, 3.52, claro);
  // blind stripes on the lower half of the large panes
  for (let i = 0; i < 6; i++) {
    const y = 3.68 + i * 0.17;
    caja(0.98, 2.77, y, y + 0.035, 0.16, 0.2, 'liso', 0xbcb494);
    caja(7.18, 8.77, y, y + 0.035, 0.16, 0.2, 'liso', 0xbcb494);
  }

  // ---------- Parapet and roof ----------
  caja(0, 0.2, 6.05, 6.45, 0.2, 14.7, 'liso', OCRE2);
  caja(9.8, 10, 6.05, 6.45, 0.2, 14.7, 'liso', OCRE2);
  caja(0.2, 9.8, 6.05, 6.45, 14.5, 14.7, 'concreto', MURO);
  caja(0, 10, 6.45, 6.55, -0.1, 0.26, 'metal', AZUL);
  caja(0, 0.24, 6.45, 6.52, 0.26, 14.7, 'metal', AZUL);
  caja(9.76, 10, 6.45, 6.52, 0.26, 14.7, 'metal', AZUL);
  caja(0.24, 9.76, 6.45, 6.52, 14.46, 14.7, 'metal', AZUL);
  techo(0.2, 9.8, 0.2, 14.5, 6.07, 'metal', 0x7d8182);
  for (let i = 0; i < 12; i++) {
    const x = 0.8 + i * 0.76;
    caja(x, x + 0.06, 6.05, 6.12, 0.2, 14.5, 'metal', 0x6c7072);
  }
  // skylights and vent
  for (const z of [5, 9.5]) {
    caja(3.6, 5.4, 6.05, 6.32, z, z + 1.6, 'metal', 0x8f9496);
    techo(3.7, 5.3, z + 0.1, z + 1.5, 6.33, 'vidrio', 0x8fa3aa);
  }
  caja(7.4, 7.8, 6.05, 6.9, 11.5, 11.9, 'metal', 0x8b8f90);

  // satellite dish at the right corner
  caja(9.2, 9.26, 6.05, 7.05, 0.5, 0.56, 'metal', 0x77797a);
  {
    const cx = 9.23, cy = 7.05, cz = 0.5, r = 0.42, n = 10;
    for (let i = 0; i < n; i += 2) {
      const P = k => {
        const t = k / n * Math.PI * 2;
        return [cx + r * Math.cos(t), cy + r * Math.sin(t), cz - 0.12 + 0.1 * Math.sin(t)];
      };
      cuad([cx, cy, cz + 0.03], P(i), P(i + 1), P(i + 2), 'metal', 0xc3c5c3);
    }
    caja(9.215, 9.245, 7.03, 7.06, 0.12, 0.54, 'metal', 0x66696a);
  }

  // ---------- Round logo on the parapet ----------
  caja(7.55, 9.05, 5.95, 6.25, -0.14, 0, 'liso', NEGRO);
  aviso('frente', 7.57, 7.98, 5.97, 6.23, -0.15, 'The', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 8.62, 9.03, 5.97, 6.23, -0.15, 'Bro', {fondo: NEGRO, tinta: 0xffffff});
  caja(8.0, 8.6, 5.8, 6.4, -0.17, 0, 'liso', NEGRO);
  {
    const disco = (r, z, col, cx, cy) => {
      const n = 16;
      for (let i = 0; i < n; i += 2) {
        const P = k => {
          const t = k / n * Math.PI * 2;
          return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
        };
        cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', col);
      }
    };
    disco(0.5, -0.18, 0x17181a, 8.3, 6.1);
    disco(0.45, -0.19, 0xe2ddce, 8.3, 6.1);
    disco(0.41, -0.2, 0x1c1d20, 8.3, 6.1);
    disco(0.28, -0.21, 0xd9b7a6, 8.3, 6.12);
    disco(0.12, -0.22, 0xf0ebe4, 8.3, 6.04);
    disco(0.05, -0.23, 0x222222, 8.3, 6.07);
    disco(0.04, -0.23, 0x222222, 8.19, 6.2);
    disco(0.04, -0.23, 0x222222, 8.41, 6.2);
  }

  // ---------- Ground floor left: recessed restaurant ----------
  pano('frente', 0.3, 4.2, 0, 3.1, 1.48, 'liso', 0x2b211c);
  ventana('frente', 0.4, 1.6, 0.7, 2.6, 1.46, {vidrio: 0x2a3032, marco: OSC, nx: 2});
  ventana('frente', 1.7, 2.7, 0, 2.6, 1.46, {vidrio: 0x23292b, marco: OSC, nx: 2});
  ventana('frente', 2.8, 3.5, 0.7, 2.6, 1.46, {vidrio: 0x2a3032, marco: OSC});
  // timber and dried foliage cladding at both sides
  caja(0.3, 0.55, 0, 2.7, 0.02, 0.4, 'liso', 0x70401f);
  caja(3.55, 4.2, 0, 3.1, 0.05, 1.5, 'liso', 0x643619);
  for (let i = 0; i < 5; i++) {
    caja(3.58 + i * 0.125, 3.64 + i * 0.125, 0, 2.75, 0.01, 0.05, 'liso', i % 2 ? 0x8a4e25 : 0x4b2a16);
  }
  // hanging greenery along the lintel
  caja(0.3, 4.2, 2.7, 3.1, 0.05, 0.3, 'liso', NEGRO);
  for (let i = 0; i < 13; i++) {
    const x = 0.35 + i * 0.25;
    caja(x, x + 0.22, 2.42 + (i * 7 % 5) * 0.05, 2.75, 0.03, 0.25, 'liso', i % 2 ? 0x3f5230 : 0x53663a);
  }

  // ---------- White entrance bay ----------
  caja(4.2, 4.6, 0, 3.1, 0.05, 1.5, 'liso', BLANCO);
  caja(5.55, 6.0, 0, 3.1, 0.05, 1.5, 'liso', BLANCO);
  caja(4.6, 5.55, 2.15, 3.1, 0.05, 1.5, 'liso', BLANCO);
  caja(4.6, 5.55, 0, 2.15, 0.4, 1.5, 'liso', 0x3a3f40);
  ventana('frente', 4.62, 5.53, 0.02, 2.13, 0.4, {vidrio: 0x3d5450, marco: 0x2b2f30, nx: 2});
  aviso('frente', 5.12, 5.5, 2.3, 2.46, 0.04, '116-14', {fondo: 0x2b2f30, tinta: 0xffffff});
  caja(6.0, 6.5, 0, 3.1, 0, 1.5, 'liso', OCRE);

  // ---------- Ground floor right: dark shopfront ----------
  caja(6.5, 9.7, 2.65, 3.1, 0.1, 1.5, 'liso', NEGRO);
  caja(6.5, 9.7, 0, 2.65, 0.6, 1.5, 'liso', 0x25211f);
  ventana('frente', 6.55, 7.55, 0.5, 2.6, 0.6, {vidrio: 0x2b3538, marco: OSC});
  ventana('frente', 7.6, 8.6, 0.02, 2.6, 0.6, {vidrio: 0x263033, marco: OSC, nx: 2});
  ventana('frente', 8.65, 9.65, 0.5, 2.6, 0.6, {vidrio: 0x2b3538, marco: OSC});
  // neon sign hung from the lintel
  caja(7.0, 8.5, 2.1, 2.7, 0.12, 0.17, 'liso', 0x111417);
  aviso('frente', 7.02, 8.48, 2.12, 2.6, 0.11, 'TABACO', {fondo: 0x111417, tinta: 0x55e6b0});

  // ---------- Left awning ----------
  caja(0.1, 5.3, 3.12, 3.32, -0.22, 0.05, 'metal', 0xcfc6b4);
  cuad([0.1, 3.25, -0.02], [5.3, 3.25, -0.02], [5.3, 2.92, -1.42], [0.1, 2.92, -1.42], 'liso', 0x35353a);
  caja(0.1, 5.3, 2.88, 2.96, -1.45, -1.38, 'metal', 0xcfc6b4);
  caja(0.1, 5.3, 2.58, 2.9, -1.44, -1.41, 'liso', NEGRO);
  aviso('frente', 2.55, 4.0, 2.61, 2.86, -1.455, 'GOURMETES', {fondo: NEGRO, tinta: 0xf0f0ec});
  for (const x of [0.12, 5.24]) {
    cuad([x, 3.23, 0], [x, 2.92, -1.42], [x, 2.84, -1.42], [x, 3.12, 0], 'metal', 0x54565a);
  }

  // ---------- Right awning and terrace enclosure ----------
  caja(6.2, 10, 3.12, 3.3, -0.18, 0.05, 'metal', 0x3a3b3f);
  cuad([6.2, 3.24, -0.02], [10, 3.24, -0.02], [10, 2.66, -1.44], [6.2, 2.66, -1.44], 'liso', 0x3b3c41);
  caja(6.2, 10, 2.6, 2.7, -1.47, -1.39, 'metal', 0xb9b9b4);
  caja(6.2, 10, 2.4, 2.62, -1.45, -1.42, 'liso', NEGRO);
  for (const x of [6.22, 8.1, 9.93]) {
    caja(x, x + 0.05, 0, 2.65, -1.43, -1.38, 'metal', 0x3a3c3e);
    cuad([x, 3.22, 0], [x, 2.66, -1.42], [x, 2.58, -1.42], [x, 3.12, 0], 'metal', 0x4b4d50);
  }
  // low dark planter wall
  caja(6.5, 9.95, 0, 0.7, -1.4, -1.05, 'liso', 0x2c2523);
  for (let i = 0; i < 11; i++) {
    const x = 6.55 + i * 0.3;
    caja(x, x + 0.27, 0.68, 0.88 + (i * 5 % 4) * 0.07, -1.34, -1.1, 'liso', i % 3 ? 0x3e4e30 : 0x693a2c);
  }
  caja(9.9, 9.95, 0, 0.7, -1.05, 0, 'liso', 0x2c2523);

  // ---------- Back facade (inferred) ----------
  pano('fondo', 0, 10, 3.0, 3.15, 14.7, 'liso', 0x8f897b);
  rejilla(0.5, 9.5, 3.9, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.7, {vidrio: 0x7c8a8e, marco: MARCO, nx: 3});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.0, 2.8, 1.1, 2.4, 14.7, {vidrio: 0x6d7a7e, marco: MARCO, nx: 2});
  ventana('fondo', 4.4, 5.5, 0.02, 2.3, 14.7, {vidrio: 0x57656a, marco: 0x55585a});
  ventana('fondo', 7.2, 9.0, 1.1, 2.4, 14.7, {vidrio: 0x6d7a7e, marco: MARCO, nx: 2});
}

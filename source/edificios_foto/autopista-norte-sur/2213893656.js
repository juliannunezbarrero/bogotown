export const medidas = { ancho: 7.5, fondo: 16, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.5, D = 16;
  const BLOQUE = 0x8d8578, JUNTA = 0x6f695f, LOSA = 0x77716a, GRIS = 0xa39e93;
  const BLANCO = 0xd9dad6, OSCURO = 0x24211f, ACERO = 0x7b7e7d, VIDRIO = 0x65727a;
  const ZP = 0.7;   // recessed ground floor plane
  const ZI = 5.2;   // back of the open workshop bay

  // ---------- main volumes ----------
  caja(0, W, 0, 3.25, ZI, D, 'concreto', BLOQUE);
  caja(0, 0.65, 0, 3.25, ZP, ZI, 'concreto', BLOQUE);
  caja(4.9, 5.5, 0, 3.25, ZP, ZI, 'concreto', 0x8b8272);
  caja(5.5, W, 0, 3.25, ZP + 0.2, ZI, 'concreto', GRIS);
  caja(6.8, W, 0, 3.25, ZP, ZP + 0.2, 'liso', 0xc9c8c1);
  caja(0, W, 3.25, 3.9, ZP, D, 'concreto', 0x9b9484);
  caja(0, W, 3.9, 7.0, 0, D, 'concreto', BLOQUE);

  // undersides: overhang and workshop ceiling
  cuad([0, 3.9, 0], [W, 3.9, 0], [W, 3.9, ZP], [0, 3.9, ZP], 'concreto', 0x625d55);
  cuad([0.65, 3.25, ZP], [4.9, 3.25, ZP], [4.9, 3.25, ZI], [0.65, 3.25, ZI], 'concreto', 0x34302c);
  cuad([5.5, 3.25, ZP], [6.8, 3.25, ZP], [6.8, 3.25, ZP + 0.2], [5.5, 3.25, ZP + 0.2], 'concreto', 0x57524b);

  // ---------- open workshop bay ----------
  techo(0.65, 4.9, ZP, ZI, 0.02, 'concreto', 0x59554f);
  pano('fondo', 0.65, 4.9, 0.02, 3.25, ZI - 0.02, 'liso', OSCURO);
  pano('frente', 0.65, 4.9, 0.02, 3.25, ZI - 0.03, 'liso', OSCURO);
  pano('der', ZP + 0.35, ZI, 0.02, 3.25, 0.67, 'liso', 0x3a3632);
  pano('izq', ZP + 0.35, ZI, 0.02, 3.25, 4.88, 'liso', 0x4c4741);
  aviso('frente', 1.0, 2.9, 2.3, 2.95, ZI - 0.06, 'ALINEACION', {fondo: 0x4b453a, tinta: 0xa89a6a});
  aviso('izq', 1.7, 4.4, 1.95, 2.75, 4.85, 'MONTALLANTAS', {fondo: 0xa8a294, tinta: 0x8c2f22});

  // rolled-up shutter, its guides and lintel
  caja(0.65, 4.9, 2.98, 3.25, ZP + 0.05, ZP + 0.35, 'metal', 0x8f8a7c);
  cuad([0.65, 2.98, ZP + 0.05], [4.9, 2.98, ZP + 0.05], [4.9, 2.98, ZP + 0.35], [0.65, 2.98, ZP + 0.35], 'metal', 0x4d4a43);
  for (let i = 0; i < 4; i++)
    pano('frente', 0.65, 4.9, 3.02 + i * 0.06, 3.035 + i * 0.06, ZP + 0.04, 'liso', 0x5e5a50);
  caja(0.65, 0.73, 0, 2.98, ZP + 0.05, ZP + 0.2, 'metal', 0x6b6860);
  caja(4.82, 4.9, 0, 2.98, ZP + 0.05, ZP + 0.2, 'metal', 0x6b6860);
  caja(0, W, 3.25, 3.36, ZP - 0.06, ZP, 'concreto', 0xb0a995);
  aviso('frente', 2.9, 4.6, 3.42, 3.8, ZP - 0.02, 'TECNICENTRO', {fondo: 0x51302c, tinta: 0xb8a99c});

  // ---------- block joints ----------
  const bloques = (cara, a0, a1, y0, filas, p) => {
    for (let r = 0; r < filas; r++) {
      const y = y0 + r * 0.2;
      pano(cara, a0, a1, y, y + 0.015, p, 'liso', JUNTA);
      for (let x = a0 + (r % 2 ? 0.2 : 0.4); x < a1 - 0.03; x += 0.4)
        pano(cara, x, x + 0.014, y, y + 0.2, p, 'liso', JUNTA);
    }
  };
  bloques('frente', 0, W, 4.17, 5, -0.012);
  bloques('frente', 4.9, 5.5, 0, 16, ZP - 0.012);
  bloques('frente', 0, 0.65, 0, 16, ZP - 0.012);

  // ---------- upper facade ----------
  caja(0, W, 3.9, 4.15, -0.08, 0, 'concreto', LOSA);
  cuad([0, 3.9, -0.08], [W, 3.9, -0.08], [W, 3.9, 0], [0, 3.9, 0], 'concreto', 0x625d55);

  // four-bay strip window with low transom
  const V0 = 0.15, V1 = 7.35, paso = (V1 - V0) / 4;
  caja(V0 - 0.05, V1 + 0.05, 5.19, 5.27, -0.09, 0, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    const a = V0 + i * paso, b = a + paso;
    ventana('frente', a, b, 5.27, 5.62, 0, {vidrio: 0x77838a, marco: BLANCO, grosor: 0.045, saliente: 0.06});
    ventana('frente', a, b, 5.62, 6.76, 0, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.05, saliente: 0.06});
  }
  // weathered steel lintel
  caja(0, W, 6.76, 6.95, -0.07, 0, 'metal', 0x5b4a40);
  caja(0, W, 6.95, 7.0, -0.1, 0, 'concreto', 0x6c655c);

  // ---------- parapet and roof ----------
  caja(0, W, 7.0, 7.85, 0, 0.18, 'concreto', 0x877e70);
  bloques('frente', 0, W, 7.02, 4, -0.012);
  caja(0, W, 7.85, 7.9, -0.02, 0.2, 'concreto', 0x6d675e);
  caja(0, 0.15, 7.0, 7.7, 0.18, D, 'concreto', BLOQUE);
  caja(W - 0.15, W, 7.0, 7.7, 0.18, D, 'concreto', BLOQUE);
  caja(0.15, W - 0.15, 7.0, 7.3, D - 0.15, D, 'concreto', BLOQUE);
  inclinado(0.15, W - 0.15, 7.55, 0.18, 7.08, D - 0.15, 'metal', 0x8a8c89);
  for (let x = 0.55; x < W - 0.2; x += 0.4)
    inclinado(x, x + 0.05, 7.575, 0.18, 7.105, D - 0.15, 'metal', 0x6d706e);

  // steel columns rising above the roof
  for (const x of [0.2, 6.2]) {
    const h = x < 1 ? 10.6 : 10.3;
    caja(x, x + 0.08, 7.0, h, 3, 3.36, 'metal', ACERO);
    caja(x + 0.32, x + 0.4, 7.0, h, 3, 3.36, 'metal', ACERO);
    caja(x + 0.08, x + 0.32, 7.0, h, 3.14, 3.22, 'metal', 0x686c6c);
  }

  // ---------- main sign ----------
  caja(1.12, 6.13, 4.1, 5.17, -0.16, 0, 'metal', 0x6d2520);
  aviso('frente', 1.15, 6.1, 4.4, 5.14, -0.18, 'ALINEACION', {fondo: 0x8e2420, tinta: 0xf4e23a});
  aviso('frente', 1.15, 6.1, 4.13, 4.4, -0.18, 'ALINEACION - LUCES - MONTALLANTAS - LLANTAS NUEVAS - RECTIFICACION RINES', {fondo: 0xe4e2dc, tinta: 0x26262a});

  // ---------- vertical services banner, left ----------
  caja(0.02, 0.68, 0.15, 3.2, ZP - 0.1, ZP, 'liso', 0x3a1a20);
  const servicios = ['MECANICA', 'LUCES', 'GASES', 'ACEITES', 'FRENOS', 'DISCOS', 'LLANTAS', 'ALINEACION'];
  const fondos = [0x2b1a1c, 0x3a1a20, 0x4b1c25, 0x5e202b, 0x54202a, 0x481d28, 0x8c4a58, 0xa63a42];
  const hb = 2.99 / servicios.length;
  servicios.forEach((t, i) => {
    const y1 = 3.18 - i * hb;
    aviso('frente', 0.05, 0.65, y1 - hb, y1, ZP - 0.12, t, {fondo: fondos[i], tinta: i === 0 ? 0xf0dc4a : 0xf1ece4});
  });

  // round wheel emblem above the banner
  const cx = 0.42, cy = 3.58, n = 12;
  caja(cx - 0.12, cx + 0.12, cy - 0.12, cy + 0.12, ZP - 0.11, ZP, 'metal', 0x222222);
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    const q = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), ZP - 0.12];
    cuad(q(0.17, a), q(0.25, a), q(0.25, b), q(0.17, b), 'liso', 0x1c1c1c);
    cuad(q(0.1, a), q(0.17, a), q(0.17, b), q(0.1, b), 'liso', 0xdf9a28);
  }

  // ---------- right pillar: stacked yellow letters ----------
  caja(5.2, 5.48, 1.2, 3.2, ZP - 0.05, ZP, 'liso', 0x24271f);
  'ALINEACION'.split('').forEach((l, i) => {
    const y1 = 3.18 - i * 0.196;
    aviso('frente', 5.22, 5.46, y1 - 0.196, y1, ZP - 0.07, l, {fondo: 0x24271f, tinta: 0xe2e03c});
  });

  // ---------- side entrance and its sign ----------
  const zd = ZP + 0.2;
  caja(5.55, 6.75, 0, 2.05, zd - 0.05, zd, 'metal', 0x3a302b);
  pano('frente', 5.63, 6.13, 0.06, 1.97, zd - 0.07, 'metal', 0x292321);
  pano('frente', 6.17, 6.67, 0.06, 1.97, zd - 0.07, 'metal', 0x292321);
  for (let i = 1; i < 6; i++)
    pano('frente', 5.63, 6.67, 0.06 + i * 0.32, 0.085 + i * 0.32, zd - 0.085, 'metal', 0x4b403a);
  caja(6.08, 6.12, 0.95, 1.12, zd - 0.12, zd - 0.05, 'metal', 0xa9a59b);
  caja(5.55, 6.75, 2.1, 3.22, zd - 0.12, zd, 'liso', 0x20242b);
  aviso('frente', 5.58, 6.72, 2.82, 3.19, zd - 0.14, 'SENCILLA AUTOS', {fondo: 0x20242b, tinta: 0xe8e8e4});
  aviso('frente', 5.58, 6.72, 2.42, 2.82, zd - 0.14, '$50.000', {fondo: 0x20242b, tinta: 0xe7d542});
  aviso('frente', 5.58, 6.72, 2.13, 2.42, zd - 0.14, 'LLANTAS', {fondo: 0xb9c6cb, tinta: 0x24333d});
  // utility meter grille on the pale pier
  caja(6.98, 7.32, 1.0, 1.9, ZP - 0.05, ZP, 'metal', 0xaaa9a2);
  for (let i = 0; i < 6; i++)
    pano('frente', 7.01, 7.29, 1.08 + i * 0.13, 1.12 + i * 0.13, ZP - 0.065, 'liso', 0x6e6e69);

  // ---------- party walls: exposed slab bands and columns ----------
  for (const [cara, p] of [['izq', -0.0], ['der', W]]) {
    const q = cara === 'izq' ? p - 0.008 : p + 0.008;
    const s = Math.min(Math.max(q, 0), W);
    if (s === q) pano(cara, 0, D, 3.9, 4.15, q, 'concreto', LOSA);
  }

  // ---------- back facade ----------
  ventana('fondo', 0.8, 3.0, 5.2, 6.5, D, {vidrio: VIDRIO, marco: BLANCO, saliente: 0, nx: 3});
  ventana('fondo', 4.5, 6.7, 5.2, 6.5, D, {vidrio: VIDRIO, marco: BLANCO, saliente: 0, nx: 3});
}

export const medidas = { ancho: 12, fondo: 13.5, alto: 6.86 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa87f63, CREMA = 0xc2b48c, BEIGE = 0xa39c80, JUNTA = 0x7f7961;
  const NEGRO = 0x23252b, NERV = 0x30333b, OSC = 0x101114, TEJA = 0x85837d, BORDE = 0x5d564b;
  const XI = 0.25, XD = 11.75, ZF = 13.4, XC = 6, ALERO = 5.35, CUMB = 6.75, VANO = 3.7;
  const ry = x => ALERO + (CUMB - ALERO) * (1 - Math.abs(x - XC) / 6);

  // ---- Main volume, front piers and lintel (deep workshop entrance) ----
  caja(XI, XD, 0, 5.38, 0.9, ZF, 'ladrillo', LAD);
  caja(XI, 0.6, 0, 5.38, 0, 0.9, 'ladrillo', LAD);
  caja(11.4, XD, 0, 5.38, 0, 0.9, 'ladrillo', LAD);
  caja(0.6, 11.4, VANO, 5.38, 0, 0.9, 'concreto', BEIGE);

  // ---- Gables ----
  const zg = -0.03;
  cuad([XI, VANO, zg], [XC, VANO, zg], [XC, ry(XC), zg], [XI, ry(XI), zg], 'concreto', BEIGE);
  cuad([XC, VANO, zg], [XD, VANO, zg], [XD, ry(XD), zg], [XC, ry(XC), zg], 'concreto', BEIGE);
  cuad([XI, 5.3, ZF], [XC, 5.3, ZF], [XC, ry(XC), ZF], [XI, ry(XI), ZF], 'ladrillo', LAD);
  cuad([XC, 5.3, ZF], [XD, 5.3, ZF], [XD, ry(XD), ZF], [XC, ry(XC), ZF], 'ladrillo', LAD);
  // Front cladding joints
  for (let i = 1; i < 10; i++) {
    const x = XI + i * 1.15;
    caja(x - 0.02, x + 0.02, VANO, ry(x) - 0.04, -0.05, 0, 'liso', JUNTA);
  }
  caja(XI, XD, 5.08, 5.12, -0.05, 0, 'liso', JUNTA);
  caja(XI, XD, VANO - 0.06, VANO + 0.06, -0.07, 0.05, 'metal', 0x3a3a3a);

  // ---- Dark entrance recess ----
  pano('frente', 0.6, 11.4, 0, VANO, 0.88, 'liso', OSC);
  caja(0.6, 0.63, 0, VANO, 0.12, 0.89, 'liso', OSC);
  caja(11.37, 11.4, 0, VANO, 0.12, 0.89, 'liso', OSC);
  caja(0.6, 11.4, VANO - 0.05, VANO, 0.05, 0.89, 'liso', OSC);
  caja(0.6, 11.4, 0, 0.04, 0, 0.89, 'concreto', 0x55534e);
  ventana('frente', 2.5, 3.4, 0.05, 3.6, 0.86, {vidrio: 0x15181c, marco: 0x15161a, grosor: 0.05});
  ventana('frente', 5.4, 8.0, 0.05, 3.6, 0.86, {vidrio: 0x15181c, marco: 0x15161a, grosor: 0.05, nx: 2, ny: 2});

  // ---- Black sheet-metal doors ----
  const hoja = (a, b) => {
    caja(a, b, 0.05, VANO - 0.06, 0.05, 0.12, 'metal', NEGRO);
    const n = Math.round((b - a) / 0.2);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      caja(x - 0.025, x + 0.025, 0.05, VANO - 0.06, 0.02, 0.06, 'metal', NERV);
    }
    caja(a, b, 1.8, 1.88, 0.01, 0.06, 'metal', NERV);
  };
  hoja(0.6, 2.5);
  hoja(8.0, 9.7);
  hoja(9.73, 11.4);
  // Leaf swung out towards the street
  const zh = x => 0.08 - (x - 3.3) * 0.27;
  cuad([3.3, 0.04, zh(3.3)], [5.5, 0.04, zh(5.5)], [5.5, 3.64, zh(5.5)], [3.3, 3.64, zh(3.3)], 'metal', NEGRO);
  for (let i = 0; i <= 11; i++) {
    const x = 3.3 + i * 0.2;
    caja(x - 0.025, x + 0.025, 0.02, 3.64, zh(x) - 0.03, zh(x) + 0.03, 'metal', NERV);
  }

  // ---- Workshop sign ----
  caja(2.5, 9.1, 3.78, 5.04, -0.12, 0, 'liso', 0xe6e8ec);
  aviso('frente', 2.6, 7.9, 4.6, 4.99, -0.13, 'SERVICIO TÉCNICO AUTOMOTRIZ', {fondo: 0xe6e8ec, tinta: 0x2b3478});
  aviso('frente', 3.3, 8.3, 4.32, 4.59, -0.13, 'TEL: 313 481 7501  316 777 2865', {fondo: 0xe6e8ec, tinta: 0xc0343a});
  aviso('frente', 8.0, 8.95, 4.65, 4.95, -0.13, 'HYUNDAI', {fondo: 0x3a6fae, tinta: 0xffffff});
  // Octagonal brand badges
  const logos = [0x8b9096, 0x9a9da2, 0x777c84, 0xc8252c, 0xc9a13a, 0x2b4a8c, 0x1f4fa0, 0x27418a, 0xc42a30];
  logos.forEach((c, i) => {
    const x = 2.95 + i * 0.71, y = 4.17, a = 0.22, b = 0.11, z = -0.13;
    cuad([x - a, y - b * 0.5, z], [x + a, y - b * 0.5, z], [x + a, y + b * 0.5, z], [x - a, y + b * 0.5, z], 'liso', c);
    cuad([x - a, y + b * 0.5, z], [x + a, y + b * 0.5, z], [x + a * 0.5, y + b, z], [x - a * 0.5, y + b, z], 'liso', c);
    cuad([x - a * 0.5, y - b, z], [x + a * 0.5, y - b, z], [x + a, y - b * 0.5, z], [x - a, y - b * 0.5, z], 'liso', c);
    pano('frente', x - a * 0.55, x + a * 0.55, y - 0.02, y + 0.02, -0.14, 'liso', 0xf0f0f0);
  });
  const marcas = [[2.8, 3.25, 0x3f9b57], [3.6, 4.1, 0x3b7fc0], [4.5, 5.0, 0x4a9fd0], [5.4, 6.0, 0x2f66b0], [6.4, 6.95, 0x3b7fc0]];
  for (const [a, b, c] of marcas) pano('frente', a, b, 3.83, 4.0, -0.13, 'liso', c);
  aviso('frente', 7.4, 8.8, 3.82, 4.02, -0.13, 'RENAULT', {fondo: 0xe6e8ec, tinta: 0x30364a});

  // ---- Left side: brick bays with cream concrete frame ----
  const cols = [0, 3.3, 6.6, 9.9, 13.15];
  for (const z of cols) caja(0.18, 0.3, 0, 5.36, z, z + 0.25, 'concreto', CREMA);
  caja(0.19, 0.3, 2.35, 2.57, 0, ZF, 'concreto', CREMA);
  caja(0.19, 0.3, 5.24, 5.36, 0, ZF, 'concreto', CREMA);
  // Openwork ventilation bricks below the eave
  for (let b = 0; b < 4; b++) {
    const z0 = cols[b] + 0.35, z1 = cols[b + 1] - 0.1, n = 9, w = (z1 - z0) / n;
    for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) {
      const s = z0 + i * w + (j ? w * 0.4 : 0.02);
      pano('izq', s, s + w * 0.5, 4.86 + j * 0.17, 4.97 + j * 0.17, 0.24, 'liso', 0x3a2a22);
    }
  }
  // Graffiti near the front corner
  const g = (z0, y0, z1, y1, t, c) =>
    cuad([0.235, y0, z0], [0.235, y1, z1], [0.235, y1 + t, z1 + t * 0.5], [0.235, y0 + t, z0 + t * 0.5], 'liso', c);
  pano('izq', 0.6, 2.5, 0.55, 1.75, 0.242, 'liso', 0xaaa59f);
  g(0.6, 1.5, 1.5, 1.7, 0.14, 0x1b1b1e);
  g(1.0, 0.6, 1.15, 1.55, 0.16, 0x1b1b1e);
  g(1.5, 0.7, 1.7, 1.5, 0.16, 0x1b1b1e);
  g(1.6, 0.6, 2.3, 0.75, 0.14, 0x1b1b1e);
  g(2.1, 0.8, 2.3, 1.55, 0.14, 0x1b1b1e);

  // ---- Right party wall and back: plain frame ----
  for (const z of cols) caja(11.7, 11.8, 0, 5.36, z, z + 0.25, 'concreto', BEIGE);
  for (const x of [XI, 3.95, 7.75, 11.5]) caja(x, x + 0.25, 0, 5.36, ZF - 0.05, ZF + 0.05, 'concreto', CREMA);
  caja(XI, XD, 2.35, 2.57, ZF - 0.05, ZF + 0.04, 'concreto', CREMA);

  // ---- Gabled corrugated roof with ridge along the depth ----
  const Z0 = -0.35, Z1 = 13.5, e = 0.07;
  for (const xa of [0, 12]) {
    const y0 = ry(xa), y1 = ry(XC);
    cuad([xa, y0, Z0], [XC, y1, Z0], [XC, y1, Z1], [xa, y0, Z1], 'concreto', BORDE);
    cuad([xa, y0 + e, Z0], [XC, y1 + e, Z0], [XC, y1 + e, Z1], [xa, y0 + e, Z1], 'concreto', TEJA);
    // Front and back verges, eave edge
    cuad([xa, y0 - 0.1, Z0], [XC, y1 - 0.1, Z0], [XC, y1 + e, Z0], [xa, y0 + e, Z0], 'liso', BORDE);
    cuad([xa, y0 - 0.05, Z1], [XC, y1 - 0.05, Z1], [XC, y1 + e, Z1], [xa, y0 + e, Z1], 'liso', BORDE);
    cuad([xa, y0 - 0.05, Z0], [xa, y0 - 0.05, Z1], [xa, y0 + e, Z1], [xa, y0 + e, Z0], 'liso', BORDE);
    // Corrugations running down the slope
    for (let i = 0; i < 46; i++) {
      const z = Z0 + 0.03 + i * 0.3;
      cuad([xa, y0 + e + 0.01, z], [XC, y1 + e + 0.01, z], [XC, y1 + e + 0.01, z + 0.1], [xa, y0 + e + 0.01, z + 0.1], 'concreto', 0x6f6d68);
    }
    // Sheet overlaps
    for (const t of [0.33, 0.66]) {
      const x = xa + (XC - xa) * t, x2 = xa + (XC - xa) * (t + 0.015);
      cuad([x, ry(x) + e + 0.02, Z0], [x2, ry(x2) + e + 0.02, Z0], [x2, ry(x2) + e + 0.02, Z1], [x, ry(x) + e + 0.02, Z1], 'concreto', 0x5f5d58);
    }
  }
  caja(XC - 0.14, XC + 0.14, CUMB, 6.86, Z0, Z1, 'concreto', 0x77736b);
}

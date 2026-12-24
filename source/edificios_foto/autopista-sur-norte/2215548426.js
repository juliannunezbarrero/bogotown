export const medidas = { ancho: 13.6, fondo: 6.0, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.6, D = 6.0;
  const T0 = 6.3, T1 = 9.1, TD = 2.6;
  const ROJO = 0xa62a2c, CREMA = 0xd3b576, VERDE = 0x1f5a45, AZUL = 0x3f78bd;
  const BLANCO = 0xdedfdd, GRIS = 0x8d9092, OSCURO = 0x3b3a3a;
  const PIEDRA = 0xb3a68c, JUNTA = 0x8d8169, TEJA = 0x95593f;

  // paved base that ties the whole lot together
  caja(0, W, 0, 0.08, 0, D, 'concreto', 0x8b8882);

  // ---------- COLOUR-BANDED TOWER ----------
  caja(T0, T1, 0, 3.1, 0, TD, 'liso', ROJO);
  caja(T0, T1, 3.1, 6.0, 0, TD, 'liso', CREMA);
  caja(T0, T1, 6.0, 8.7, 0, TD, 'liso', VERDE);
  caja(T0, T1, 8.7, 10.72, 0, TD, 'liso', AZUL);
  // wedge under the sloping roof
  cuad([T0, 10.72, 0], [T1, 10.72, 0], [T1, 11.26, 0], [T0, 11.26, 0], 'liso', AZUL);
  for (const x of [T0, T1]) {
    cuad([x, 10.72, 0], [x, 10.72, TD], [x, 10.75, TD], [x, 11.26, 0], 'liso', AZUL);
  }
  cuad([T0, 10.72, TD], [T1, 10.72, TD], [T1, 10.75, TD], [T0, 10.75, TD], 'liso', AZUL);
  // panel seams
  const seams = [[4.55, 0xa88f5c], [6.0, 0x4d4430], [7.35, 0x123d2f], [8.7, 0x173f4a], [10.0, 0x2f5f9b]];
  for (const [y, c] of seams) {
    pano('frente', T0, T1, y - 0.015, y + 0.015, -0.012, 'liso', c);
    pano('der', 0, TD, y - 0.015, y + 0.015, T1 + 0.012, 'liso', c);
    pano('izq', 0, TD, y - 0.015, y + 0.015, T0 - 0.012, 'liso', c);
    pano('fondo', T0, T1, y - 0.015, y + 0.015, TD + 0.012, 'liso', c);
  }
  // corrugated roof falling towards the back
  const R0 = T0 - 0.12, R1 = T1 + 0.12;
  cuad([R0, 11.3, -0.2], [R1, 11.3, -0.2], [R1, 10.7, 2.85], [R0, 10.7, 2.85], 'metal', 0x6c6b68);
  const nr = 18, rw = (R1 - R0) / nr;
  for (let i = 0; i < nr; i++) {
    const a = R0 + i * rw, m = a + rw / 2, b = a + rw;
    cuad([a, 11.3, -0.2], [m, 11.37, -0.2], [m, 10.77, 2.85], [a, 10.7, 2.85], 'metal', 0x77756f);
    cuad([m, 11.37, -0.2], [b, 11.3, -0.2], [b, 10.7, 2.85], [m, 10.77, 2.85], 'metal', 0x5b5a57);
    cuad([a, 11.25, -0.2], [b, 11.25, -0.2], [b, 11.3, -0.2], [a, 11.3, -0.2], 'metal', OSCURO);
    cuad([a, 11.3, -0.2], [b, 11.3, -0.2], [m, 11.37, -0.2], [m, 11.37, -0.2], 'metal', OSCURO);
  }
  for (const x of [R0, R1]) {
    cuad([x, 11.22, -0.2], [x, 10.62, 2.85], [x, 10.72, 2.85], [x, 11.32, -0.2], 'metal', OSCURO);
  }
  // conduit and security camera on the right corner
  caja(T1 - 0.06, T1 + 0.02, 0, 4.9, -0.07, 0.01, 'metal', 0x6d6f70);
  caja(T1 - 0.1, T1 + 0.06, 4.85, 4.99, -0.28, 0.01, 'metal', 0xe4e4e2);

  // graffiti: flat strokes on the red band
  const trazo = (pts, g, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2, z = -0.015;
      cuad([T0 + ax - nx, ay - ny, z], [T0 + bx - nx, by - ny, z],
           [T0 + bx + nx, by + ny, z], [T0 + ax + nx, ay + ny, z], 'liso', c);
    }
  };
  const ROSA = 0xd99aa8, PETROLEO = 0x2c4650, OCRE = 0xb98a2c, NEGRO = 0x33191c;
  trazo([[0.25, 2.1], [0.4, 2.6], [0.6, 2.6], [0.65, 2.1]], 0.05, ROSA);
  trazo([[0.32, 2.3], [0.64, 2.3]], 0.05, ROSA);
  trazo([[0.75, 2.6], [0.75, 2.2], [1.0, 2.15], [1.02, 2.6]], 0.05, ROSA);
  trazo([[1.45, 2.6], [1.15, 2.5], [1.15, 2.2], [1.5, 2.15]], 0.05, ROSA);
  trazo([[0.25, 1.65], [0.3, 2.05], [0.55, 1.95], [0.35, 1.85], [0.62, 1.65]], 0.05, ROSA);
  trazo([[0.7, 1.65], [0.85, 2.05], [1.0, 1.7], [1.12, 2.05], [1.22, 1.65]], 0.05, ROSA);
  trazo([[1.3, 1.65], [1.3, 2.05], [1.55, 1.95], [1.35, 1.85], [1.6, 1.65]], 0.05, ROSA);
  trazo([[0.6, 1.25], [0.65, 0.85], [0.95, 0.85], [0.95, 1.3]], 0.11, PETROLEO);
  trazo([[1.4, 1.3], [1.1, 1.2], [1.1, 0.85], [1.4, 0.8], [1.4, 1.05], [1.22, 1.05]], 0.11, PETROLEO);
  trazo([[1.55, 0.75], [1.65, 1.3], [1.85, 1.15], [1.6, 1.02], [1.9, 0.75]], 0.11, PETROLEO);
  trazo([[0.4, 1.0], [0.6, 1.08]], 0.06, PETROLEO);
  trazo([[1.9, 1.05], [2.1, 1.12]], 0.06, PETROLEO);
  trazo([[1.35, 2.85], [1.55, 2.95], [1.65, 2.75], [1.85, 2.95], [1.95, 2.7], [2.2, 2.9], [2.55, 2.75]], 0.04, OCRE);
  trazo([[2.2, 1.7], [2.45, 1.4], [2.2, 1.1], [2.5, 0.8], [2.25, 0.4]], 0.03, OCRE);
  trazo([[2.5, 1.6], [2.3, 1.2], [2.55, 0.9]], 0.03, OCRE);
  trazo([[0.55, 2.8], [0.7, 2.88], [0.8, 2.77], [0.95, 2.88], [1.1, 2.78], [1.25, 2.86]], 0.03, NEGRO);
  trazo([[1.8, 1.95], [1.9, 2.2], [2.05, 1.98], [2.15, 2.2], [2.3, 2.0], [2.45, 2.2], [2.6, 2.0]], 0.04, NEGRO);

  // ---------- ELEVATED BILLBOARD BEAM ----------
  const B0 = 6.05, B1 = 8.6, BZ0 = 0.25, BZ1 = 0.95;
  caja(0, T0, B0, B1, BZ0, BZ1, 'liso', 0xc9cbcb);
  caja(0, T0, B1, B1 + 0.05, BZ0 - 0.04, BZ1 + 0.04, 'metal', 0xa5a7a7);
  caja(0, T0, B0 - 0.05, B0, BZ0 - 0.04, BZ1 + 0.04, 'metal', 0xa5a7a7);
  for (let i = 1; i < 6; i++) {
    const y = B0 + i * (B1 - B0) / 6;
    pano('frente', 0, T0, y - 0.01, y + 0.01, BZ0 - 0.01, 'liso', 0xa9acad);
    pano('fondo', 0, T0, y - 0.01, y + 0.01, BZ1 + 0.01, 'liso', 0xa9acad);
  }
  pano('frente', 1.35, 1.38, B0, B1, BZ0 - 0.012, 'liso', 0x999c9d);
  // banner
  const LONA = 0x25242a;
  caja(1.55, 5.75, B0 + 0.03, B1 - 0.02, BZ0 - 0.05, BZ0, 'liso', LONA);
  const bp = BZ0 - 0.062;
  aviso('frente', 1.7, 4.15, 7.8, 8.45, bp, 'GRAN BODEGAZO', {fondo: LONA, tinta: 0xe9e9e9});
  aviso('frente', 4.2, 5.65, 7.8, 8.45, bp, 'KIA Plaza', {fondo: LONA, tinta: 0xe9e9e9});
  aviso('frente', 1.7, 5.65, 7.25, 7.7, bp, 'Lleva tu KIA 0 km, matriculado con', {fondo: LONA, tinta: 0xe9e9e9});
  aviso('frente', 1.7, 5.65, 6.75, 7.2, bp, 'garantía de fabrica. Recibimos tu usado', {fondo: LONA, tinta: 0xe9e9e9});
  aviso('frente', 5.0, 5.65, 6.25, 6.6, bp, 'KIA', {fondo: LONA, tinta: 0xffffff});
  // steel supports
  caja(0.05, 0.23, 0, B0, 0.5, 0.68, 'metal', 0xa8abac);
  caja(3.6, 3.78, 0, B0, 0.5, 0.68, 'metal', 0xa8abac);
  // floodlight arms leaning over the street
  for (const x of [0.9, 4.3]) {
    cuad([x, B1, 0.4], [x + 0.05, B1, 0.4], [x + 0.45, 9.75, -0.3], [x + 0.4, 9.75, -0.3], 'metal', 0x55585a);
    cuad([x, B1, 0.4], [x, B1, 0.46], [x + 0.4, 9.75, -0.24], [x + 0.4, 9.75, -0.3], 'metal', 0x55585a);
    caja(x + 0.22, x + 0.62, 9.72, 9.82, -0.42, -0.2, 'metal', 0x4a4d50);
  }

  // ---------- LOW SALES PAVILION BEHIND THE YARD ----------
  const PZ = 3.7;
  caja(0, T0, 0, 3.1, PZ, D, 'liso', BLANCO);
  caja(0, T0, 0, 0.3, PZ - 0.02, PZ, 'concreto', 0x77777a);
  caja(0, T0, 3.1, 3.2, PZ - 0.6, D, 'metal', 0xe6e8e8);
  inclinado(0, T0, 3.21, PZ - 0.6, 3.5, D, 'metal', 0xc5c9ca);
  cuad([0, 3.2, D], [T0, 3.2, D], [T0, 3.5, D], [0, 3.5, D], 'metal', 0xc5c9ca);
  for (const x of [0, T0]) {
    cuad([x, 3.2, PZ - 0.6], [x, 3.2, D], [x, 3.5, D], [x, 3.21, PZ - 0.6], 'metal', 0xc5c9ca);
  }
  for (let i = 0; i <= 20; i++) {
    const x = 0.03 + i * (T0 - 0.1) / 20;
    cuad([x, 3.235, PZ - 0.6], [x + 0.04, 3.235, PZ - 0.6], [x + 0.04, 3.525, D], [x, 3.525, D], 'metal', 0xe3e5e5);
  }
  caja(2.45, 4.0, 0, 3.1, PZ - 0.08, PZ, 'liso', 0xa3202b);
  ventana('frente', 0.3, 2.25, 0.9, 2.3, PZ, {vidrio: 0x5b6a70, marco: 0xf0f0ee, nx: 3, ny: 1});
  ventana('frente', 2.75, 3.7, 0.1, 2.3, PZ - 0.08, {vidrio: 0x465359, marco: 0xe8e8e6, nx: 2, ny: 1});
  ventana('frente', 4.2, 6.1, 0.9, 2.3, PZ, {vidrio: 0x5b6a70, marco: 0xf0f0ee, nx: 3, ny: 1});
  ventana('fondo', 0.8, 2.0, 1.2, 2.2, D - 0.07, {vidrio: 0x5b6a70, marco: 0xf0f0ee, nx: 2, saliente: 0.05});
  ventana('fondo', 4.2, 5.4, 1.2, 2.2, D - 0.07, {vidrio: 0x5b6a70, marco: 0xf0f0ee, nx: 2, saliente: 0.05});

  // ---------- YARD FENCE ----------
  caja(0, T0, 0, 0.28, 0.02, 0.2, 'concreto', 0x8c8780);
  baranda('frente', 0, 5.5, 0.28, 0.1, {alto: 2.1, color: 0xd2d5d6, cada: 0.13});
  caja(0, 5.5, 1.3, 1.35, 0.08, 0.13, 'metal', 0xcfd2d3);
  for (const x of [0.02, 1.8, 3.6, 5.4]) {
    caja(x, x + 0.08, 0, 3.25, 0.06, 0.14, 'metal', 0xb9bcbd);
    for (let k = 0; k < 4; k++) {
      caja(x - 0.01, x + 0.09, 2.55 + k * 0.2, 2.6 + k * 0.2, 0.0, 0.06, 'liso', 0x232323);
    }
  }
  for (let k = 0; k < 4; k++) {
    caja(0.02, 5.48, 2.57 + k * 0.2, 2.58 + k * 0.2, 0.02, 0.03, 'metal', 0x777777);
  }
  // meter cabinet next to the tower
  caja(5.5, T0, 0, 2.3, 0.0, 0.5, 'concreto', 0x9b9a96);
  caja(5.62, 6.18, 1.35, 2.1, -0.04, 0.0, 'metal', 0x7f8384);
  pano('frente', 5.8, 6.0, 1.6, 1.85, -0.05, 'liso', 0x2d3133);

  // ---------- STONE WALL WITH VEHICLE GATE ----------
  const G0 = 9.75, G1 = 13.05, GH = 2.95, MH = 4.2, MZ = 0.4;
  caja(T1, G0, 0, GH, 0, MZ, 'concreto', PIEDRA);
  caja(G1, W, 0, GH, 0, MZ, 'concreto', PIEDRA);
  caja(T1, W, GH, MH, 0, MZ, 'concreto', PIEDRA);
  caja(T1 + 0.03, G0, 0, 0.45, -0.02, 0, 'concreto', 0x5c3a35);
  caja(G1, W, 0, 0.45, -0.02, 0, 'concreto', 0x5c3a35);
  // ashlar joints
  const hilada = 0.415;
  for (let r = 1; r <= 10; r++) {
    const y = r * hilada;
    if (y > 0.5 && y < GH) {
      pano('frente', T1, G0, y - 0.01, y + 0.01, -0.008, 'liso', JUNTA);
      pano('frente', G1, W, y - 0.01, y + 0.01, -0.008, 'liso', JUNTA);
    } else if (y > GH && y < MH) {
      pano('frente', T1, W, y - 0.01, y + 0.01, -0.008, 'liso', JUNTA);
    }
  }
  for (let r = 0; r < 3; r++) {
    const y0 = GH + r * hilada + 0.01, y1 = Math.min(MH, y0 + hilada - 0.02);
    for (let x = T1 + 0.5 + (r % 2) * 0.55; x < W - 0.1; x += 1.1) {
      pano('frente', x, x + 0.018, y0, y1, -0.008, 'liso', JUNTA);
    }
    pano('frente', T1 + 0.9 + r * 1.2, T1 + 1.75 + r * 1.2, y0 + 0.01, y1 - 0.01, -0.005, 'concreto', 0xc0b397);
  }
  // clay tile coping
  caja(T1, W, MH, MH + 0.07, -0.18, MZ + 0.15, 'concreto', 0x6e4636);
  const nt = 20, tw = (W - T1) / nt;
  for (let i = 0; i < nt; i++) {
    const a = T1 + i * tw, b = a + tw, m = (a + b) / 2;
    const c = i % 3 === 0 ? 0x7d4b38 : (i % 3 === 1 ? TEJA : 0xa56a4c);
    const zf = -0.22, zc = 0.12, zb = MZ + 0.18;
    for (const [z0, z1] of [[zf, zc], [zb, zc]]) {
      cuad([a, MH + 0.05, z0], [m, MH + 0.17, z0], [m, MH + 0.33, z1], [a, MH + 0.21, z1], 'ladrillo', c);
      cuad([m, MH + 0.17, z0], [b, MH + 0.05, z0], [b, MH + 0.21, z1], [m, MH + 0.33, z1], 'ladrillo', c);
      cuad([a, MH + 0.05, z0], [b, MH + 0.05, z0], [m, MH + 0.17, z0], [m, MH + 0.17, z0], 'liso', 0x4b2f26);
    }
  }
  // house number plate
  aviso('frente', 11.2, 11.55, 3.25, 3.42, -0.02, '58-41', {fondo: 0x1c4d3c, tinta: 0xffffff});

  // white steel gate, set back in the opening
  const GZ = 0.18, HB = 0xe2e3e2;
  caja(G0, G1, 0.08, 0.75, GZ, GZ + 0.05, 'metal', HB);
  for (let x = G0 + 0.12; x < G1 - 0.05; x += 0.14) {
    pano('frente', x, x + 0.015, 0.12, 0.72, GZ - 0.006, 'liso', 0xb2b5b5);
  }
  const hojas = 4, hw = (G1 - G0) / hojas;
  for (let i = 0; i <= hojas; i++) {
    const x = Math.min(G1 - 0.07, Math.max(G0, G0 + i * hw - 0.035));
    caja(x, x + 0.07, 0.05, 2.8, GZ - 0.02, GZ + 0.06, 'metal', HB);
  }
  for (const y of [0.75, 1.65, 2.5]) {
    caja(G0, G1, y, y + 0.05, GZ, GZ + 0.05, 'metal', HB);
  }
  for (let i = 1; i < 28; i++) {
    const x = G0 + i * (G1 - G0) / 28;
    caja(x - 0.011, x + 0.011, 0.75, 2.72, GZ + 0.012, GZ + 0.034, 'metal', HB);
  }
  caja(11.18, 11.62, 1.45, 1.9, GZ - 0.03, GZ + 0.04, 'metal', 0xd5d7d6);
  pano('frente', 11.42, 11.5, 1.62, 1.74, GZ - 0.04, 'liso', 0x222222);

  // ---------- DRIVEWAY WALLS BEHIND THE GATE ----------
  caja(T1, T1 + 0.2, 0, 2.7, MZ, D, 'liso', 0xd9dad8);
  caja(W - 0.2, W, 0, 2.7, MZ, D, 'liso', 0xd9dad8);
  caja(T1, W, 0, 2.7, D - 0.2, D, 'liso', 0xcfd3d5);
  caja(T1, T1 + 0.3, 2.7, 2.82, MZ, D, 'ladrillo', TEJA);
  caja(W - 0.3, W, 2.7, 2.82, MZ, D, 'ladrillo', TEJA);
  caja(T1 + 0.3, W - 0.3, 2.7, 2.82, D - 0.3, D, 'ladrillo', TEJA);
  // garage door at the far end
  caja(10.0, 12.8, 0.08, 2.35, D - 0.25, D - 0.2, 'metal', 0xb9c4cb);
  for (let i = 1; i < 6; i++) {
    pano('frente', 10.0, 12.8, 0.08 + i * 0.38, 0.1 + i * 0.38, D - 0.256, 'liso', 0x8f9aa1);
  }
}

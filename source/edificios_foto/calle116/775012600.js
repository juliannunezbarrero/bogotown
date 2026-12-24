export const medidas = { ancho: 10, fondo: 24.4, alto: 12.8 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb5593f, PIEDRA = 0xb59a78, GRIS = 0x5b5b5c, GRIS2 = 0x6d6c6a;
  const NEGRO = 0x232326, VID = 0x2b343a, TEJA = 0xb0623f, RSIGN = 0xc4323a, MADERA = 0x6e4c30, BRONCE = 0x4a3a2c;

  // ---------- main volumes ----------
  caja(0.9, 6.7, 0, 3.3, 0.5, 15, 'concreto', GRIS);
  caja(6.7, 10, 0, 3.3, 1.6, 15, 'concreto', GRIS);
  caja(0.9, 10, 3.3, 9.0, 0.5, 15, 'concreto', GRIS);
  caja(0.9, 10, 0, 7.4, 15, 24.1, 'concreto', GRIS2);
  techo(0.9, 10, 0.5, 15, 9.01, 'concreto', 0x77736c);
  techo(0.9, 10, 15, 24.1, 7.41, 'concreto', 0x77736c);
  // roof parapets
  caja(0.85, 1.1, 8.95, 9.4, 4.2, 15, 'concreto', GRIS2);
  caja(9.8, 10, 8.95, 9.4, 0.5, 15, 'concreto', GRIS2);
  caja(0.85, 10, 8.95, 9.4, 14.8, 15.05, 'concreto', GRIS2);
  caja(0.85, 1.1, 7.35, 7.8, 15.05, 24.15, 'concreto', GRIS);
  caja(9.8, 10, 7.35, 7.8, 15.05, 24.15, 'concreto', GRIS);
  caja(0.85, 10, 7.35, 7.8, 23.95, 24.15, 'concreto', GRIS);
  // rooftop equipment and skylights
  caja(6.6, 8.6, 9.0, 10.1, 10.5, 12.8, 'concreto', GRIS2);
  for (let i = 0; i < 3; i++) {
    caja(3.4, 5.4, 9.0, 9.3, 5.5 + i * 2.8, 7.2 + i * 2.8, 'metal', 0x8a8c8c);
    techo(3.5, 5.3, 5.6 + i * 2.8, 7.1 + i * 2.8, 9.32, 'vidrio', 0x7f929a);
  }
  caja(3, 4.4, 7.4, 8.3, 18, 19.2, 'metal', 0x9a9c9b);

  // ---------- street wall ----------
  caja(0.2, 3.6, 0, 10.2, 0, 1.9, 'liso', ROJO);
  caja(0.9, 3.6, 9.0, 10.2, 1.9, 4.2, 'liso', ROJO);
  caja(3.6, 6.7, 0, 3.3, 0, 0.5, 'liso', ROJO);
  caja(3.6, 8.0, 3.3, 9.25, 0, 0.5, 'liso', ROJO);
  caja(8.0, 10, 7.2, 9.25, 0, 0.5, 'liso', ROJO);
  caja(4.7, 5.7, 9.25, 9.6, 0, 0.5, 'liso', ROJO);
  // dark side of the corner tower
  pano('izq', 0.35, 1.9, 0, 10.2, 0.18, 'concreto', GRIS);
  pano('izq', 1.9, 4.2, 9.0, 10.2, 0.88, 'concreto', GRIS);

  // tower brick pilasters and copings
  caja(0.15, 0.6, 0, 10.2, -0.08, 0.35, 'ladrillo', PIEDRA);
  caja(3.2, 3.65, 3.2, 10.2, -0.08, 0.35, 'ladrillo', PIEDRA);
  caja(0.1, 3.7, 10.2, 10.42, -0.13, 1.95, 'ladrillo', PIEDRA);
  caja(0.82, 3.7, 10.2, 10.42, 1.95, 4.28, 'ladrillo', PIEDRA);
  caja(3.65, 4.75, 9.25, 9.45, -0.08, 0.58, 'ladrillo', PIEDRA);
  caja(4.6, 4.82, 9.25, 9.8, -0.08, 0.58, 'ladrillo', PIEDRA);
  caja(4.7, 5.72, 9.6, 9.8, -0.08, 0.58, 'ladrillo', PIEDRA);

  // ---------- curved gable, rising to x = 10 ----------
  const N = 14, A = 4.3, B = 1.85, Y0 = 10.7;
  const curva = (i) => {
    const t = i / N * Math.PI / 2;
    return [10 - A * Math.cos(t), Y0 + B * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    const [xa, ya] = curva(i), [xb, yb] = curva(i + 1);
    cuad([xa, 9.2, 0], [xb, 9.2, 0], [xb, yb, 0], [xa, ya, 0], 'liso', ROJO);
    cuad([xa, 9.0, 0.5], [xb, 9.0, 0.5], [xb, yb, 0.5], [xa, ya, 0.5], 'liso', GRIS2);
    const ta = i / N * Math.PI / 2, tb = (i + 1) / N * Math.PI / 2;
    const g = 0.22;
    const ia = [10 - (A - g) * Math.cos(ta), Y0 + (B - g) * Math.sin(ta)];
    const ib = [10 - (A - g) * Math.cos(tb), Y0 + (B - g) * Math.sin(tb)];
    cuad([ia[0], ia[1], -0.08], [ib[0], ib[1], -0.08], [xb, yb, -0.08], [xa, ya, -0.08], 'ladrillo', PIEDRA);
    cuad([xa, ya, -0.08], [xb, yb, -0.08], [xb, yb, 0.5], [xa, ya, 0.5], 'ladrillo', PIEDRA);
    cuad([ia[0], ia[1], -0.08], [ib[0], ib[1], -0.08], [ib[0], ib[1], 0], [ia[0], ia[1], 0], 'ladrillo', PIEDRA);
  }
  pano('der', 0, 0.5, 9.2, Y0 + B, 10, 'liso', ROJO);
  caja(5.65, 5.92, 9.6, 10.7, -0.08, 0.52, 'ladrillo', PIEDRA);

  // ---------- half arch with timber door ----------
  const M = 10, R = 2.0, YS = 5.15;
  pano('frente', 8.0, 10, 3.3, 7.2, 0.47, 'liso', MADERA);
  for (let i = 0; i < M; i++) {
    const a = i / M * Math.PI / 2, b = (i + 1) / M * Math.PI / 2;
    const P = (r, t, z) => [10 - r * Math.cos(t), YS + r * Math.sin(t), z];
    const pa = P(R, a, 0), pb = P(R, b, 0);
    cuad(pa, pb, [pb[0], 7.2, 0], [pa[0], 7.2, 0], 'liso', ROJO);
    cuad(pa, pb, P(R, b, 0.5), P(R, a, 0.5), 'ladrillo', PIEDRA);
    cuad(P(R, a, -0.08), P(R, b, -0.08), P(R + 0.36, b, -0.08), P(R + 0.36, a, -0.08), 'ladrillo', 0xc2aa88);
    cuad(P(R + 0.36, a, -0.08), P(R + 0.36, b, -0.08), P(R + 0.36, b, 0), P(R + 0.36, a, 0), 'ladrillo', PIEDRA);
    cuad(P(R, a, -0.08), P(R, b, -0.08), pb, pa, 'ladrillo', PIEDRA);
  }
  caja(7.64, 8.0, 3.3, YS, -0.08, 0.02, 'ladrillo', 0xc2aa88);
  // door frames, panels and small panes
  caja(8.0, 10, 5.1, 5.25, 0.36, 0.48, 'liso', 0x523722);
  for (let i = 0; i < 3; i++) {
    const x = 8.2 + i * 0.62;
    caja(x, x + 0.46, 3.5, 4.15, 0.4, 0.48, 'liso', 0x80593a);
    pano('frente', x, x + 0.46, 4.3, 5.0, 0.44, 'vidrio', VID);
    caja(x + 0.5, x + 0.58, 3.3, 5.15, 0.36, 0.48, 'liso', 0x523722);
  }
  for (let i = 1; i < 4; i++) {
    const x = 8.0 + i * 0.5;
    const h = YS + Math.sqrt(R * R - (10 - x) * (10 - x));
    caja(x - 0.03, x + 0.03, 5.2, h, 0.38, 0.48, 'liso', 0x523722);
  }

  // ---------- tower window with small balcony ----------
  caja(1.2, 2.6, 5.4, 8.0, -0.07, 0.02, 'ladrillo', 0xc2aa88);
  ventana('frente', 1.42, 2.38, 5.65, 7.75, -0.08, {vidrio: VID, marco: 0x4a3729, nx: 2, ny: 4, grosor: 0.08});
  caja(1.05, 2.75, 5.35, 5.5, -0.5, 0.02, 'liso', 0x4b3326);
  baranda('frente', 1.08, 2.72, 5.5, -0.47, {alto: 0.55, color: 0x33241d, cada: 0.12});
  baranda('izq', -0.47, 0, 5.5, 1.08, {alto: 0.55, color: 0x33241d, cada: 0.12});
  baranda('der', -0.47, 0, 5.5, 2.72, {alto: 0.55, color: 0x33241d, cada: 0.12});

  // ---------- dome and lantern ----------
  const cx = 1.95, cz = 2.6, S = 12;
  const anillo = (r0, y0, r1, y1, mat, col) => {
    for (let k = 0; k < S; k++) {
      const a = k / S * Math.PI * 2, b = (k + 1) / S * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], mat, col);
    }
  };
  techo(0.9, 3.6, 1.9, 4.2, 10.43, 'concreto', 0x807a70);
  anillo(1.05, 10.2, 1.05, 10.65, 'ladrillo', PIEDRA);
  anillo(1.05, 10.65, 0.98, 10.65, 'ladrillo', PIEDRA);
  const H = 5;
  for (let i = 0; i < H; i++) {
    const a = i / H * 1.2, b = (i + 1) / H * 1.2;
    anillo(0.98 * Math.cos(a), 10.65 + 0.9 * Math.sin(a), 0.98 * Math.cos(b), 10.65 + 0.9 * Math.sin(b), 'liso', TEJA);
  }
  caja(cx - 0.36, cx + 0.36, 11.35, 11.55, cz - 0.36, cz + 0.36, 'ladrillo', PIEDRA);
  for (let k = 0; k < 6; k++) {
    const a = k / 6 * Math.PI * 2, px = cx + 0.29 * Math.cos(a), pz = cz + 0.29 * Math.sin(a);
    caja(px - 0.06, px + 0.06, 11.5, 12.02, pz - 0.06, pz + 0.06, 'ladrillo', TEJA);
  }
  anillo(0.42, 12.0, 0.42, 12.1, 'ladrillo', PIEDRA);
  anillo(0, 12.0, 0.42, 12.0, 'liso', TEJA);
  anillo(0.42, 12.1, 0.27, 12.28, 'liso', TEJA);
  anillo(0.27, 12.28, 0, 12.38, 'liso', TEJA);

  // ---------- signs on the upper wall ----------
  aviso('frente', 7.5, 9.9, 9.95, 11.2, -0.04, 'PLAZA', {fondo: ROJO, tinta: 0xf2efe8});
  aviso('frente', 7.95, 9.9, 8.6, 9.8, -0.04, 'MÉXICO', {fondo: ROJO, tinta: 0xf2efe8});
  // chilli / bird logo
  cuad([7.0, 9.35, -0.06], [7.35, 8.85, -0.06], [7.85, 8.95, -0.06], [7.45, 9.2, -0.06], 'liso', 0xe7b52c);
  cuad([7.1, 9.65, -0.05], [7.25, 9.2, -0.05], [7.8, 9.15, -0.05], [7.5, 9.4, -0.05], 'liso', 0xf0ede4);
  cuad([7.3, 8.85, -0.05], [7.5, 8.6, -0.05], [7.9, 8.8, -0.05], [7.75, 8.98, -0.05], 'liso', 0xc9292c);
  cuad([7.55, 8.62, -0.05], [7.7, 8.5, -0.05], [7.9, 8.62, -0.05], [7.75, 8.75, -0.05], 'liso', 0x4d8a3c);
  caja(7.0, 10, 7.62, 8.4, -0.2, 0.02, 'liso', 0x2670a8);
  aviso('frente', 7.15, 9.95, 7.68, 8.34, -0.22, 'MARIACHI', {fondo: 0x2670a8, tinta: 0xf3d34a});

  // event poster
  caja(4.0, 7.45, 3.55, 5.85, -0.1, 0.02, 'metal', 0x1b1d2c);
  aviso('frente', 4.1, 7.35, 5.2, 5.75, -0.12, 'UN PEDACITO DE MÉXICO EN CASA', {fondo: 0x1c2140, tinta: 0xf4f4f4});
  pano('frente', 4.1, 7.35, 4.0, 5.2, -0.12, 'liso', 0x20264d);
  for (let i = 0; i < 3; i++) {
    const x = 4.95 + i * 0.62, c = [0xb98468, 0xc79a4e, 0x3b4d92][i];
    pano('frente', x, x + 0.5, 4.0, 4.6, -0.13, 'liso', c);
    pano('frente', x + 0.13, x + 0.37, 4.6, 4.88, -0.13, 'liso', 0xc89a7c);
    pano('frente', x - 0.02, x + 0.52, 4.88, 4.99, -0.13, 'liso', 0xd6b27a);
  }
  aviso('frente', 4.1, 7.35, 3.63, 4.0, -0.12, 'RESERVA 3103509274', {fondo: 0x1c2140, tinta: 0xf4f4f4});

  // wall lantern
  caja(5.65, 5.73, 7.05, 7.13, -0.62, 0.02, 'metal', NEGRO);
  caja(5.65, 5.73, 6.75, 7.13, -0.05, 0.02, 'metal', NEGRO);
  caja(5.42, 5.96, 6.95, 7.05, -0.84, -0.32, 'metal', NEGRO);
  caja(5.48, 5.9, 6.32, 6.95, -0.79, -0.37, 'vidrio', 0xe6e2d2);
  for (const x of [5.45, 5.89]) for (const z of [-0.82, -0.38])
    caja(x, x + 0.04, 6.25, 6.98, z, z + 0.04, 'metal', NEGRO);
  caja(5.44, 5.94, 6.22, 6.32, -0.82, -0.34, 'metal', NEGRO);

  // ---------- glazed shopfront ----------
  caja(0.2, 6.5, 0, 3.2, -1.0, 0, 'metal', NEGRO);
  techo(0.2, 6.5, -1.0, 0, 3.22, 'metal', 0x4c4a49);
  rejilla(0.3, 6.4, 0.5, 2.5, 6, 1, (a0, a1, y0, y1, i) => {
    const puerta = i === 3;
    ventana('frente', a0, a1, puerta ? 0.08 : y0, y1, -1.0, {vidrio: VID, marco: 0x34353a, nx: puerta ? 2 : 1, ny: 2, grosor: 0.06});
    if (!puerta) pano('frente', a0 + 0.05, a1 - 0.05, 0.08, 0.42, -1.02, 'metal', 0x3b3b3f);
  }, {margenX: 0.04, margenY: 0});
  ventana('izq', -0.9, -0.1, 0.5, 2.5, 0.2, {vidrio: VID, marco: 0x34353a, ny: 2});
  ventana('der', -0.9, -0.1, 0.5, 2.5, 6.5, {vidrio: VID, marco: 0x34353a, ny: 2});
  caja(0.12, 1.7, 2.6, 3.25, -1.12, -0.95, 'liso', 0x17171a);
  aviso('frente', 0.17, 1.65, 2.66, 3.19, -1.14, 'Al Peeng', {fondo: 0x17171a, tinta: 0xf0eeee});
  caja(1.7, 6.55, 2.6, 3.25, -1.12, -0.95, 'liso', RSIGN);
  aviso('frente', 1.9, 6.4, 2.66, 3.19, -1.14, 'TIENDA DE LICORES', {fondo: RSIGN, tinta: 0xf0dfda});

  // ---------- recessed entrance and courier shop ----------
  caja(9.75, 10, 0, 3.3, 0, 1.6, 'liso', ROJO);
  caja(6.7, 9.75, 0, 0.12, 0, 1.6, 'ladrillo', 0x9a5a43);
  caja(6.7, 9.75, 3.1, 3.3, 0, 1.6, 'liso', 0x55504a);
  ventana('frente', 6.85, 8.5, 0.15, 2.9, 1.6, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
  ventana('frente', 8.6, 9.65, 0.15, 2.9, 1.6, {vidrio: VID, marco: 0x4a3729, nx: 2, ny: 3});
  for (let i = 0; i < 8; i++) {
    const x = 6.78 + i * 0.17;
    caja(x, x + 0.04, 0.1, 3.12, 0.25, 0.29, 'metal', NEGRO);
  }
  caja(6.7, 8.05, 1.2, 1.26, 0.24, 0.3, 'metal', NEGRO);
  caja(6.55, 10, 2.45, 3.3, -0.7, 0.02, 'liso', RSIGN);
  aviso('frente', 6.75, 9.8, 2.5, 3.2, -0.72, 'envía', {fondo: 0xd42a33, tinta: 0xffffff});

  // balcony, planters and mariachi statues
  caja(6.5, 10, 3.3, 3.42, -0.8, 0.02, 'concreto', 0x8a7a68);
  baranda('frente', 6.55, 9.95, 3.42, -0.75, {alto: 0.75, color: 0x2d2622, cada: 0.14});
  baranda('izq', -0.75, 0, 3.42, 6.55, {alto: 0.75, color: 0x2d2622, cada: 0.14});
  for (let i = 0; i < 2; i++) {
    const x = 6.7 + i * 0.52;
    caja(x, x + 0.42, 3.42, 3.68, -0.6, -0.25, 'liso', 0x9a5a3c);
    caja(x - 0.03, x + 0.45, 3.68, 3.98, -0.64, -0.2, 'liso', 0x49693a);
  }
  for (const x of [8.25, 9.3]) {
    caja(x - 0.16, x - 0.02, 3.42, 4.2, -0.5, -0.32, 'liso', BRONCE);
    caja(x + 0.02, x + 0.16, 3.42, 4.2, -0.5, -0.32, 'liso', BRONCE);
    caja(x - 0.22, x + 0.22, 4.2, 4.85, -0.54, -0.28, 'liso', BRONCE);
    caja(x - 0.36, x + 0.4, 4.4, 4.56, -0.66, -0.5, 'liso', 0x6b4a2c);
    caja(x - 0.1, x + 0.1, 4.85, 5.12, -0.51, -0.31, 'liso', BRONCE);
    caja(x - 0.36, x + 0.36, 5.08, 5.15, -0.74, -0.06, 'liso', 0x55432f);
    caja(x - 0.1, x + 0.1, 5.15, 5.32, -0.5, -0.3, 'liso', 0x55432f);
  }

  // ---------- left side: glazed ground floor, grey walls ----------
  caja(0.78, 0.92, 2.6, 3.25, 2.0, 14.6, 'liso', RSIGN);
  aviso('izq', 3.0, 7.5, 2.66, 3.19, 0.76, 'TIENDA DE LICORES', {fondo: RSIGN, tinta: 0xf0dfda});
  rejilla(2.2, 14.5, 0.5, 2.5, 8, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.9, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
  }, {margenX: 0.1, margenY: 0});
  caja(0.83, 0.92, 6.0, 6.2, 1.9, 15, 'concreto', 0x777572);
  rejilla(5, 14.4, 6.7, 7.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.9, {vidrio: VID, marco: 0x3a3a3c, nx: 2});
  }, {margenX: 0.55, margenY: 0});
  rejilla(15.6, 23.6, 4.4, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.9, {vidrio: VID, marco: 0x3a3a3c, nx: 2});
  }, {margenX: 0.6, margenY: 0});

  // ---------- back (inferred) ----------
  rejilla(1.4, 9.6, 4.3, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.1, {vidrio: VID, marco: 0x3a3a3c, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 6.2, 9.2, 1.0, 2.5, 24.1, {vidrio: VID, marco: 0x3a3a3c, nx: 3});
  caja(2.0, 3.2, 0, 2.3, 24.05, 24.16, 'metal', 0x45474a);
}

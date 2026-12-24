export const medidas = { ancho: 20, fondo: 23, alto: 8.86 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xf2b632, AMS = 0xc98f22, AZ = 0x2583ad, AZS = 0x1b6485;
  const GRIS = 0xb9b7b0, LAD = 0x8f8071, OSC = 0x25282b, MARCO = 0xb4b8ba, VID = 0x3f4f55;
  const MARINO = 0x1f3192, BLANCO = 0xf3f4f5, ROJO = 0xc4262e;
  const H = 8.8, R = 8.3, B = 12.1, D = 3.05;

  // ---------- Main volumes ----------
  caja(0.1, 20, 0, R, 5, 23, 'concreto', GRIS);
  caja(0.1, B, D, R, 0, 5, 'liso', AM);
  caja(B, 20, D, R, 0, 5, 'liso', AZ);
  // ground floor around the garage and the recessed entrance
  caja(0.1, 0.8, 0, D, 0, 5, 'liso', AM);
  caja(3.2, 9.3, 0, D, 0.3, 5, 'liso', AMS);
  caja(9.3, 11.85, 0, D, 1.3, 5, 'liso', OSC);
  caja(11.85, 20, 0, D, 0.3, 5, 'liso', AZS);
  // ground floor pillars
  caja(3.2, 3.5, 0, D, 0, 0.3, 'liso', AM);
  caja(15.3, 15.7, 0, D, 0, 0.3, 'liso', AZ);
  // full height end pilasters
  caja(0, 0.65, D, H, -0.06, 0.3, 'liso', AM);
  caja(0, 0.8, 0, D, -0.06, 0.3, 'liso', AM);
  caja(19.1, 20, 0, H, -0.06, 0.3, 'liso', AZ);

  // ---------- Parapets and roof ----------
  caja(0.1, B, R, H, 0, 0.25, 'liso', AM);
  caja(B, 20, R, H, 0, 0.25, 'liso', AZ);
  caja(0, B, H, H + 0.06, -0.07, 0.3, 'metal', 0x8d8263);
  caja(B, 20, H, H + 0.06, -0.07, 0.3, 'metal', 0x2d6f8d);
  caja(0.05, 0.3, R, 8.6, 0.3, 23, 'concreto', GRIS);
  caja(19.75, 20, R, 8.6, 0.3, 23, 'concreto', GRIS);
  caja(0.3, 19.75, R, 8.6, 22.75, 23, 'concreto', GRIS);
  techo(0.3, 19.75, 0.25, 22.75, R + 0.02, 'metal', 0x9da1a1);
  for (let i = 1; i < 13; i++) caja(i * 1.5, i * 1.5 + 0.06, R, R + 0.08, 0.4, 22.6, 'metal', 0x8b9090);
  for (let i = 0; i < 3; i++) {
    caja(3.4 + i * 6, 5 + i * 6, R, R + 0.2, 9, 14, 'metal', 0xc9cccb);
    techo(3.5 + i * 6, 4.9 + i * 6, 9.1, 13.9, R + 0.22, 'vidrio', 0x9fb4ba);
  }

  // ---------- Projecting wedge canopy ----------
  const cuna = (x0, x1, c, s) => {
    const z = -1.4, y0 = 7.0, y1 = 7.14;
    cuad([x0, y1, z], [x1, y1, z], [x1, H - 0.03, 0], [x0, H - 0.03, 0], 'liso', c);
    cuad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], 'liso', c);
    cuad([x0, y0, 0], [x1, y0, 0], [x1, y0, z], [x0, y0, z], 'liso', s);
  };
  cuna(0.65, B, AM, AMS);
  cuna(B, 19.1, AZ, AZS);
  cuad([0.65, 7, 0], [0.65, 7, -1.4], [0.65, 7.14, -1.4], [0.65, H - 0.03, 0], 'liso', AM);
  cuad([19.1, 7, 0], [19.1, 7, -1.4], [19.1, 7.14, -1.4], [19.1, H - 0.03, 0], 'liso', AZ);
  // round soffit lights
  for (const x of [4, 7.6, 11.3, 15.2]) caja(x - 0.13, x + 0.13, 6.93, 7.01, -0.85, -0.6, 'liso', 0xe9e6da);
  // floodlights
  for (const x of [3.6, 9.5, 16.1]) {
    caja(x - 0.04, x + 0.04, 6.72, 6.8, -0.2, 0, 'metal', 0x444444);
    caja(x - 0.17, x + 0.17, 6.62, 6.86, -0.32, -0.18, 'metal', 0x3a3a3a);
    pano('frente', x - 0.13, x + 0.13, 6.66, 6.82, -0.33, 'liso', 0xe4e6e2);
  }

  // ---------- Ventilation louvres ----------
  const persiana = (a, b) => {
    const m = (a + b) / 2;
    pano('frente', a, b, 5.9, 6.45, -0.01, 'liso', 0x4d4a42);
    for (let i = 0; i < 8; i++) caja(a, b, 5.92 + i * 0.067, 5.955 + i * 0.067, -0.05, 0, 'metal', 0x9b958a);
    for (const x of [a, m - 0.025, b - 0.05]) caja(x, x + 0.05, 5.88, 6.47, -0.06, 0, 'metal', 0xa8a08e);
  };
  persiana(0.75, 3.4);
  persiana(8.1, 10.8);

  // ---------- Puppis logo ----------
  const disco = (cx, cy, r, z, c) => {
    const n = 32, p = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', c);
  };
  const cx = 5.9, cy = 5.2;
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16, b = (i + 1) * Math.PI / 16;
    const xa = cx + Math.cos(a), ya = cy + Math.sin(a), xb = cx + Math.cos(b), yb = cy + Math.sin(b);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, -0.14], [xa, ya, -0.14], 'liso', 0xd9dce2);
  }
  disco(cx, cy, 1.0, -0.14, BLANCO);
  disco(cx, cy, 0.89, -0.155, MARINO);
  const perro = (...q) => cuad(...q.map(([u, v]) => [cx + u, cy + v, -0.17]), 'liso', BLANCO);
  perro([-0.13, 0.76], [0.0, 0.62], [0.1, 0.3], [-0.08, 0.32]);
  perro([-0.08, 0.32], [0.1, 0.3], [0.32, 0.14], [0.02, -0.1]);
  perro([0.32, 0.14], [0.87, 0.2], [0.87, -0.2], [0.3, -0.28]);
  perro([0.32, 0.14], [0.3, -0.28], [0.08, -0.34], [0.02, -0.1]);
  perro([0.02, -0.1], [0.3, -0.28], [0.06, -0.48], [-0.12, -0.36]);
  perro([-0.12, -0.36], [0.06, -0.48], [-0.02, -0.7], [-0.24, -0.68]);
  aviso('frente', 4.55, 7.1, 3.4, 4.16, -0.03, 'puppis', {fondo: AM, tinta: MARINO});
  aviso('frente', 4.5, 7.15, 3.14, 3.38, -0.03, 'LAS MASCOTAS PRIMERO', {fondo: AM, tinta: MARINO});
  // small cream plate
  pano('frente', 3.6, 4.6, 4.85, 5.45, -0.02, 'liso', 0xf0d58c);

  // ---------- Petplus logo ----------
  const pp = (z, c, ...q) => cuad(...q.map(([x, y]) => [x, y, z]), 'liso', c);
  const CEL = 0x4fb0d2, NAR = 0xee5a3a;
  pp(-0.05, CEL, [15.3, 5.85], [16.1, 6.12], [16.2, 5.1], [15.6, 5.1]);
  pp(-0.05, CEL, [16.0, 6.12], [16.95, 6.15], [16.65, 5.25], [16.1, 5.1]);
  pp(-0.08, NAR, [15.42, 5.42], [15.75, 5.68], [16.25, 5.42], [16.05, 5.16]);
  pp(-0.08, 0xd8432f, [15.95, 5.98], [16.25, 5.88], [16.3, 5.4], [16.1, 5.45]);
  pp(-0.09, NAR, [16.25, 5.88], [16.82, 6.05], [16.5, 5.4], [16.05, 5.16]);
  aviso('frente', 14.0, 17.1, 4.36, 5.1, -0.03, 'Petplus', {fondo: AZ, tinta: 0xffffff});
  aviso('frente', 15.05, 16.05, 3.96, 4.22, -0.03, 'CLÍNICA', {fondo: AZ, tinta: 0xffffff});
  pano('frente', 14.1, 14.95, 4.07, 4.1, -0.03, 'liso', BLANCO);
  pano('frente', 16.15, 17.0, 4.07, 4.1, -0.03, 'liso', BLANCO);

  // ---------- Garage ----------
  cuad([0.8, D - 0.01, 0], [3.2, D - 0.01, 0], [3.2, D - 0.01, 5], [0.8, D - 0.01, 5], 'liso', 0x55524c);
  pano('frente', 0.8, 3.2, 0, D, 4.97, 'liso', 0x2b2a29);
  pano('frente', 1.35, 2.65, 0.5, 2.1, 4.95, 'liso', 0x55514b);
  pano('der', 0.3, 5, 0, D, 0.82, 'ladrillo', 0x6d5546);
  techo(0.8, 3.2, 0, 5, 0.02, 'concreto', 0x77756f);
  for (let i = 0; i < 14; i++) caja(3.14, 3.2, 0.1 + i * 0.2, 0.22 + i * 0.2, 0.4, 4.6, 'metal', 0x55524f);
  caja(0.8, 3.2, 2.85, D, 0, 0.15, 'liso', AM);
  caja(0.5, 3.3, 2.93, 3.52, -0.12, 0, 'metal', 0x2b4294);
  aviso('frente', 1.15, 3.27, 3.13, 3.5, -0.135, 'Parqueadero', {fondo: 0x2b4294, tinta: 0xffffff});
  aviso('frente', 1.15, 3.27, 2.96, 3.13, -0.135, 'EXCLUSIVO PARA CLIENTES', {fondo: 0x2b4294, tinta: 0xffffff});
  aviso('frente', 0.65, 1.08, 3.0, 3.45, -0.135, 'P', {fondo: BLANCO, tinta: 0x222222});

  // ---------- Shopfront, yellow side ----------
  const F = 0.3, V = 0.265;
  const vitrina = (a, b) => ventana('frente', a, b, 0.08, D, F, {vidrio: VID, marco: MARCO, grosor: 0.05});
  const vinilo = (a, b, y0, y1, c) => caja(a, b, y0, y1, V, F, 'liso', c);
  // lilac poster
  caja(3.5, 4.95, 0.08, D, 0.18, F, 'liso', 0xc3cfec);
  aviso('frente', 3.95, 4.5, 2.55, 2.88, 0.17, 'puppis', {fondo: 0x3448b0, tinta: 0xffffff});
  for (let i = 0; i < 3; i++) pano('frente', 3.8, 4.65, 2.22 - i * 0.14, 2.31 - i * 0.14, 0.17, 'liso', 0x5a70c8);
  disco(4.25, 1.5, 0.27, 0.17, 0xeef2fb);
  disco(4.25, 1.5, 0.2, 0.16, 0x7f93d2);
  cuad([3.72, 0.4, 0.17], [4.75, 0.4, 0.17], [4.5, 0.95, 0.17], [3.95, 0.95, 0.17], 'liso', 0x33333a);
  pano('frente', 4.02, 4.38, 0.42, 0.68, 0.16, 'liso', 0x8d7f80);
  // Bonnat window
  vitrina(4.95, 6.4); vitrina(6.4, 7.85); vitrina(7.85, 8.5);
  const VE = 0x2f8a45, VEO = 0x1e4a30;
  vinilo(5.02, 6.34, 0.14, 2.35, VE);
  vinilo(6.46, 7.79, 0.14, 2.35, VE);
  vinilo(7.91, 8.44, 0.14, 2.35, VE);
  pano('frente', 6.46, 7.79, 1.75, 2.35, 0.255, 'liso', VEO);
  pano('frente', 7.91, 8.44, 1.75, 2.35, 0.255, 'liso', VEO);
  aviso('frente', 6.55, 7.77, 1.88, 2.28, 0.245, 'BONNAT', {fondo: VEO, tinta: 0xf4f3e4});
  disco(5.4, 1.85, 0.21, 0.255, 0xeef0dc);
  aviso('frente', 5.25, 5.55, 1.72, 1.98, 0.245, 'a', {fondo: 0xeef0dc, tinta: VE});
  aviso('frente', 5.65, 6.33, 1.42, 1.58, 0.255, 'Una nueva tendencia', {fondo: VE, tinta: 0xffffff});
  aviso('frente', 6.47, 7.75, 1.42, 1.58, 0.255, 'alimentación Natural y Holística', {fondo: VE, tinta: 0xffffff});
  // dogs and product bags
  pp(0.255, 0x7a4a35, [5.15, 0.2], [5.8, 0.2], [5.7, 1.05], [5.25, 1.15]);
  pp(0.245, 0xe9dfd2, [5.35, 0.2], [5.62, 0.2], [5.56, 0.95], [5.42, 0.95]);
  pp(0.255, 0xd9d2c4, [7.93, 0.2], [8.42, 0.2], [8.36, 1.15], [8.0, 1.0]);
  for (const x of [6.0, 6.5, 6.95]) {
    pano('frente', x, x + 0.32, 0.18, 0.95, 0.25, 'liso', 0xdfe3c0);
    pano('frente', x + 0.05, x + 0.27, 0.4, 0.65, 0.24, 'liso', 0x3f8f7a);
  }
  // side panel of the entrance
  ventana('frente', 8.5, 9.3, 0.08, 1.05, F, {vidrio: VID, marco: BLANCO, grosor: 0.05});
  ventana('frente', 8.5, 9.3, 1.05, 1.65, F, {vidrio: 0x6d7a7c, marco: BLANCO, grosor: 0.05, nx: 2});
  ventana('frente', 8.5, 9.3, 1.65, D, F, {vidrio: VID, marco: MARCO, grosor: 0.05});
  aviso('frente', 8.65, 9.15, 2.1, 2.45, V, 'PUPPIS', {fondo: 0x30383c, tinta: 0xffffff});
  caja(8.55, 9.2, 0, 0.12, -0.05, 0.3, 'liso', 0x2b4294);
  caja(8.58, 9.17, 0.12, 1.0, 0.1, 0.2, 'liso', 0xf3c832);
  aviso('frente', 8.62, 9.13, 0.6, 0.92, 0.09, '¡A recargar energías!', {fondo: 0xf3c832, tinta: MARINO});
  pano('frente', 8.7, 9.05, 0.25, 0.5, 0.09, 'liso', 0x3a56a8);

  // ---------- Recessed entrance ----------
  cuad([9.3, D - 0.01, 0], [11.85, D - 0.01, 0], [11.85, D - 0.01, 1.3], [9.3, D - 0.01, 1.3], 'liso', 0xd6d6d0);
  techo(9.3, 11.85, 0.1, 1.3, 0.03, 'liso', 0x39424d);
  ventana('frente', 9.3, 11.85, 2.45, D, 1.3, {vidrio: 0x59686d, marco: MARCO, grosor: 0.06, nx: 2});
  ventana('frente', 9.3, 10.57, 0.04, 2.45, 1.3, {vidrio: 0x2c3a42, marco: MARCO, grosor: 0.06});
  ventana('frente', 10.57, 11.85, 0.04, 2.45, 1.3, {vidrio: 0x2c3a42, marco: MARCO, grosor: 0.06});
  pano('der', 0.36, 1.25, 0.08, 2.9, 9.32, 'vidrio', 0x52656c);
  pano('izq', 0.36, 1.25, 0.08, 2.9, 11.83, 'vidrio', 0x52656c);
  caja(9.3, 9.38, 0, D, 0.16, 0.34, 'metal', MARCO);
  caja(11.77, 11.85, 0, D, 0.16, 0.34, 'metal', MARCO);
  caja(9.3, 11.85, 2.95, D, 0.16, 0.3, 'metal', MARCO);
  caja(9.42, 9.62, 0, 2.0, 0.7, 0.8, 'liso', 0x3a56a8);
  pano('frente', 9.45, 9.59, 0.9, 1.7, 0.69, 'liso', 0xf3c832);

  // ---------- Shopfront, blue side ----------
  vitrina(11.85, 13.55); vitrina(13.55, 15.3);
  const HL = 0x24509c;
  vinilo(11.92, 13.49, 1.98, 2.55, HL);
  vinilo(13.61, 15.24, 1.98, 2.55, HL);
  aviso('frente', 12.15, 12.6, 2.05, 2.5, 0.25, "Hill's", {fondo: BLANCO, tinta: 0x1c4392});
  aviso('frente', 13.65, 15.2, 2.12, 2.45, 0.25, 'GRACIAS A LA CIENCIA', {fondo: HL, tinta: 0xffffff});
  vinilo(11.92, 13.49, 0.12, 0.34, 0x2a3550);
  vinilo(13.61, 15.24, 0.12, 0.34, 0x2a3550);
  aviso('frente', 12.0, 13.45, 0.14, 0.31, 0.25, 'RECOMENDADO POR', {fondo: 0x2a3550, tinta: 0xffffff});
  aviso('frente', 13.65, 15.2, 0.14, 0.31, 0.25, 'VETERINARIOS EN EEUU', {fondo: 0x2a3550, tinta: 0xffffff});
  vinilo(13.8, 15.05, 0.42, 0.95, 0x2b55a5);
  aviso('frente', 13.9, 14.95, 0.55, 0.85, 0.25, 'pierden mejor', {fondo: 0x2b55a5, tinta: 0xffffff});
  pp(0.255, 0xe6dfd2, [12.65, 0.36], [13.35, 0.36], [13.2, 1.45], [12.85, 1.5]);
  pp(0.245, 0x4a4038, [12.96, 1.15], [13.1, 1.15], [13.08, 1.25], [12.98, 1.25]);
  for (const x of [12.08, 13.68, 14.3]) {
    vinilo(x, x + 0.35, x > 13 ? 1.02 : 0.4, x > 13 ? 1.35 : 1.0, 0xd5dade);
  }
  pp(0.255, 0xe5e8ea, [14.45, 1.45], [15.0, 1.6], [14.9, 2.0], [14.35, 1.85]);

  // Royal Canin window
  vitrina(15.7, 17.15); vitrina(17.15, 18.55);
  ventana('frente', 18.55, 19.1, 0.08, D, F, {vidrio: 0x6a5a35, marco: MARCO, grosor: 0.05});
  vinilo(15.77, 15.9, 0.14, 2.85, ROJO);
  vinilo(18.35, 18.49, 0.14, 2.85, ROJO);
  vinilo(15.9, 17.09, 2.7, 2.85, ROJO);
  vinilo(17.21, 18.35, 2.7, 2.85, ROJO);
  vinilo(15.9, 17.09, 0.14, 0.26, ROJO);
  vinilo(17.21, 18.35, 0.14, 0.26, ROJO);
  aviso('frente', 16.3, 17.08, 2.38, 2.68, V, 'ROYAL', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 17.22, 18.0, 2.38, 2.68, V, 'CANIN', {fondo: BLANCO, tinta: ROJO});
  vinilo(15.95, 17.09, 0.3, 1.0, 0xe3e1df);
  vinilo(17.21, 18.3, 0.3, 1.15, 0xeeeeec);
  for (let i = 0; i < 3; i++) {
    const x = 16.0 + i * 0.36;
    pp(0.255, 0xb9b3ad, [x, 0.32], [x + 0.3, 0.32], [x + 0.24, 0.85], [x + 0.06, 0.85]);
    pano('frente', x + 0.02, x + 0.24, 1.15, 1.5, 0.255, 'liso', i % 2 ? 0xe9d9d9 : BLANCO);
    pano('frente', 17.3 + i * 0.33, 17.52 + i * 0.33, 1.25, 1.6, 0.255, 'liso', i % 2 ? 0xd8b5b5 : BLANCO);
  }
  vinilo(16.0, 17.05, 1.08, 1.13, BLANCO);
  vinilo(17.25, 18.3, 1.18, 1.23, BLANCO);
  pano('frente', 17.75, 18.1, 0.5, 0.95, 0.255, 'liso', 0x6fa3c4);

  // continuous sill and head
  caja(3.5, 9.3, 0, 0.08, 0.15, 0.3, 'concreto', 0x8f8d88);
  caja(11.85, 19.1, 0, 0.08, 0.15, 0.3, 'concreto', 0x8f8d88);

  // ---------- Left side: brick infill with concrete frame ----------
  caja(0.05, 0.1, 0, R, 0.3, 23, 'ladrillo', LAD);
  for (let i = 0; i <= 5; i++) {
    const z = 0.3 + i * 4.47;
    caja(0, 0.1, 0, 8.6, z, z + 0.35, 'concreto', 0xaaa69d);
  }
  for (const y of [2.9, 5.6, 8.25]) caja(0.01, 0.1, y, y + 0.32, 0.3, 23, 'concreto', 0xaaa69d);

  // ---------- Back: plain service facade ----------
  rejilla(1, 19, 4.6, 6.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23, {vidrio: 0x52636a, marco: 0x8c9092, nx: 3, saliente: 0});
  }, {margenX: 0.7, margenY: 0.1});
  pano('fondo', 8.5, 11.5, 0, 2.8, 22.995, 'metal', 0x73777a);
}

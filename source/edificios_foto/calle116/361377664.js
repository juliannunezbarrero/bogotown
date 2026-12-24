export const medidas = { ancho: 27.1, fondo: 24.7, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa82432, ROJO_OSC = 0x7d1a25, MURO_ROJO = 0xa03020;
  const BLANCO = 0xd3d3cf, GRIS = 0xaaa9a2, ALU = 0xa3abae, VID = 0x4a5452;
  const CREMA = 0xcfc8b4, TELA = 0xbccac4, ZOC = 0x7b858c;
  const G0 = 4.0, G1 = 17.2, GZ = 0.7, RZ = 2.0, FZ = -1.45;
  const CX0 = 2.7, CX1 = 18.2, CZ1 = 14.1, S = 5.7, T = 6.95;

  // ---- main volumes ----
  caja(0.12, G1, 0, S, RZ + 0.2, 24.4, 'liso', BLANCO);
  caja(G0, G1, 0, S, GZ, RZ + 0.3, 'liso', 0x59605e);
  caja(0.1, G0, 0, 6.9, RZ, RZ + 0.25, 'liso', MURO_ROJO);
  caja(G1 - 0.1, 26.9, 0, 3.9, 14.4, 24.4, 'concreto', GRIS);

  // ---- gently sloping main roof and its side walls ----
  const zr0 = RZ + 0.2, zr1 = 24.4, yr0 = 6.8, yr1 = 5.9;
  const yr = z => yr0 + (yr1 - yr0) * (z - zr0) / (zr1 - zr0);
  cuad([0.12, yr0, zr0], [G1, yr0, zr0], [G1, yr1, zr1], [0.12, yr1, zr1], 'metal', 0x9a9d9c);
  cuad([0.12, S, zr0], [0.12, S, zr1], [0.12, yr1, zr1], [0.12, yr0, zr0], 'liso', BLANCO);
  cuad([G1, S, CZ1 - 0.1], [G1, S, zr1], [G1, yr1, zr1], [G1, yr(CZ1 - 0.1), CZ1 - 0.1], 'liso', BLANCO);
  cuad([0.12, S, zr1], [G1, S, zr1], [G1, yr1, zr1], [0.12, yr1, zr1], 'liso', BLANCO);
  for (let i = 1; i < 14; i++) {
    const x = 0.12 + i * (G1 - 0.12) / 14;
    const z0 = x > CX0 ? CZ1 : zr0;
    cuad([x - 0.03, yr(z0) + 0.02, z0], [x + 0.03, yr(z0) + 0.02, z0],
         [x + 0.03, yr1 + 0.02, zr1], [x - 0.03, yr1 + 0.02, zr1], 'metal', 0x7f8382);
  }

  // ---- big red projecting canopy ----
  caja(CX0, CX1, S, T, FZ, CZ1, 'liso', ROJO);
  techo(CX0 + 0.12, CX1 - 0.12, FZ + 0.12, CZ1 - 0.12, T + 0.02, 'concreto', 0x8b8b87);
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  soffit(CX0, CX1, FZ, GZ, S - 0.01, CREMA);
  soffit(CX0, G0, GZ, RZ, S - 0.01, CREMA);
  soffit(G1, CX1, GZ, CZ1, S - 0.01, CREMA);
  // worn paint and missing soffit panels
  soffit(10.9, 13.6, -0.9, 0.2, S - 0.02, 0xc9b98c);
  soffit(14.2, 16.6, -0.7, 0.3, S - 0.02, 0xc8bb95);
  soffit(4.2, 5.6, -0.8, 0.4, S - 0.02, 0xb5a98a);
  soffit(6.0, 7.7, 0.05, 0.5, S - 0.03, 0x2b2927);
  soffit(7.0, 7.5, -0.95, -0.65, S - 0.03, 0x2b2927);
  cuad([9.7, S - 0.03, -1.3], [10.8, S - 0.03, -1.2], [11.0, S - 0.03, -0.4], [10.4, S - 0.03, -0.5], 'liso', 0x2a1c1c);

  // ghost lettering left on the fascia
  aviso('frente', 4.0, 10.6, 5.86, 6.84, FZ - 0.015, 'Simbacar', {fondo: ROJO, tinta: 0x8f2430});
  aviso('frente', 14.1, 16.9, 5.78, 6.16, FZ - 0.015, 'Great Wall', {fondo: ROJO, tinta: 0xbb4650});
  pano('frente', 13.7, 17.3, 6.28, 6.8, FZ - 0.015, 'liso', 0xb23a46);

  // fascia panel joints and edge trims
  const nf = 12;
  for (let i = 1; i < nf; i++) {
    const x = CX0 + i * (CX1 - CX0) / nf;
    pano('frente', x - 0.015, x + 0.015, S, T, FZ - 0.03, 'liso', ROJO_OSC);
  }
  pano('frente', CX0, CX1, S, S + 0.04, FZ - 0.03, 'liso', ROJO_OSC);
  pano('frente', CX0, CX1, T - 0.04, T, FZ - 0.03, 'liso', ROJO_OSC);
  for (let z = FZ + 1.3; z < CZ1 - 0.3; z += 1.3) {
    pano('der', z - 0.015, z + 0.015, S, T, CX1 + 0.01, 'liso', ROJO_OSC);
    if (z < RZ) pano('izq', z - 0.015, z + 0.015, S, T, CX0 - 0.01, 'liso', ROJO_OSC);
  }

  // ---- showroom glazing: three horizontal bands ----
  const lower = [G0, 6.0, 8.7, 11.0, G1];
  for (let i = 0; i < 4; i++) {
    ventana('frente', lower[i], lower[i + 1], 0.3, 3.05, GZ, {vidrio: VID, marco: ALU, grosor: 0.05});
  }
  ventana('frente', G0, G1, 3.05, 4.45, GZ, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('frente', G0, G1, 4.45, 5.68, GZ, {vidrio: VID, marco: ALU, grosor: 0.05});
  caja(G0, G1, 3.0, 3.1, GZ - 0.1, GZ, 'metal', ALU);
  caja(G0, G1, 4.41, 4.49, GZ - 0.1, GZ, 'metal', ALU);

  // white sheeting hung across the lower glass
  for (let i = 0; i < 4; i++) {
    const a = lower[i] + 0.06, b = lower[i + 1] - 0.06, n = i === 3 ? 6 : 3;
    for (let k = 0; k < n; k++) {
      const u0 = a + (b - a) * k / n, u1 = a + (b - a) * (k + 1) / n;
      const h0 = 1.85 + 0.06 * Math.cos((i * 3 + k) * 2.1);
      const h1 = 1.85 + 0.06 * Math.cos((i * 3 + k + 1) * 2.1);
      cuad([u0, 0.42, GZ - 0.045], [u1, 0.42, GZ - 0.045], [u1, h1, GZ - 0.045], [u0, h0, GZ - 0.045],
           'liso', k % 2 ? TELA : 0xb3c2bc);
    }
  }

  // thin butt joints between panes
  for (let x = G0 + 1.32; x < G1 - 0.5; x += 1.32) {
    pano('frente', x - 0.012, x + 0.012, 3.1, 5.65, GZ - 0.05, 'liso', 0x2f3635);
  }
  for (const x of [7.35, 12.5, 14.0, 15.6]) {
    pano('frente', x - 0.012, x + 0.012, 0.35, 3.0, GZ - 0.055, 'liso', 0x77827e);
  }

  // steel columns
  for (const x of [4.9, 10.95, 17.05]) {
    caja(x - 0.13, x + 0.13, 0.25, S, GZ - 0.09, GZ + 0.05, 'metal', 0x8d989c);
  }
  // door frame and pull handles
  for (const x of [6.0, 8.7]) caja(x - 0.05, x + 0.05, 0.25, 3.05, GZ - 0.1, GZ, 'metal', 0xb9bfc0);
  for (const x of [7.2, 7.5]) caja(x - 0.02, x + 0.02, 0.95, 1.55, GZ - 0.12, GZ, 'metal', 0x6d706c);
  for (const y of [1.08, 1.4]) caja(7.05, 7.65, y - 0.015, y + 0.015, GZ - 0.11, GZ, 'metal', 0x6d706c);

  // glass returns
  ventana('izq', GZ, RZ, 0.3, 3.05, G0, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('izq', GZ, RZ, 3.05, 4.45, G0, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('izq', GZ, RZ, 4.45, 5.68, G0, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('der', GZ + 0.05, 2.4, 0.3, 3.05, G1, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('der', GZ + 0.05, 2.4, 3.05, 4.45, G1, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('der', GZ + 0.05, 2.4, 4.45, 5.68, G1, {vidrio: VID, marco: ALU, grosor: 0.05});

  // plinth and side step
  caja(G0 - 0.05, G1 + 0.05, 0, 0.3, GZ - 0.15, GZ + 0.1, 'concreto', ZOC);
  caja(2.9, G0, 0, 0.25, 0.9, RZ, 'concreto', 0x777b7b);

  // ---- realtor signs ----
  for (const x of [8.75, 14.0]) {
    caja(x, x + 1.45, 1.22, 2.22, GZ - 0.13, GZ, 'liso', 0x151918);
    const p = GZ - 0.145;
    pano('frente', x + 0.58, x + 0.68, 1.97, 2.17, p, 'liso', 0xd8c832);
    pano('frente', x + 0.58, x + 0.86, 2.11, 2.17, p, 'liso', 0xd8c832);
    pano('frente', x + 0.76, x + 0.86, 1.94, 2.17, p, 'liso', 0xd8c832);
    aviso('frente', x + 0.08, x + 1.37, 1.68, 1.92, p, 'JORGE PAZ', {fondo: 0x151918, tinta: 0xf0f0ea});
    pano('frente', x + 0.1, x + 1.35, 1.6, 1.62, p, 'liso', 0xd5d8d2);
    aviso('frente', x + 0.04, x + 1.41, 1.26, 1.57, p, '314 581 1562', {fondo: 0x17382c, tinta: 0xffffff});
  }

  // ---- red panelled wall on the left ----
  for (let i = 1; i < 11; i++) {
    const y = i * 0.627;
    pano('frente', 0.1, G0, y - 0.012, y + 0.012, RZ - 0.012, 'liso', 0xc08a7c);
  }
  pano('frente', 0.9, 2.5, 6.0, 6.8, RZ - 0.008, 'liso', 0x7d2a20);
  caja(0.1, 0.24, 0, 6.98, RZ - 0.08, RZ + 0.25, 'liso', 0x8f2a1d);
  ventana('frente', 0.55, 1.65, 2.13, 2.45, RZ, {vidrio: 0x30383a, marco: 0xc9c9c4, grosor: 0.05});
  ventana('frente', 1.95, 3.05, 2.13, 2.45, RZ, {vidrio: 0x30383a, marco: 0xc9c9c4, grosor: 0.05});

  // ---- right side wall: panel joints and high windows ----
  for (let z = 4; z < 14; z += 2.4) {
    pano('der', z - 0.015, z + 0.015, 0, S, G1 + 0.01, 'liso', 0xa9aaa6);
  }
  for (let z = 4.4; z < 13; z += 2.4) {
    ventana('der', z, z + 1.6, 4.0, 4.9, G1, {vidrio: 0x46504f, marco: ALU, nx: 2});
  }

  // ---- low rear wing ----
  for (let i = 1; i < 8; i++) {
    pano('frente', G1, 26.9, i * 0.48 - 0.01, i * 0.48 + 0.01, 14.385, 'liso', 0x8b8b85);
  }
  pano('frente', 19.4, 23.6, 2.95, 3.65, 14.38, 'liso', 0x979994);
  caja(G1, 26.95, 3.9, 4.0, 14.32, 14.55, 'concreto', 0x94938c);
  caja(26.7, 26.95, 3.9, 4.0, 14.55, 24.4, 'concreto', 0x94938c);
  caja(G1, 26.95, 3.9, 4.0, 24.2, 24.42, 'concreto', 0x94938c);
  techo(G1, 26.7, 14.55, 24.2, 3.92, 'concreto', 0x85857f);

  // ---- rear facade ----
  for (let i = 0; i < 5; i++) {
    const x = 1.5 + i * 3.1;
    ventana('fondo', x, x + 1.8, 3.6, 4.6, 24.4, {vidrio: 0x46504f, marco: ALU, nx: 2});
  }
  caja(20.5, 21.6, 0, 2.2, 24.36, 24.46, 'metal', 0x6f7577);
}

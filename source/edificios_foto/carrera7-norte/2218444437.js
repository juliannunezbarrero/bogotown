export const medidas = { ancho: 9.5, fondo: 14.4, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x232329, NEGRO2 = 0x2b2b31, OSC = 0x18181c;
  const PLATA = 0xb4b9ba, CROMO = 0xd3d6d8, VID = 0x4b5659, GRIS = 0xa9abac;

  // ---------- Main volumes ----------
  // rear body (behind the open service bays)
  caja(0.4, 9.5, 0, 5.6, 3.2, 14.3, 'liso', NEGRO2);
  // upper body over the bays
  caja(0.4, 9.5, 4.15, 5.6, 0, 3.2, 'liso', NEGRO);
  // large dark fascia
  caja(0.3, 9.5, 5.6, 7.46, -0.1, 14.3, 'liso', NEGRO);
  // left side fascia, projecting forward as a blade
  caja(0.1, 0.3, 4.75, 7.46, -0.95, 14.3, 'liso', 0x26262c);
  cuad([0.1,4.75,-0.95],[0.3,4.75,-0.95],[0.3,4.75,14.3],[0.1,4.75,14.3], 'liso', OSC);
  caja(0.3, 0.4, 4.75, 5.6, 0.1, 14.3, 'liso', NEGRO);
  cuad([0.3,4.75,0.1],[0.4,4.75,0.1],[0.4,4.75,14.3],[0.3,4.75,14.3], 'liso', OSC);
  cuad([0.3,5.6,-0.1],[9.5,5.6,-0.1],[9.5,5.6,0],[0.3,5.6,0], 'liso', OSC);

  // ---------- Roof ----------
  caja(0, 9.5, 7.45, 7.66, -1.2, 14.4, 'metal', GRIS);
  cuad([0,7.45,-1.2],[0.1,7.45,-1.2],[0.1,7.45,14.4],[0,7.45,14.4], 'liso', 0x8f9191);
  // sloped light soffit of the front eave, with a dark strip behind
  cuad([0.1,7.45,-1.2],[9.5,7.45,-1.2],[9.5,7.24,-0.7],[0.1,7.24,-0.7], 'liso', 0xa5a4a0);
  cuad([0.3,7.24,-0.7],[9.5,7.24,-0.7],[9.5,6.98,-0.1],[0.3,6.98,-0.1], 'liso', 0x3a4145);
  cuad([9.5,6.98,-0.1],[9.5,7.46,-0.1],[9.5,7.46,-1.2],[9.5,7.44,-1.2], 'liso', 0x3a4145);
  techo(0.12, 9.38, -1.08, 14.28, 7.67, 'metal', 0x8d9294);
  for (let i = 1; i < 16; i++) {
    const x = i * 9.5 / 16;
    caja(x - 0.02, x + 0.02, 7.66, 7.71, -1.05, 14.25, 'metal', 0x9da2a4);
  }
  for (let k = 0; k < 3; k++) {
    const z = 3 + k * 3.8;
    caja(2.45, 3.5, 7.66, 7.74, z, z + 2, 'metal', PLATA);
    techo(2.52, 3.43, z + 0.07, z + 1.93, 7.75, 'vidrio', 0x7d8c92);
    caja(6.05, 7.1, 7.66, 7.74, z, z + 2, 'metal', PLATA);
    techo(6.12, 7.03, z + 0.07, z + 1.93, 7.75, 'vidrio', 0x7d8c92);
  }

  // ---------- Ground floor: supports ----------
  caja(0.4, 9.5, 0, 0.05, 0, 3.2, 'concreto', 0x64686a);
  caja(0.4, 0.55, 0, 4.15, 0, 3.2, 'liso', NEGRO2);
  caja(0.55, 1.02, 0, 4.15, 0.06, 0.3, 'liso', NEGRO2);
  caja(5.3, 5.9, 0, 4.15, 0, 0.7, 'liso', NEGRO2);
  caja(9.28, 9.5, 0, 4.15, 0, 3.2, 'liso', NEGRO2);
  caja(5.3, 5.36, 0, 4.15, -0.03, 0, 'liso', OSC);
  caja(5.84, 5.9, 0, 4.15, -0.03, 0, 'liso', OSC);
  // silver corner and narrow glazed sidelight
  caja(0.36, 0.5, 0, 5.6, -0.06, 0.12, 'metal', PLATA);
  ventana('frente', 0.5, 0.94, 0.05, 4.12, 0.06, {vidrio: 0x7c8a8a, marco: PLATA, grosor: 0.06, ny: 2});
  // ceiling of the bays
  cuad([0.55,4.14,0],[9.28,4.14,0],[9.28,4.14,3.2],[0.55,4.14,3.2], 'liso', 0x303033);

  // back wall of the recessed bays
  pano('frente', 0.55, 9.28, 0.05, 4.13, 3.18, 'liso', 0x55524e);
  pano('frente', 0.55, 9.28, 0.05, 1.3, 3.17, 'liso', 0x2a2a2d);
  ventana('frente', 1.0, 2.5, 0.05, 3.2, 3.16, {vidrio: 0x78807f, marco: 0x3a3b3e, nx: 2});
  ventana('frente', 6.35, 7.05, 0.05, 2.4, 3.16, {vidrio: 0xaab6b8, marco: 0x2a2a2d});
  caja(7.8, 8.8, 2.4, 2.95, 3.08, 3.18, 'liso', 0x141416);
  caja(3.3, 4.9, 0.05, 1.0, 2.7, 3.18, 'metal', 0x38393d);
  // white bay markings on the floor
  for (const x of [1.35, 3.1, 4.85, 6.2, 8.8]) {
    techo(x, x + 0.13, 0.1, 3.0, 0.06, 'liso', 0xc9cbc9);
  }
  techo(1.35, 4.98, 1.7, 1.82, 0.065, 'liso', 0xc9cbc9);

  // partly rolled-up shutters
  const persiana = (a, b) => {
    caja(a, b, 3.42, 4.15, 0.16, 0.24, 'metal', 0x25252a);
    for (let i = 0; i < 7; i++) {
      const y = 3.44 + i * 0.1;
      caja(a, b, y, y + 0.055, 0.12, 0.16, 'metal', 0x37373d);
    }
    caja(a, b, 3.37, 3.44, 0.1, 0.25, 'metal', 0x46474b);
    caja(a, a + 0.07, 0, 4.15, 0.08, 0.26, 'metal', 0x303035);
    caja(b - 0.07, b, 0, 4.15, 0.08, 0.26, 'metal', 0x303035);
  };
  persiana(1.0, 5.3);
  persiana(5.9, 9.28);

  // ---------- Upper glazing ----------
  ventana('frente', 0.48, 5.3, 4.2, 5.56, 0, {vidrio: VID, marco: PLATA, grosor: 0.08, nx: 2, ny: 2});
  ventana('frente', 5.75, 9.32, 4.78, 5.56, 0, {vidrio: VID, marco: PLATA, grosor: 0.07, nx: 2});
  // projecting "Servicio Inmediato" sign
  caja(6.55, 9.5, 4.15, 4.98, -0.16, 0, 'liso', 0x202025);
  cuad([6.55,4.15,-0.16],[9.5,4.15,-0.16],[9.5,4.15,0],[6.55,4.15,0], 'liso', OSC);
  aviso('frente', 6.75, 9.4, 4.32, 4.84, -0.175, 'Servicio Inmediato', {fondo: 0x202025, tinta: 0xe9ebec});

  // ---------- Mazda emblem ----------
  const F = -0.1, zl = -0.19;
  const cx = 1.5, cy = 6.27, N = 28;
  const pt = (t, rx, ry, z) => [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
  for (let i = 0; i < N; i++) {
    const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
    cuad(pt(t0,0.56,0.46,zl), pt(t1,0.56,0.46,zl), pt(t1,0.47,0.37,zl), pt(t0,0.47,0.37,zl), 'metal', CROMO);
    cuad(pt(t0,0.56,0.46,zl), pt(t1,0.56,0.46,zl), pt(t1,0.56,0.46,F), pt(t0,0.56,0.46,F), 'metal', 0x94989b);
    cuad(pt(t0,0.47,0.37,zl), pt(t1,0.47,0.37,zl), pt(t1,0.47,0.37,F), pt(t0,0.47,0.37,F), 'metal', 0x85898c);
  }
  for (const s of [-1, 1]) {
    // wings: outer tip, bend, centre of the V
    const A = [cx + s*0.50, cy + 0.17], B = [cx + s*0.27, cy + 0.19], C = [cx, cy - 0.10];
    const A2 = [cx + s*0.49, cy + 0.09], B2 = [cx + s*0.23, cy + 0.06], C2 = [cx, cy - 0.23];
    const q = (a, b, c, d) => cuad([a[0],a[1],zl],[b[0],b[1],zl],[c[0],c[1],zl],[d[0],d[1],zl], 'metal', CROMO);
    q(A, B, B2, A2);
    q(B, C, C2, B2);
    const lado = (a, b) => cuad([a[0],a[1],zl],[b[0],b[1],zl],[b[0],b[1],F],[a[0],a[1],F], 'metal', 0x8b8f92);
    lado(A, B); lado(B, C); lado(A2, B2); lado(B2, C2);
  }

  // ---------- "mazda" lettering in chrome relief ----------
  const yb = 6.02, h = 0.54, g = 0.12;
  const L = (a, b, y0, y1) => caja(a, b, yb + y0, yb + y1, -0.18, F, 'metal', CROMO);
  const letraA = (x, w) => {
    L(x, x + w - g, h - g, h);
    L(x + w - g, x + w, 0, h);
    L(x, x + w - g, 0, 0.1);
    L(x, x + w - g, 0.22, 0.32);
    L(x, x + g, 0.1, 0.22);
  };
  // m
  L(2.32, 2.98, h - g, h);
  L(2.32, 2.44, 0, h - g);
  L(2.59, 2.71, 0, h - g);
  L(2.86, 2.98, 0, h - g);
  letraA(3.06, 0.46);
  // z
  L(3.6, 4.06, h - g, h);
  L(3.6, 4.06, 0, g);
  cuad([3.6,yb+g,-0.18],[3.77,yb+g,-0.18],[4.06,yb+h-g,-0.18],[3.89,yb+h-g,-0.18], 'metal', CROMO);
  cuad([3.6,yb+g,-0.18],[3.89,yb+h-g,-0.18],[3.89,yb+h-g,F],[3.6,yb+g,F], 'metal', 0x8b8f92);
  cuad([3.77,yb+g,-0.18],[4.06,yb+h-g,-0.18],[4.06,yb+h-g,F],[3.77,yb+g,F], 'metal', 0x8b8f92);
  // d
  L(4.14, 4.26, 0, h);
  L(4.26, 4.56, h - g, h);
  L(4.26, 4.56, 0, g);
  L(4.5, 4.62, 0.07, h - 0.07);
  letraA(4.7, 0.46);

  // ---------- Left side ----------
  caja(0.32, 0.42, 0, 4.76, 3.12, 3.3, 'metal', PLATA);
  ventana('izq', 0.15, 3.1, 0.1, 3.55, 0.4, {vidrio: 0x586265, marco: PLATA, nx: 2});
  ventana('izq', 0.15, 3.1, 3.65, 4.7, 0.4, {vidrio: 0x7a8688, marco: PLATA, nx: 2});
  ventana('izq', 3.35, 6.7, 0.1, 3.55, 0.4, {vidrio: 0x505a5d, marco: 0x6d7274, nx: 3});
  ventana('izq', 3.35, 6.7, 3.65, 4.7, 0.4, {vidrio: 0x7a8688, marco: PLATA, nx: 3});
  for (let k = 0; k < 3; k++) {
    const z = 7.1 + k * 2.4;
    caja(0.32, 0.42, 0, 4.76, z - 0.2, z - 0.06, 'metal', 0x85898a);
    ventana('izq', z + 0.1, z + 2.0, 3.3, 4.5, 0.4, {vidrio: 0x5a6568, marco: 0x85898a, nx: 2});
  }
  // panel joints of the side fascia
  for (let k = 1; k < 6; k++) {
    pano('izq', k * 2.4 - 0.015, k * 2.4 + 0.015, 4.8, 7.42, 0.092, 'liso', 0x15151a);
  }

  // ---------- Rear facade ----------
  rejilla(0.8, 9.1, 3.6, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.3, {vidrio: VID, marco: 0x85898a, nx: 2});
  }, {margenX: 0.3, margenY: 0.1});
  caja(1.4, 2.5, 0, 2.3, 14.3, 14.35, 'metal', 0x4b4d51);
  // the right side is a blank party wall
}

export const medidas = { ancho: 14.3, fondo: 31.4, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.3, D = 31.4, PX = 6.75;
  const NAR = 0xe2602a, GRIS = 0x8b9099, GRISOSC = 0x6d727a, PIEDRA = 0x8c8a82;
  const MURO = 0xa9a69c, ROJO = 0xc4202f, VERDE = 0x2f9440, CLARO = 0xc3c6c8;

  // ---------- Main body ----------
  caja(0, W, 0, 4.55, 0.6, D, 'concreto', MURO);
  // front wall, built around the recessed entrance
  const E0 = 1.8, E1 = 5.75, EH = 3.05;
  caja(0, E0, 0, 4.5, 0, 0.6, 'liso', NAR);
  caja(E1, W, 0, 4.5, 0, 0.6, 'liso', NAR);
  caja(E0, E1, EH, 4.5, 0, 0.6, 'liso', NAR);
  // front and back gables
  cuad([0,4.4,0],[PX,4.4,0],[PX,5.5,0],[0,4.55,0], 'liso', NAR);
  cuad([PX,4.4,0],[W,4.4,0],[W,4.55,0],[PX,5.5,0], 'liso', NAR);
  cuad([0,4.5,D],[PX,4.5,D],[PX,5.5,D],[0,4.55,D], 'concreto', MURO);
  cuad([PX,4.5,D],[W,4.5,D],[W,4.55,D],[PX,5.5,D], 'concreto', MURO);
  // gabled roof
  cuad([0,4.55,0],[PX,5.5,0],[PX,5.5,D],[0,4.55,D], 'metal', 0x9a9d9f);
  cuad([PX,5.5,0],[W,4.55,0],[W,4.55,D],[PX,5.5,D], 'metal', 0x9a9d9f);
  const yTecho = x => x < PX ? 4.55 + 0.95 * x / PX : 5.5 - 0.95 * (x - PX) / (W - PX);
  // sheet joints
  for (let i = 1; i < 16; i++) {
    const z = i * D / 16;
    cuad([0,4.58,z],[PX,5.53,z],[PX,5.53,z+0.08],[0,4.58,z+0.08], 'metal', 0x7f8385);
    cuad([PX,5.53,z],[W,4.58,z],[W,4.58,z+0.08],[PX,5.53,z+0.08], 'metal', 0x7f8385);
  }

  // ---------- Raised vaulted roof behind ----------
  const v0 = 4.6, v1 = 9.1, vz0 = 5, vz1 = 20, N = 10;
  caja(v0, v1, 5.0, 6.15, vz0, vz1, 'liso', 0xc9c6b9);
  const arco = i => {
    const t = i / N;
    return [v0 + (v1 - v0) * t, 6.15 + 0.82 * (1 - Math.pow(2 * t - 1, 2))];
  };
  for (let i = 0; i < N; i++) {
    const a = arco(i), b = arco(i + 1);
    cuad([a[0],a[1],vz0-0.2],[b[0],b[1],vz0-0.2],[b[0],b[1],vz1+0.2],[a[0],a[1],vz1+0.2], 'metal', 0xd4d2c8);
    cuad([a[0],6.1,vz0],[b[0],6.1,vz0],[b[0],b[1],vz0],[a[0],a[1],vz0], 'liso', 0xb8b5a8);
    cuad([a[0],6.1,vz1],[b[0],6.1,vz1],[b[0],b[1],vz1],[a[0],a[1],vz1], 'liso', 0xb8b5a8);
  }
  rejilla(vz0 + 0.4, vz1 - 0.4, 5.45, 6.0, 7, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, v0, {vidrio: 0x59676e, marco: 0x9a9c9c, nx: 2});
    ventana('der', a0, a1, y0, y1, v1, {vidrio: 0x59676e, marco: 0x9a9c9c, nx: 2});
  }, {margenX: 0.15, margenY: 0});

  // ---------- Projecting grey gabled fascia ----------
  const F = -0.5, B = 0.3;
  function placa(a, b, c, d) { // a,b lower edge; c,d upper edge (c above b)
    cuad([a[0],a[1],F],[b[0],b[1],F],[c[0],c[1],F],[d[0],d[1],F], 'liso', GRIS);
    cuad([a[0],a[1],F],[b[0],b[1],F],[b[0],b[1],0],[a[0],a[1],0], 'liso', GRISOSC);
  }
  placa([0.76,4.2],[PX,5.0],[PX,5.75],[0.76,4.907]);
  placa([PX,5.0],[13.3,4.1],[13.3,4.882],[PX,5.75]);
  placa([0,3.05],[0.76,3.05],[0.76,4.907],[0,4.8]);
  placa([13.75,3.0],[W,3.0],[W,4.75],[13.3,4.882]);
  cuad([13.3,4.1,F],[13.75,3.0,F],[13.75,3.0,F],[13.3,4.882,F], 'liso', GRIS);
  // inner and outer returns of the legs
  cuad([0.76,3.05,F],[0.76,3.05,0],[0.76,4.2,0],[0.76,4.2,F], 'liso', GRISOSC);
  cuad([13.75,3.0,F],[13.75,3.0,0],[13.3,4.1,0],[13.3,4.1,F], 'liso', GRISOSC);
  cuad([0,3.05,F],[0,3.05,0],[0,4.8,0],[0,4.8,F], 'liso', GRIS);
  cuad([W,3.0,F],[W,3.0,0],[W,4.75,0],[W,4.75,F], 'liso', GRIS);
  cuad([0,4.5,0],[0,4.5,B],[0,4.8,B],[0,4.8,0], 'liso', GRIS);
  cuad([W,4.5,0],[W,4.5,B],[W,4.75,B],[W,4.75,0], 'liso', GRIS);
  // top capping and back of the fascia
  cuad([0,4.8,F],[PX,5.75,F],[PX,5.75,B],[0,4.8,B], 'metal', 0x9da2a9);
  cuad([PX,5.75,F],[W,4.75,F],[W,4.75,B],[PX,5.75,B], 'metal', 0x9da2a9);
  cuad([0,4.5,B],[PX,5.45,B],[PX,5.75,B],[0,4.8,B], 'liso', GRISOSC);
  cuad([PX,5.45,B],[W,4.5,B],[W,4.75,B],[PX,5.75,B], 'liso', GRISOSC);

  // ---------- Trapezoidal louvres ----------
  function persiana(x0, x1, yb, yl, yr) {
    cuad([x0,yb,-0.02],[x1,yb,-0.02],[x1,yr,-0.02],[x0,yl,-0.02], 'metal', 0x777b7f);
    const top = Math.max(yl, yr), low = Math.min(yl, yr);
    for (let y = yb + 0.05; y < top - 0.07; y += 0.1) {
      let a = x0, b = x1;
      const yy = y + 0.05;
      if (yy > low) {
        const xc = x0 + (x1 - x0) * (yy - yl) / (yr - yl);
        if (yl > yr) b = xc; else a = xc;
      }
      if (b - a > 0.15) caja(a, b, y, y + 0.05, -0.07, 0, 'metal', CLARO);
    }
    caja(x0 - 0.05, x1 + 0.05, yb - 0.05, yb + 0.01, -0.09, 0, 'metal', CLARO);
    caja(x0 - 0.05, x0 + 0.01, yb, yl, -0.09, 0, 'metal', CLARO);
    caja(x1 - 0.01, x1 + 0.05, yb, yr, -0.09, 0, 'metal', CLARO);
    cuad([x0-0.05,yl-0.03,-0.09],[x1+0.05,yr-0.03,-0.09],[x1+0.05,yr+0.04,-0.09],[x0-0.05,yl+0.04,-0.09], 'metal', CLARO);
    cuad([x0-0.05,yl+0.04,-0.09],[x1+0.05,yr+0.04,-0.09],[x1+0.05,yr+0.04,0],[x0-0.05,yl+0.04,0], 'metal', CLARO);
  }
  persiana(1.7, 4.1, 3.55, 4.08, 4.36);
  persiana(7.05, 12.15, 3.55, 4.72, 4.0);

  // ---------- "ara" logo with the parrot ----------
  caja(4.8, 6.1, 3.68, 4.4, -0.1, 0, 'liso', 0xf5f1ea);
  aviso('frente', 4.84, 6.06, 3.86, 4.38, -0.115, 'ara', {fondo: 0xf5f1ea, tinta: ROJO});
  caja(4.8, 6.3, 3.56, 3.76, -0.12, 0, 'liso', ROJO);
  const loro = (p, c, z) => cuad([p[0],p[1],z],[p[2],p[3],z],[p[4],p[5],z],[p[6],p[7],z], 'liso', c);
  caja(6.05, 6.4, 3.76, 4.65, -0.08, 0, 'liso', 0xf5f1ea);
  loro([5.8,4.42, 6.3,4.3, 6.42,4.78, 5.95,4.76], 0xf5f1ea, -0.11);
  loro([5.9,4.48, 6.25,4.42, 6.35,4.72, 6.02,4.7], 0xe8792b, -0.13);
  loro([6.1,4.05, 6.35,3.95, 6.45,4.6, 6.2,4.55], 0xf0b52c, -0.125);
  loro([6.3,4.15, 6.48,4.2, 6.72,4.85, 6.42,4.6], 0x7fb241, -0.13);
  loro([6.22,3.72, 6.48,3.6, 6.62,3.8, 6.32,4.15], 0x4b9a3f, -0.13);
  loro([5.8,4.5, 5.92,4.46, 5.98,4.6, 5.88,4.62], 0x3b3b3b, -0.135);

  // ---------- Entrance ----------
  caja(1.7, 6.12, 3.2, 3.36, -0.75, 0, 'metal', 0xa3a5a5);
  caja(1.7, 6.12, 3.12, 3.2, -0.75, -0.68, 'metal', 0x808384);
  // recessed glazed opening
  ventana('frente', 2.72, 4.67, 0.04, 2.98, 0.6, {vidrio: 0x3b302a, marco: 0x8f9292, nx: 2});
  pano('frente', E0, E1, 0, EH, 0.59, 'liso', 0x4a403a);
  ventana('frente', 2.72, 4.67, 0.04, 2.98, 0.56, {vidrio: 0x40352d, marco: 0x9b9e9e, nx: 2});
  caja(E0, E1, 2.95, EH, 0.02, 0.6, 'metal', 0x9b9e9e);
  // left poster leaf
  caja(E0, 2.68, 0, 2.95, 0.08, 0.6, 'metal', 0xa9acac);
  pano('frente', 1.88, 2.6, 1.0, 2.85, 0.06, 'liso', 0x9e2a2c);
  aviso('frente', 1.9, 2.58, 2.42, 2.78, 0.045, 'CREEMOS', {fondo: 0x9e2a2c, tinta: 0xffffff});
  pano('frente', 1.95, 2.24, 1.3, 2.2, 0.045, 'liso', 0x26406f);
  pano('frente', 2.26, 2.54, 1.2, 2.0, 0.045, 'liso', 0xd8a583);
  ventana('frente', 1.88, 2.6, 0.1, 0.95, 0.08, {vidrio: 0x4a5555, marco: 0x9b9e9e});
  // right green leaf with QR code
  caja(4.68, E1, 0, 2.95, 0.08, 0.6, 'metal', 0xb4b7b6);
  pano('frente', 4.8, 5.66, 0.12, 2.88, 0.06, 'liso', VERDE);
  aviso('frente', 4.84, 5.62, 2.3, 2.62, 0.045, 'Descarga nuestra App', {fondo: VERDE, tinta: 0xffffff});
  pano('frente', 4.95, 5.51, 1.2, 1.9, 0.045, 'liso', 0xf4f4f0);
  rejilla(4.99, 5.47, 1.26, 1.84, 7, 7, (a0, a1, y0, y1, i, j) => {
    const esquina = (i < 2 && j < 2) || (i < 2 && j > 4) || (i > 4 && j > 4);
    if (esquina || (i * 3 + j * 5 + i * j) % 3 === 0) pano('frente', a0, a1, y0, y1, 0.03, 'liso', 0x202020);
  }, {margenX: 0, margenY: 0});
  aviso('frente', 4.84, 5.62, 0.4, 0.95, 0.045, 'Gánate Premios', {fondo: VERDE, tinta: 0xffffff});

  // ---------- Grey stone plinth ----------
  caja(0, E0, 0, 0.98, -0.06, 0, 'ladrillo', PIEDRA);
  caja(E1, 12.75, 0, 0.98, -0.06, 0, 'ladrillo', PIEDRA);
  caja(13.98, W, 0, 0.98, -0.06, 0, 'ladrillo', PIEDRA);
  caja(0, E0, 0.98, 1.03, -0.08, 0, 'concreto', 0xa7a59d);
  caja(E1, 12.75, 0.98, 1.03, -0.08, 0, 'concreto', 0xa7a59d);

  // ---------- Shop window ----------
  ventana('frente', 8.37, 12.3, 1.12, 3.05, 0, {vidrio: 0x2f3a3c, marco: 0x4b4d4e, nx: 4, saliente: 0.08});
  pano('frente', 8.6, 9.2, 1.35, 2.4, -0.06, 'liso', 0xb9c9b2);
  pano('frente', 8.7, 9.1, 1.5, 2.0, -0.07, 'liso', 0x4c8b46);
  pano('frente', 9.5, 10.15, 1.3, 2.4, -0.06, 'liso', 0x55a53b);
  aviso('frente', 9.55, 10.1, 1.75, 2.15, -0.07, 'ara', {fondo: 0x55a53b, tinta: 0xffffff});
  pano('frente', 10.6, 11.15, 1.35, 2.4, -0.06, 'liso', 0xc6a47c);
  pano('frente', 10.7, 11.05, 1.45, 1.9, -0.07, 'liso', 0xb8432b);
  pano('frente', 11.5, 12.1, 1.35, 2.35, -0.06, 'liso', 0xc9bda2);
  pano('frente', 11.6, 12.0, 1.7, 2.2, -0.07, 'liso', 0x8c5a3b);

  // ---------- Service door, meter box, notices, lamps ----------
  caja(12.8, 13.93, 0, 2.18, -0.05, 0, 'metal', 0x7d8389);
  caja(12.87, 13.86, 0.03, 2.11, -0.08, 0, 'metal', 0x9aa0a6);
  caja(12.95, 13.02, 1.0, 1.15, -0.13, 0, 'metal', 0x3c3f42);
  caja(0.14, 0.76, 1.15, 1.85, -0.1, 0, 'metal', 0x9ba4aa);
  pano('frente', 0.3, 0.6, 1.45, 1.72, -0.11, 'liso', 0x6e7c86);
  aviso('frente', 13.0, 13.5, 2.52, 2.82, -0.02, 'SALIDA', {fondo: 0x1f8a43, tinta: 0xffffff});
  pano('frente', 5.92, 6.32, 1.75, 2.05, -0.02, 'liso', 0xe9d9c6);
  pano('frente', 5.92, 6.32, 1.42, 1.7, -0.02, 'liso', 0xf0a878);
  pano('frente', 5.92, 6.32, 1.1, 1.37, -0.02, 'liso', 0xe9d9c6);
  for (const [x, y] of [[1.35,3.1],[4.4,4.35],[7.1,3.05],[12.85,3.1]]) {
    caja(x - 0.1, x + 0.1, y, y + 0.16, -0.2, 0, 'metal', 0x2b2c2e);
  }

  // ---------- Party walls (blank, with slight pilasters flush to the lot) ----------
  for (let i = 0; i <= 6; i++) {
    const z = 0.8 + i * 4.9;
    pano('izq', z, z + 0.35, 0, 4.5, -0.0 + 0, 'concreto', 0x99968c);
    pano('der', z, z + 0.35, 0, 4.5, W, 'concreto', 0x99968c);
  }

  // ---------- Back facade ----------
  rejilla(1, 9.5, 2.1, 3.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x4b585e, marco: 0x85888a, nx: 2});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', 0x4b585e);
  }, {margenX: 0.3, margenY: 0});
  pano('fondo', 10.6, 12.8, 0, 2.6, D, 'metal', 0x858a8e);

  // ---------- Rooftop equipment ----------
  for (const [x, z] of [[2.2, 12], [2.2, 16], [11.6, 14]]) {
    const y = yTecho(x);
    caja(x - 0.6, x + 0.6, y - 0.25, y + 0.85, z - 0.5, z + 0.5, 'metal', 0xb9bcbc);
    techo(x - 0.4, x + 0.4, z - 0.35, z + 0.35, y + 0.87, 'metal', 0x4a4d4f);
  }
}

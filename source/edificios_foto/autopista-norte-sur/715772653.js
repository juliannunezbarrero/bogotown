export const medidas = { ancho: 9.1, fondo: 23.8, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e3dd, PIEDRA = 0x9c928a, AZUL = 0x1f3f96, TEJA = 0x8d8a85;
  const REJA = 0x9a6350, REJA2 = 0x84503f, MADERA = 0x8a5140, CRUZ = 0x3a2a26, BORDE = 0xb9b5af;
  const XI = 3.3, XD = 8.9, XC = 6.1, ALERO = 5.6, CUMBRE = 7.3;
  const ZB = 4.0, ZN = 4.5, ZF = 16.85;
  const yt = x => CUMBRE - Math.abs(x - XC) * (CUMBRE - ALERO) / (XD - XC);

  // Front yard floor
  caja(0.03, 8.97, 0, 0.06, 0.12, 8.1, 'concreto', 0xa39b92);
  caja(6.3, 8.8, 0.05, 0.28, 3.3, 3.9, 'liso', 0x4c5f35);

  // Main nave
  caja(XI, XD, 0, ALERO, ZN, ZF, 'liso', 0xd6d1c8);
  // Projecting white front volume
  caja(4.4, 7.6, 0, 6.2, ZB + 0.02, ZN + 0.1, 'liso', BLANCO);
  cuad([4.4, 0, ZB], [XC, 0, ZB], [XC, CUMBRE, ZB], [4.4, yt(4.4), ZB], 'liso', BLANCO);
  cuad([XC, 0, ZB], [7.6, 0, ZB], [7.6, yt(7.6), ZB], [XC, CUMBRE, ZB], 'liso', BLANCO);
  cuad([4.4, 6.1, ZB], [4.4, 6.1, ZN], [4.4, yt(4.4), ZN], [4.4, yt(4.4), ZB], 'liso', BLANCO);
  cuad([7.6, 6.1, ZB], [7.6, 6.1, ZN], [7.6, yt(7.6), ZN], [7.6, yt(7.6), ZB], 'liso', BLANCO);

  // Stone-clad side wings
  const zp = ZN - 0.02;
  cuad([XI, 0, zp], [4.4, 0, zp], [4.4, yt(4.4), zp], [XI, ALERO, zp], 'ladrillo', PIEDRA);
  cuad([7.6, 0, zp], [XD, 0, zp], [XD, ALERO, zp], [7.6, yt(7.6), zp], 'ladrillo', PIEDRA);
  // Tall blue windows with a pale spandrel between them
  for (const [a, b] of [[3.38, 3.88], [8.2, 8.82]]) {
    ventana('frente', a, b, 3.95, 5.3, zp, {vidrio: AZUL, marco: 0x4a4d58, grosor: 0.05, ny: 2});
    caja(a, b, 3.68, 3.95, zp - 0.06, zp + 0.05, 'liso', 0xd9d8d4);
    ventana('frente', a, b, 1.9, 3.68, zp, {vidrio: AZUL, marco: 0x4a4d58, grosor: 0.05, ny: 2});
  }
  // Utility box
  caja(7.75, 8.2, 0.55, 0.95, zp - 0.12, zp + 0.05, 'metal', 0x8a4a3a);

  // Rear gable
  cuad([XI, 5.4, ZF], [XC, 5.4, ZF], [XC, CUMBRE, ZF], [XI, ALERO, ZF], 'liso', 0xd6d1c8);
  cuad([XC, 5.4, ZF], [XD, 5.4, ZF], [XD, ALERO, ZF], [XC, CUMBRE, ZF], 'liso', 0xd6d1c8);

  // Gabled roof with overhang and fascias
  const z0 = 3.8, z1 = 16.95, xa = 3.18, xb = 8.98, d = 0.06, h = 0.18;
  for (const x of [xa, xb]) {
    const ye = yt(x) + d, yc = CUMBRE + d;
    cuad([x, ye, z0], [XC, yc, z0], [XC, yc, z1], [x, ye, z1], 'concreto', TEJA);
    cuad([x, ye - h, z0], [XC, yc - h, z0], [XC, yc, z0], [x, ye, z0], 'liso', BORDE);
    cuad([x, ye - h, z1], [XC, yc - h, z1], [XC, yc, z1], [x, ye, z1], 'liso', BORDE);
    cuad([x, ye - h, z0], [x, ye - h, z1], [x, ye, z1], [x, ye, z0], 'liso', BORDE);
    cuad([x, ye - h, z0], [XC, yc - h, z0], [XC, yc - h, ZN], [x, ye - h, ZN], 'liso', BORDE);
  }
  caja(XC - 0.1, XC + 0.1, CUMBRE - 0.02, CUMBRE + 0.1, z0, z1, 'liso', 0x9c9891);

  // Cross
  caja(5.92, 6.08, 5.95, 8.65, 3.68, 4.02, 'metal', CRUZ);
  caja(5.36, 6.64, 7.94, 8.12, 3.67, 3.85, 'metal', CRUZ);

  // Arched lettering
  const letras = 'IGLESIA BAUTISTA';
  const paso = 0.153, ini = 6.0 - letras.length * paso / 2;
  for (let i = 0; i < letras.length; i++) {
    if (letras[i] === ' ') continue;
    const a = ini + i * paso;
    const t = (i + 0.5 - letras.length / 2) / (letras.length / 2);
    const y = 5.5 - 0.55 * t * t;
    aviso('frente', a, a + paso, y, y + 0.27, ZB - 0.025, letras[i], {fondo: BLANCO, tinta: 0x4a2b25});
  }

  // Nave side and rear windows
  for (let i = 0; i < 2; i++) {
    const z = 5.2 + i * 1.4;
    ventana('izq', z, z + 0.8, 1.9, 4.9, XI, {vidrio: AZUL, marco: 0x4a4d58, ny: 3});
  }
  for (let i = 0; i < 3; i++) {
    const z = 9.6 + i * 2.4;
    ventana('izq', z, z + 1.2, 4.45, 5.2, XI, {vidrio: AZUL, marco: 0x4a4d58, nx: 2});
  }
  ventana('fondo', 4.4, 5.6, 2.6, 4.0, ZF, {vidrio: 0x52677a, marco: 0x55585c, nx: 2});
  ventana('fondo', 6.6, 7.8, 2.6, 4.0, ZF, {vidrio: 0x52677a, marco: 0x55585c, nx: 2});

  // Low annex at the left, continuing to the rear of the lot
  caja(0.1, 3.3, 0, 3.5, 8, 16.85, 'liso', 0xd8d2c8);
  caja(0.1, 2.7, 0, 3.5, 16.85, 23.55, 'liso', 0xd0cac0);
  cuad([0.06, 3.5, 7.8], [1.7, 4.2, 7.8], [1.7, 4.2, 16.85], [0.06, 3.5, 16.85], 'concreto', 0xa09c95);
  cuad([1.7, 4.2, 7.8], [3.3, 3.5, 7.8], [3.3, 3.5, 16.85], [1.7, 4.2, 16.85], 'concreto', 0xa09c95);
  for (const z of [7.98, 16.85]) {
    cuad([0.1, 3.3, z], [1.7, 3.3, z], [1.7, 4.2, z], [0.1, 3.5, z], 'liso', 0xd8d2c8);
    cuad([1.7, 3.3, z], [3.3, 3.3, z], [3.3, 3.5, z], [1.7, 4.2, z], 'liso', 0xd8d2c8);
  }
  techo(0.1, 2.7, 16.85, 23.55, 3.52, 'concreto', 0x99958e);
  ventana('fondo', 0.7, 2.1, 1.1, 2.3, 23.55, {vidrio: 0x52677a, marco: 0x55585c, nx: 2});

  // Wooden entrance doors and glazed transom
  caja(1.0, 3.0, 0, 2.55, 7.9, 8.02, 'liso', 0x6d382b);
  for (let i = 0; i <= 10; i++) {
    const x = 1.0 + i * 0.194;
    caja(x, x + 0.06, 0.05, 2.55, 7.85, 7.92, 'liso', MADERA);
  }
  ventana('frente', 1.0, 3.0, 2.62, 3.15, 7.97, {vidrio: 0x384a5c, marco: 0x6d382b, nx: 4});

  // Left yard wall: white curved top
  const perfil = z => 1.05 + 1.05 * Math.pow((z - 0.3) / 7.7, 2);
  for (let i = 0; i < 10; i++) {
    const a = 0.3 + i * 0.77, b = a + 0.77;
    caja(0.06, 0.24, 0, perfil(a), a, b, 'liso', BLANCO);
    cuad([0.24, 0, a], [0.24, 0, b], [0.24, perfil(b), b], [0.24, perfil(a), a], 'liso', BLANCO);
  }
  // Stepped timber slat screen above it
  for (const [a, b, top] of [[0.35, 3.0, 5.0], [3.0, 5.5, 4.4], [5.5, 8.0, 3.8]]) {
    for (const z of [a, b - 0.08]) {
      caja(0.05, 0.13, 0, top, z, z + 0.08, 'liso', REJA2);
    }
    for (let y = 1.15; y < top - 0.1; y += 0.19) {
      caja(0.11, 0.18, y, y + 0.12, a, b, 'liso', MADERA);
    }
  }
  // Right boundary wall of the yard
  caja(8.82, 8.96, 0, 2.3, 0.25, 4.5, 'liso', 0xd9d5cd);

  // Street fence
  const f0 = 0.14, f1 = 0.24;
  caja(0.04, 8.96, 0, 0.42, f0, f1, 'metal', REJA2);
  caja(0.04, 8.96, 2.05, 2.13, f0, f1, 'metal', REJA);
  caja(0.04, 8.96, 0.62, 0.68, f0, f1, 'metal', REJA);
  for (const x of [0.04, 1.4, 5.85, 8.78]) {
    caja(x, x + 0.18, 0, 2.4, 0.12, 0.3, 'metal', REJA);
  }
  caja(3.63, 3.71, 0, 2.13, 0.13, 0.26, 'metal', REJA2);
  for (let i = 0; i < 52; i++) {
    const x = 0.12 + i * 0.17;
    caja(x, x + 0.04, 0.4, 2.3, 0.17, 0.21, 'metal', REJA);
  }
}

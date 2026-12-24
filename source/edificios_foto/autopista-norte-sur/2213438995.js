export const medidas = { ancho: 6.0, fondo: 17.6, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x8f8b84, CON2 = 0x7b7873, CLARO = 0xa39e95, NEGRO = 0x17181b, VID = 0x23272c;
  const CORT = 0x2b2c30, CORT2 = 0x3a3b40, BLANCO = 0xf0f0ee, AZUL = 0x4fa6cf, AZUL2 = 0x3b8fc4;
  const B = 0.3; // plane of the recessed front wall

  // ---------- main volumes ----------
  caja(0.04, 5.96, 0, 3.85, B, 17.6, 'concreto', CON);
  caja(0.04, 5.96, 3.85, 7.85, B, 15.6, 'concreto', CON);
  caja(0, 6, 7.85, 8.15, 0, 15.6, 'concreto', CLARO);
  techo(0.15, 5.85, 0.15, 15.45, 8.16, 'concreto', 0x86827b);
  techo(0.1, 5.9, 15.6, 17.5, 3.86, 'concreto', 0x86827b);

  // side structure: slab edges and columns on the party walls
  for (const y of [3.6, 6.0]) {
    caja(0, 0.06, y, y + 0.25, B, 15.6, 'concreto', CLARO);
    caja(5.94, 6, y, y + 0.25, B, 15.6, 'concreto', CLARO);
  }
  for (const z of [4.0, 7.8, 11.6, 15.3]) {
    caja(0, 0.06, 0, 7.85, z, z + 0.3, 'concreto', CLARO);
    caja(5.94, 6, 0, 7.85, z, z + 0.3, 'concreto', CLARO);
  }

  // ---------- facade frame ----------
  caja(0, 0.42, 0, 2.85, 0, B, 'concreto', CON);
  caja(3.05, 3.4, 0, 2.85, 0, B, 'concreto', CON);
  caja(4.85, 5.05, 0, 2.85, 0, B, 'concreto', CON);
  caja(5.85, 6, 0, 2.85, 0, B, 'concreto', CON);
  caja(0, 6, 2.85, 3.9, 0, B, 'concreto', CON2);
  caja(0, 0.22, 3.9, 5.4, 0, B, 'concreto', CLARO);
  caja(5.8, 6, 3.9, 5.4, 0, B, 'concreto', CLARO);
  caja(0, 6, 5.4, 6.4, 0, B, 'concreto', CON);
  caja(0, 0.16, 6.4, 7.85, 0, B, 'concreto', CLARO);
  caja(5.84, 6, 6.4, 7.85, 0, B, 'concreto', CLARO);
  // block courses on the band between floors
  for (const y of [5.65, 5.9, 6.15]) pano('frente', 0, 6, y, y + 0.02, -0.006, 'liso', 0x6d6a65);

  // ---------- roller shutters ----------
  function cortina(a0, a1) {
    pano('frente', a0, a1, 0, 2.85, B - 0.01, 'metal', CORT);
    for (let i = 0; i < 20; i++) {
      const y = 0.1 + i * 0.133;
      caja(a0 + 0.04, a1 - 0.04, y, y + 0.085, B - 0.05, B, 'metal', CORT2);
    }
    caja(a0, a1, 0, 0.08, B - 0.08, B, 'metal', 0x55565a);
    caja(a0, a0 + 0.05, 0, 2.85, B - 0.09, B, 'metal', 0x4a4b4f);
    caja(a1 - 0.05, a1, 0, 2.85, B - 0.09, B, 'metal', 0x4a4b4f);
  }
  cortina(0.42, 3.05);
  cortina(3.4, 4.85);

  // ---------- white entrance door with lattice ----------
  caja(5.05, 5.85, 0, 2.85, B - 0.05, B, 'metal', 0xd9dad8);
  ventana('frente', 5.15, 5.75, 1.15, 2.15, B - 0.05, {vidrio: 0x3a4046, marco: BLANCO, grosor: 0.05, saliente: 0.04});
  ventana('frente', 5.15, 5.75, 2.3, 2.75, B - 0.05, {vidrio: 0x3a4046, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 3});
  rejilla(5.2, 5.7, 1.2, 2.1, 3, 5, (a0, a1, y0, y1) => {
    const z = B - 0.085, t = 0.025;
    cuad([a0, y0, z], [a0 + t, y0, z], [a1, y1, z], [a1 - t, y1, z], 'metal', BLANCO);
    cuad([a1 - t, y0, z], [a1, y0, z], [a0 + t, y1, z], [a0, y1, z], 'metal', BLANCO);
  }, {margenX: 0, margenY: 0});
  caja(5.15, 5.75, 0.2, 0.95, B - 0.075, B - 0.05, 'metal', BLANCO);
  caja(5.12, 5.17, 1.0, 1.12, B - 0.11, B - 0.05, 'metal', 0x55565a);

  // ---------- shop signs (blue strip) ----------
  caja(0.3, 3.42, 2.87, 3.83, -0.1, 0, 'liso', AZUL);
  caja(3.44, 5.9, 2.87, 3.83, -0.1, 0, 'liso', AZUL2);
  const zs = -0.108;
  pano('frente', 0.3, 3.42, 2.87, 2.97, zs, 'liso', 0x2a6f9c);
  aviso('frente', 1.6, 3.36, 3.4, 3.75, zs, 'MOTO RACING', {fondo: AZUL, tinta: 0xf2e24a});
  aviso('frente', 1.6, 3.2, 3.0, 3.4, zs, 'WASH', {fondo: AZUL, tinta: 0xffffff});
  // green motorbike
  const VERDE = 0x5fae3a;
  for (const cx of [0.52, 0.95]) {
    cuad([cx - 0.13, 3.2, zs], [cx, 3.07, zs], [cx + 0.13, 3.2, zs], [cx, 3.33, zs], 'liso', 0x1d2a22);
    cuad([cx - 0.06, 3.2, zs - 0.005], [cx, 3.14, zs - 0.005], [cx + 0.06, 3.2, zs - 0.005], [cx, 3.26, zs - 0.005], 'liso', VERDE);
  }
  cuad([0.48, 3.42, zs - 0.004], [0.62, 3.22, zs - 0.004], [0.86, 3.22, zs - 0.004], [0.98, 3.52, zs - 0.004], 'liso', VERDE);
  // chequered flags
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const x = 1.12 + i * 0.1, y = 3.3 + j * 0.1 + i * 0.025;
    cuad([x, y, zs], [x + 0.1, y + 0.025, zs], [x + 0.1, y + 0.125, zs], [x, y + 0.1, zs], 'liso', (i + j) % 2 ? 0xffffff : 0x15171a);
  }
  cuad([1.44, 3.03, zs], [1.48, 3.03, zs], [1.14, 3.6, zs], [1.1, 3.6, zs], 'liso', 0x15171a);
  // right-hand sign: pale splash and lines of small lettering
  cuad([3.52, 3.3, zs], [3.95, 2.98, zs], [4.5, 3.25, zs], [4.05, 3.75, zs], 'liso', 0xa9dcef);
  cuad([3.7, 3.3, zs - 0.004], [4.0, 3.12, zs - 0.004], [4.32, 3.3, zs - 0.004], [4.05, 3.58, zs - 0.004], 'liso', 0x2470a8);
  for (let i = 0; i < 4; i++)
    pano('frente', 4.72 + (i % 2) * 0.12, 5.75 - (i % 2) * 0.1, 3.62 - i * 0.14, 3.68 - i * 0.14, zs, 'liso', 0xe8f4fa);
  pano('frente', 4.65, 5.82, 2.93, 3.07, zs, 'liso', 0x1d5b94);

  // ---------- diamond logo ----------
  function diamante(cx, yt, s, z) {
    function forma(k, dz, col) {
      const w = 0.52 * s * k, h = 0.34 * s * k, yc = yt - 0.27 * s;
      const top = yc + 0.27 * s * k, bot = yc - 0.5 * s * k;
      cuad([cx - w, yc, z - dz], [cx + w, yc, z - dz], [cx + h, top, z - dz], [cx - h, top, z - dz], 'liso', col);
      cuad([cx - 0.02 * s, bot, z - dz], [cx + 0.02 * s, bot, z - dz], [cx + w, yc, z - dz], [cx - w, yc, z - dz], 'liso', col);
    }
    forma(1, 0, BLANCO);
    forma(0.86, 0.004, NEGRO);
    forma(0.5, 0.008, BLANCO);
    forma(0.36, 0.012, NEGRO);
  }

  // ---------- second floor: dark glazing, bars and logos ----------
  ventana('frente', 0.22, 2.95, 3.9, 5.4, B, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('frente', 3.05, 5.8, 3.9, 5.4, B, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(2.93, 3.07, 3.9, 5.4, 0.12, B, 'metal', 0x3a3a3c);
  for (let i = 1; i < 36; i++) {
    const x = 0.22 + i * 0.155;
    caja(x - 0.009, x + 0.009, 3.9, 5.4, 0.2, 0.218, 'metal', 0x303135);
  }
  for (const y of [3.95, 4.65, 5.33]) caja(0.22, 5.8, y, y + 0.03, 0.195, 0.222, 'metal', 0x303135);
  for (const cx of [1.72, 4.2]) {
    caja(cx - 0.56, cx + 0.56, 4.08, 5.28, 0.17, B, 'liso', NEGRO);
    diamante(cx, 5.24, 1.02, 0.162);
    aviso('frente', cx - 0.5, cx + 0.5, 4.83, 5.06, 0.143, 'LA JOYITA', {fondo: NEGRO, tinta: 0xffffff});
    aviso('frente', cx - 0.52, cx + 0.52, 4.12, 4.36, 0.162, 'BAR BOLIRANA', {fondo: NEGRO, tinta: 0xffffff});
  }

  // ---------- main black sign ----------
  caja(1.5, 4.25, 5.4, 6.32, -0.12, 0, 'liso', NEGRO);
  diamante(1.95, 6.16, 0.72, -0.127);
  aviso('frente', 2.35, 4.2, 5.62, 6.1, -0.128, 'LA JOYITA', {fondo: NEGRO, tinta: 0xffffff});

  // ---------- third floor: broad dark glazing ----------
  ventana('frente', 0.16, 2.97, 6.4, 7.85, B, {vidrio: 0x2d3136, marco: 0x232426, nx: 2});
  ventana('frente', 3.03, 5.84, 6.4, 7.85, B, {vidrio: 0x2d3136, marco: 0x232426, nx: 2});
  caja(2.95, 3.05, 6.4, 7.85, 0.15, B, 'metal', 0x38393b);
  caja(0.16, 5.84, 6.4, 6.47, 0.1, B, 'concreto', CLARO);

  // ---------- roof terrace ----------
  // tall left corner post and sloping party parapet
  caja(0, 0.2, 8.15, 9.3, 0, 0.2, 'concreto', CON2);
  cuad([0.02, 8.15, 0.2], [0.02, 8.15, 5], [0.02, 8.5, 5], [0.02, 9.2, 0.2], 'concreto', CON);
  cuad([0.17, 8.15, 0.2], [0.17, 8.15, 5], [0.17, 8.5, 5], [0.17, 9.2, 0.2], 'concreto', CLARO);
  inclinado(0.02, 0.17, 9.2, 0.2, 8.5, 5, 'concreto', CLARO);
  caja(0, 0.15, 8.15, 8.5, 5, 15.6, 'concreto', CON);
  caja(5.85, 6, 8.15, 8.5, 0.2, 15.6, 'concreto', CON);
  caja(0.15, 5.85, 8.15, 8.5, 15.45, 15.6, 'concreto', CON);
  baranda('frente', 0.2, 5.95, 8.15, 0.08, {alto: 0.8, color: 0x77736d, cada: 0.16});
  baranda('der', 0.2, 5, 8.5, 5.92, {alto: 0.45, color: 0x77736d, cada: 0.2});
  // low pale room behind the railing
  caja(0.17, 3.4, 8.15, 9.0, 3.2, 7.2, 'liso', 0xbfb5a2);
  caja(0.17, 3.5, 9.0, 9.08, 3.1, 7.3, 'metal', 0x8a8680);
  ventana('frente', 1.2, 2.6, 8.4, 8.85, 3.2, {vidrio: 0x4b5660, marco: 0x8d8a84, nx: 3, grosor: 0.05});
  // water tank
  caja(4.2, 5.2, 8.15, 9.05, 10.5, 11.5, 'liso', 0x33363a);

  // ---------- back ----------
  for (const y of [4.6, 6.7]) {
    ventana('fondo', 0.7, 2.5, y, y + 1.0, 15.6, {vidrio: 0x46525c, marco: 0xb9b9b5, nx: 2});
    ventana('fondo', 3.5, 5.3, y, y + 1.0, 15.6, {vidrio: 0x46525c, marco: 0xb9b9b5, nx: 2});
  }
  ventana('fondo', 3.4, 5.2, 1.1, 2.3, 17.54, {vidrio: 0x46525c, marco: 0xb9b9b5, nx: 2, saliente: 0.05});
  pano('fondo', 1.0, 1.95, 0, 2.15, 17.6, 'metal', 0x6a6e70);
}

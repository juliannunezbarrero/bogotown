export const medidas = { ancho: 7.4, fondo: 12.3, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.4, D = 12.3, N = 8, B = W / N;
  const AZUL = 0x27346f, BLANCO = 0xf0f0ee, ALU = 0xb4bab9, MURO = 0xa8a59c;
  const VID = 0x4f7478, VIDOSC = 0x2c3c40, BANDA = 0x6f9a98, OSC = 0x25292b;
  const ROJO = 0xd8453f, CREMA = 0xb9b3a4, GRIS = 0x555b62;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.8, 1.0, D, 'concreto', MURO);
  caja(0, W, 2.8, 11.4, 0, D, 'concreto', MURO);
  techo(0.15, W - 0.15, 0.3, D - 0.15, 11.42, 'concreto', 0x85837d);
  // parapets
  caja(0, 0.15, 11.4, 11.9, 0.15, D, 'concreto', MURO);
  caja(W - 0.15, W, 11.4, 11.9, 0.15, D, 'concreto', MURO);
  caja(0.15, W - 0.15, 11.4, 11.9, D - 0.15, D, 'concreto', MURO);

  // ---------- ground floor ----------
  caja(0, 0.65, 0, 2.8, 0, 1.0, 'concreto', 0xa39f96);
  caja(3.3, 3.7, 0, 2.8, 0, 1.0, 'concreto', 0xa39f96);
  caja(5.2, 5.36, 0, 2.8, 0, 1.0, 'liso', 0xc2c1bb);
  caja(6.8, W, 0, 2.8, 0, 1.0, 'liso', 0xc4c4bf);
  // small plate on the left pier
  caja(0.2, 0.42, 1.95, 2.2, -0.02, 0, 'liso', 0xe4e2da);
  // recessed garage bay
  pano('frente', 0.65, 3.3, 0, 2.8, 0.98, 'liso', 0x1c1f20);
  ventana('frente', 0.72, 1.95, 0.05, 2.35, 0.96, {vidrio: 0x2b3436, marco: 0x3c4143, nx: 2, grosor: 0.05});
  ventana('frente', 2.0, 3.23, 0.05, 2.35, 0.96, {vidrio: 0x2b3436, marco: 0x3c4143, nx: 2, grosor: 0.05});
  caja(0.65, 3.3, 2.48, 2.8, 0.05, 0.3, 'metal', 0x4b4d4c);
  for (let i = 0; i < 4; i++) {
    caja(0.65, 3.3, 2.5 + i * 0.07, 2.53 + i * 0.07, 0.03, 0.05, 'metal', 0x747674);
  }
  // shopfront
  caja(3.7, 5.2, 0, 2.8, 0.32, 1.0, 'liso', 0x3a3e3f);
  caja(3.7, 5.2, 0, 0.18, 0.2, 0.32, 'concreto', 0x8d8a83);
  ventana('frente', 3.7, 5.2, 0.18, 2.2, 0.31, {vidrio: 0x34454a, marco: 0x8f9594, nx: 2, grosor: 0.05});
  ventana('frente', 3.7, 5.2, 2.2, 2.75, 0.31, {vidrio: 0x2d3a3e, marco: 0x8f9594, nx: 2, grosor: 0.05});
  // entrance
  caja(5.36, 6.8, 0, 2.8, 0.42, 1.0, 'liso', 0x2d3132);
  ventana('frente', 5.36, 6.8, 0.03, 2.2, 0.41, {vidrio: 0x2a383c, marco: 0x8f9594, nx: 3, grosor: 0.05});
  ventana('frente', 5.36, 6.8, 2.2, 2.75, 0.41, {vidrio: 0x263236, marco: 0x8f9594, nx: 3, grosor: 0.05});
  // frosted stripes
  for (let i = 0; i < 3; i++) {
    const y = 0.95 + i * 0.2;
    pano('frente', 3.76, 5.14, y, y + 0.11, 0.285, 'liso', 0x94a2a3);
    pano('frente', 5.42, 6.74, y, y + 0.11, 0.385, 'liso', 0x94a2a3);
  }
  caja(6.02, 6.05, 0.9, 1.5, 0.28, 0.42, 'metal', 0xc9cccb);
  pano('frente', 6.38, 6.62, 1.6, 1.9, 0.33, 'liso', 0xe8e8e4);
  // shutter on the right
  for (let i = 0; i < 13; i++) {
    caja(6.9, 7.32, 0.1 + i * 0.19, 0.24 + i * 0.19, -0.025, 0, 'metal', 0xd0d1cd);
  }

  // ---------- lower sign ----------
  caja(0, W, 2.78, 3.75, -0.25, 0, 'liso', AZUL);
  caja(0, W, 2.72, 2.78, -0.27, 0, 'metal', 0x8b9094);
  caja(0, W, 3.75, 3.8, -0.27, 0, 'metal', 0x8b9094);
  const sonrisa = (x, y, w, z) => {
    const n = 6;
    const f = t => y + 0.13 * (2 * t - 1) * (2 * t - 1);
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const g0 = 0.015 + 0.055 * Math.sin(Math.PI * t0), g1 = 0.015 + 0.055 * Math.sin(Math.PI * t1);
      cuad([x + w * t0, f(t0) - g0, z], [x + w * t1, f(t1) - g1, z],
           [x + w * t1, f(t1), z], [x + w * t0, f(t0), z], 'liso', ROJO);
    }
  };
  aviso('frente', 0.1, 0.98, 3.1, 3.62, -0.265, 'yaba', {fondo: AZUL, tinta: BLANCO});
  sonrisa(0.3, 2.98, 0.52, -0.275);
  aviso('frente', 1.08, 5.75, 3.24, 3.72, -0.265, 'ESPECIALISTAS EN ORTODONCIA', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 1.08, 4.3, 2.84, 3.2, -0.265, 'ODONTOLOGIA PBX 6743737', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 5.95, 7.32, 3.28, 3.62, -0.265, 'IMPLANTOLOGIA', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 5.95, 7.32, 2.92, 3.24, -0.265, 'DISEÑO DE SONRISA', {fondo: AZUL, tinta: BLANCO});

  // ---------- curtain wall: 3 storeys x 8 bays ----------
  const pisos = [[3.8, 6.2], [6.2, 8.8], [8.8, 11.4]];
  pisos.forEach(([y0, y1], k) => {
    const base = k === 0 ? y0 : y0 + 0.08;
    const yBanda = base + 0.36, yTop = y1 - 0.34;
    rejilla(0, W, yBanda, yTop, N, 1, (a0, a1, b0, b1, i) => {
      const tono = (i + k) % 3 === 0 ? 0x456a70 : ((i + 2 * k) % 4 === 1 ? 0x5a8286 : VID);
      ventana('frente', a0, a1, b0, b1, -0.01, {vidrio: tono, marco: ALU, grosor: 0.035, saliente: 0.05});
    }, {margenX: 0, margenY: 0});
    // translucent sill strip and dark transom
    pano('frente', 0, W, base, yBanda, -0.015, 'vidrio', BANDA);
    pano('frente', 0, W, yTop, y1, -0.015, 'vidrio', VIDOSC);
    // horizontal rails
    caja(0, W, yBanda - 0.02, yBanda + 0.02, -0.07, 0, 'metal', ALU);
    caja(0, W, yTop - 0.025, yTop + 0.025, -0.09, 0, 'metal', ALU);
    caja(0, W, y1 - 0.18, y1 - 0.145, -0.07, 0, 'metal', 0x8f9796);
    if (k > 0) caja(0, W, y0 - 0.03, y0 + 0.08, -0.15, 0, 'metal', ALU);
  });
  // continuous vertical mullions
  for (let i = 0; i <= N; i++) {
    const x = Math.min(W - 0.035, Math.max(0.035, i * B));
    caja(x - 0.035, x + 0.035, 3.8, 11.4, -0.12, 0, 'metal', 0xc0c5c3);
  }

  // ---------- upper sign ----------
  caja(0, W, 11.36, 11.5, -0.2, 0.3, 'metal', 0x4a4e50);
  for (let i = 0; i <= N; i++) {
    const x = Math.min(W - 0.04, Math.max(0.04, i * B));
    caja(x - 0.03, x + 0.03, 11.45, 12.6, -0.08, 0, 'metal', 0x5c6062);
  }
  caja(0, W, 11.65, 12.65, -0.2, -0.08, 'liso', AZUL);
  aviso('frente', 0.1, 1.2, 11.94, 12.54, -0.215, 'yaba', {fondo: AZUL, tinta: BLANCO});
  sonrisa(0.36, 11.8, 0.6, -0.225);
  aviso('frente', 1.4, 7.3, 11.76, 12.54, -0.215, 'Clínica Colombiana de Ortodoncia', {fondo: AZUL, tinta: BLANCO});
  // floodlights on arms
  for (let i = 0; i < 5; i++) {
    const x = 0.3 + i * 1.7;
    caja(x - 0.025, x + 0.025, 12.0, 12.7, -0.08, -0.03, 'metal', 0x3d4042);
    cuad([x - 0.02, 12.62, -0.1], [x + 0.02, 12.62, -0.1], [x + 0.02, 13.02, -1.1], [x - 0.02, 13.02, -1.1], 'metal', 0x3d4042);
    cuad([x, 12.6, -0.1], [x, 12.65, -0.1], [x, 13.05, -1.1], [x, 13.0, -1.1], 'metal', 0x3d4042);
    caja(x - 0.17, x + 0.17, 12.97, 13.08, -1.35, -1.05, 'metal', 0x55585a);
    caja(x - 0.13, x + 0.13, 12.94, 12.97, -1.32, -1.08, 'liso', 0xd9dad4);
  }

  // ---------- set-back rooftop storey ----------
  caja(0, 3.3, 11.4, 13.7, 1.8, 8.5, 'liso', GRIS);
  caja(0, 3.38, 13.7, 13.82, 1.6, 8.6, 'metal', 0x474b4f);
  ventana('frente', 0.45, 1.45, 12.35, 13.4, 1.8, {vidrio: 0x7e9cb0, marco: 0xaab0b3, nx: 2});
  ventana('frente', 1.8, 3.0, 12.35, 13.4, 1.8, {vidrio: 0x7e9cb0, marco: 0xaab0b3, nx: 2});
  caja(3.3, 5.3, 11.4, 14.0, 1.8, 8.5, 'concreto', CREMA);
  // corrugated pitched cover over the cream block
  inclinado(3.2, 5.45, 14.35, 1.6, 14.02, 8.65, 'metal', 0x7d7f7c);
  cuad([3.3, 14.0, 1.8], [5.3, 14.0, 1.8], [5.3, 14.34, 1.8], [3.3, 14.34, 1.8], 'concreto', CREMA);
  cuad([5.3, 14.0, 1.8], [5.3, 14.0, 8.5], [5.3, 14.03, 8.5], [5.3, 14.34, 1.8], 'concreto', CREMA);
  cuad([3.3, 13.8, 1.8], [3.3, 13.8, 8.5], [3.3, 14.03, 8.5], [3.3, 14.34, 1.8], 'concreto', CREMA);
  caja(3.2, 5.45, 14.28, 14.36, 1.56, 1.8, 'metal', 0x6b6e6c);
  ventana('der', 2.6, 3.8, 12.4, 13.4, 5.3, {vidrio: 0x5b7076, marco: 0x9a9f9e, nx: 2});
  caja(5.28, 5.33, 11.42, 13.5, 5.2, 6.1, 'metal', 0x6d7274);

  // ---------- cell antennas ----------
  const ax = 6.15, az = 2.6;
  caja(ax - 0.5, ax + 0.5, 11.4, 11.6, az - 0.5, az + 0.5, 'concreto', 0x8f8d86);
  for (const [dx, dz] of [[-0.32, -0.25], [0.32, -0.25], [0, 0.32]]) {
    caja(ax + dx - 0.035, ax + dx + 0.035, 11.55, 15.5, az + dz - 0.035, az + dz + 0.035, 'metal', 0x5b5f60);
  }
  for (let i = 0; i < 6; i++) {
    const y = 12.1 + i * 0.6;
    caja(ax - 0.34, ax + 0.34, y, y + 0.04, az - 0.27, az - 0.23, 'metal', 0x5b5f60);
    caja(ax - 0.34, ax - 0.3, y, y + 0.04, az - 0.27, az + 0.34, 'metal', 0x5b5f60);
    caja(ax + 0.3, ax + 0.34, y, y + 0.04, az - 0.27, az + 0.34, 'metal', 0x5b5f60);
    caja(ax - 0.34, ax + 0.34, y, y + 0.04, az + 0.3, az + 0.34, 'metal', 0x5b5f60);
  }
  caja(ax - 0.6, ax - 0.34, 13.4, 15.2, az - 0.42, az - 0.26, 'liso', 0xc9c8c1);
  caja(ax - 0.12, ax + 0.12, 13.9, 15.5, az - 0.42, az - 0.26, 'liso', 0xd2d1ca);
  caja(ax + 0.3, ax + 0.54, 13.6, 15.9, az - 0.42, az - 0.26, 'liso', 0xc9c8c1);
  caja(ax + 0.34, ax + 0.52, 13.3, 14.9, az + 0.05, az + 0.3, 'liso', 0xb9b8b1);

  // ---------- party walls: slab lines ----------
  for (const y of [3.7, 6.2, 8.8, 11.25]) {
    pano('izq', 0, D, y - 0.12, y + 0.12, -0 + 0.0, 'concreto', 0x918e86);
    pano('der', 0, D, y - 0.12, y + 0.12, W, 'concreto', 0x918e86);
  }

  // ---------- back ----------
  for (const [y0, y1] of pisos) {
    rejilla(0.4, W - 0.4, y0 + 0.9, y1 - 0.4, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.12, a1 - 0.12, b0, b1, D - 0.06, {vidrio: 0x51686d, marco: 0xa3a8a7, nx: 2, saliente: 0.05});
      pano('fondo', a0 + 0.12, a1 - 0.12, b0, b1, D, 'vidrio', 0x51686d);
    }, {margenX: 0, margenY: 0});
  }
  pano('fondo', 0.9, 1.9, 0, 2.2, D, 'metal', 0x5f6466);
  pano('fondo', 3.0, 6.4, 1.1, 2.3, D, 'vidrio', 0x46595e);
}

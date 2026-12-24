export const medidas = { ancho: 10.1, fondo: 20.6, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 20.5;
  const BLANCO = 0xc9c8c8, LATERAL = 0xbdbcba, NEGRO = 0x1b1b1d, MARCO = 0x202022;
  const VID = 0x59646a, VIDOSC = 0x2b3236, GRIS = 0x8d8f91;
  const F = 0.15; // plane of the glazing, behind the cladding
  const tonos = [0x33271f, 0x2b201b, 0x3b2d25, 0x2f241e, 0x271d19, 0x382a22, 0x30251f];

  // ---------- Main volumes ----------
  caja(0, W, 3.4, 6.6, F, D, 'liso', LATERAL);
  caja(0, W, 0, 3.4, 1.5, D, 'liso', LATERAL);
  caja(0, 0.3, 0, 3.4, F, 1.5, 'liso', LATERAL);
  caja(0.3, 2.0, 0, 3.4, F, 1.5, 'liso', NEGRO);
  caja(3.6, 9.95, 0, 3.4, F, 1.5, 'liso', NEGRO);
  caja(9.95, W, 0, 3.4, F, 1.5, 'liso', LATERAL);

  // ---------- White frame of the facade ----------
  caja(0, 0.3, 0, 6.6, 0, F, 'liso', BLANCO);
  caja(9.95, W, 0, 6.6, 0, F, 'liso', BLANCO);
  caja(0.3, 5.2, 3.4, 4.15, 0, F, 'liso', BLANCO);

  // ---------- Dark timber cladding, board by board ----------
  function madera(x0, x1, y0, y1){
    const h = 0.14;
    const k0 = Math.floor(y0 / h + 0.001);
    const k1 = Math.ceil(y1 / h - 0.001);
    for (let k = k0; k < k1; k++){
      const a = Math.max(y0, k * h), b = Math.min(y1, (k + 1) * h);
      if (b - a < 0.005) continue;
      caja(x0, x1, a, b, (k % 2) * 0.025, F, 'liso', tonos[(k * 3) % 7]);
    }
  }
  madera(0.3, 9.95, 5.6, 6.6);
  madera(5.2, 5.75, 0, 5.6);
  madera(5.75, 9.95, 4.65, 5.6);
  madera(5.75, 9.95, 2.35, 3.05);
  madera(7.7, 7.95, 0, 2.35);

  // ---------- Upper windows with blinds ----------
  function persiana(x0, x1, y0, y1){
    for (let y = y0 + 0.14; y < y1 - 0.1; y += 0.115){
      caja(x0 + 0.08, x1 - 0.08, y, y + 0.03, F - 0.04, F, 'liso', GRIS);
    }
  }
  const altas = [
    [0.3, 0.8, 4.15, 5.6], [0.8, 3.95, 4.15, 5.6], [3.95, 4.6, 4.15, 5.6], [4.6, 5.2, 4.15, 5.6],
    [5.75, 6.35, 3.05, 4.65], [6.35, 9.2, 3.05, 4.65], [9.2, 9.95, 3.05, 4.65]
  ];
  for (const v of altas){
    ventana('frente', v[0], v[1], v[2], v[3], F, {vidrio: VID, marco: MARCO, grosor: 0.06});
    persiana(v[0], v[1], v[2], v[3]);
  }

  // ---------- Ground floor: display windows and recessed entrance ----------
  ventana('frente', 0.3, 2.0, 0.08, 2.75, F, {vidrio: VIDOSC, marco: NEGRO});
  ventana('frente', 0.3, 2.0, 2.75, 3.38, F, {vidrio: 0x353c40, marco: NEGRO});
  ventana('frente', 3.6, 5.2, 0.08, 3.38, F, {vidrio: VIDOSC, marco: NEGRO});
  ventana('der', 0.22, 1.45, 0.08, 3.3, 2.0, {vidrio: VIDOSC, marco: NEGRO});
  ventana('izq', 0.22, 1.45, 0.08, 3.3, 3.6, {vidrio: VIDOSC, marco: NEGRO});
  cuad([2.0, 3.39, F], [3.6, 3.39, F], [3.6, 3.39, 1.5], [2.0, 3.39, 1.5], 'liso', 0x3a3633);
  caja(2.0, 3.6, 0, 0.05, 0.1, 1.5, 'concreto', 0x55504c);
  for (let i = 0; i < 7; i++){
    const y = 2.42 + i * 0.14;
    pano('frente', 2.0, 3.6, y, Math.min(3.39, y + 0.14), 1.49, 'liso', tonos[(i * 3) % 7]);
  }
  aviso('frente', 2.15, 3.45, 2.65, 3.1, 1.46, 'Pepa Pombo', {fondo: 0x2f241e, tinta: 0xe8e6e2});
  ventana('frente', 2.06, 2.8, 0.05, 2.4, 1.5, {vidrio: VIDOSC, marco: NEGRO});
  ventana('frente', 2.8, 3.54, 0.05, 2.4, 1.5, {vidrio: VIDOSC, marco: NEGRO});
  caja(2.68, 2.72, 0.85, 1.55, 1.4, 1.5, 'metal', 0xb5b5b2);
  caja(2.88, 2.92, 0.85, 1.55, 1.4, 1.5, 'metal', 0xb5b5b2);
  aviso('frente', 0.55, 1.75, 0.38, 0.6, F - 0.05, 'LA BOHÈME', {fondo: 0x2b3236, tinta: 0xe6e6e6});
  aviso('frente', 3.85, 4.95, 0.38, 0.6, F - 0.05, 'LA BOHÈME', {fondo: 0x2b3236, tinta: 0xe6e6e6});

  // Right-hand shop window
  ventana('frente', 5.75, 7.4, 0.08, 2.35, F, {vidrio: 0x454a48, marco: NEGRO});
  ventana('frente', 7.4, 7.7, 0.08, 2.35, F, {vidrio: VIDOSC, marco: NEGRO, grosor: 0.05});

  // ---------- Black and white striped garage door ----------
  caja(7.95, 9.95, 0, 2.35, 0.08, F, 'metal', 0x18181a);
  for (const y of [0.3, 0.95, 1.6]){
    caja(8.02, 8.92, y, y + 0.35, 0.05, 0.08, 'liso', 0xd9d9d8);
    caja(8.96, 9.88, y, y + 0.35, 0.05, 0.08, 'liso', 0xd9d9d8);
  }
  pano('frente', 8.45, 8.63, 1.62, 1.86, 0.04, 'liso', 0xd2a62c);
  pano('frente', 9.4, 9.57, 1.62, 1.86, 0.04, 'liso', 0xc7a7ae);
  aviso('frente', 8.08, 8.7, 2.04, 2.26, 0.065, '83-46', {fondo: 0x18181a, tinta: 0xeeeeee});

  // ---------- Main logo ----------
  aviso('frente', 5.85, 9.2, 5.05, 5.95, -0.03, 'Pepa Pombo', {fondo: 0x2f241e, tinta: 0xf2f2f0});
  aviso('frente', 9.22, 9.46, 5.12, 5.36, -0.03, '®', {fondo: 0x2f241e, tinta: 0xd8d8d6});
  caja(5.85, 9.46, 5.12, 5.16, -0.025, 0.03, 'liso', 0x2f241e);

  // ---------- Parapet, coping and floodlights ----------
  caja(0, W, 6.6, 7.25, 0, 0.3, 'liso', BLANCO);
  caja(0, 0.2, 6.6, 7.25, 0.3, D, 'liso', LATERAL);
  caja(W - 0.2, W, 6.6, 7.25, 0.3, D, 'liso', LATERAL);
  caja(0.2, W - 0.2, 6.6, 7.25, D - 0.2, D, 'liso', LATERAL);
  caja(0, W, 7.25, 7.31, -0.04, 0.34, 'metal', 0x9b9c9d);
  for (const x of [1.4, 6.5, 8.6]){
    caja(x - 0.02, x + 0.02, 7.1, 7.15, -0.3, 0, 'metal', 0x3a3a3c);
    caja(x - 0.13, x + 0.13, 7.03, 7.17, -0.42, -0.26, 'metal', 0x4a4a4c);
  }

  // ---------- Roof terrace ----------
  techo(0.2, W - 0.2, 0.3, D - 0.2, 6.62, 'concreto', 0x86827c);
  caja(0.3, 5.0, 6.6, 7.15, 0.4, 0.9, 'concreto', 0x77716a);

  // Open steel pergola
  const AC = 0x55595c;
  const px = [3.2, 5.8, 8.6], pz = [4.2, 8.0];
  for (const x of px) for (const z of pz){
    caja(x - 0.05, x + 0.05, 6.6, 9.5, z - 0.05, z + 0.05, 'metal', AC);
  }
  for (const z of pz) caja(3.15, 8.65, 9.5, 9.62, z - 0.05, z + 0.05, 'metal', AC);
  for (const x of px) caja(x - 0.05, x + 0.05, 9.5, 9.62, 4.25, 7.95, 'metal', AC);

  // Glazed rooftop room behind the pergola
  caja(3.2, 8.6, 6.6, 9.0, 8.05, 13, 'liso', 0xb4b5b4);
  rejilla(3.3, 8.5, 6.75, 8.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 8.05, {vidrio: 0x71828a, marco: AC, ny: 2});
  }, {margenX: 0.02, margenY: 0.02});
  rejilla(8.2, 12.8, 6.75, 8.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 3.2, {vidrio: 0x71828a, marco: AC});
    ventana('der', a0, a1, y0, y1, 8.6, {vidrio: 0x71828a, marco: AC});
  }, {margenX: 0.02, margenY: 0.02});
  inclinado(3.2, 8.6, 9.5, 8.0, 9.02, 13, 'vidrio', 0x9aabb0);
  cuad([3.2, 9.0, 8.05], [3.2, 9.5, 8.05], [3.2, 9.02, 13], [3.2, 9.0, 13], 'vidrio', 0x8799a0);
  cuad([8.6, 9.0, 8.05], [8.6, 9.5, 8.05], [8.6, 9.02, 13], [8.6, 9.0, 13], 'vidrio', 0x8799a0);
  pano('frente', 3.2, 8.6, 9.0, 9.5, 8.04, 'vidrio', 0x8799a0);
  for (let i = 0; i <= 4; i++){
    const x = 3.2 + i * 1.33;
    inclinado(x, x + 0.07, 9.53, 8.0, 9.05, 13, 'metal', AC);
  }

  // Rear service volume
  caja(1.2, 3.6, 6.6, 8.6, 15.5, 18.5, 'concreto', 0xaaa8a4);
  caja(1.1, 3.7, 8.6, 8.72, 15.4, 18.6, 'concreto', 0x8d8a86);
  pano('frente', 1.8, 2.7, 6.65, 8.5, 15.48, 'metal', 0x4b4e50);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.6, 9.5, 4.1, 5.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0.05});
  ventana('fondo', 0.9, 4.4, 0.9, 2.5, D, {vidrio: VIDOSC, marco: MARCO, nx: 3});
  ventana('fondo', 7.1, 9.2, 0.9, 2.5, D, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  caja(5.2, 6.3, 0, 2.3, D, D + 0.05, 'metal', 0x3a3c3e);
}

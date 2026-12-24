export const medidas = { ancho: 16.1, fondo: 13.0, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4b5b4, GRIS2 = 0xa3a5a5, JUNTA = 0x7d8081, ROJO = 0xd23a26, ROJO2 = 0xa8323a,
        PIEDRA = 0x5c5e5f, OSC = 0x2b2d30, AMAR = 0xe9a91c, AZUL = 0x263f63, BLANCO = 0xe9e9e6,
        CASETA = 0x9aa0a8, LOSA = 0x8b8c8a, VID = 0x2a343c;
  const bajo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Main volume ----------
  caja(0, 11.1, 0, 2.9, 3.2, 6, 'liso', 0x4a4c4e);
  caja(0, 11.1, 2.9, 7.0, 2.2, 6, 'liso', GRIS2);
  bajo(0, 11.1, 1.6, 3.2, 2.89, 0x55575a);

  // Two-plane metal panel box
  caja(0.9, 9.3, 4.9, 7.1, 1.3, 2.3, 'liso', GRIS);
  caja(0.9, 9.3, 2.9, 4.9, 1.6, 2.3, 'liso', GRIS2);
  bajo(0.9, 9.3, 1.3, 1.6, 4.89, 0x6d7072);
  for (let i = 1; i < 7; i++) {
    const x = 0.9 + i * 1.2;
    pano('frente', x - 0.015, x + 0.015, 4.9, 7.1, 1.285, 'liso', JUNTA);
    pano('frente', x - 0.015, x + 0.015, 2.9, 4.9, 1.585, 'liso', JUNTA);
  }
  for (const y of [5.45, 6.0, 6.55]) pano('frente', 0.9, 9.3, y - 0.012, y + 0.012, 1.283, 'liso', JUNTA);
  for (const y of [3.55, 4.2]) pano('frente', 0.9, 9.3, y - 0.012, y + 0.012, 1.583, 'liso', JUNTA);
  caja(0.9, 9.3, 7.1, 7.16, 1.27, 1.45, 'metal', 0x6f7274);

  // Left bay: red band above recessed louvres
  caja(0, 0.9, 6.4, 7.1, 1.4, 2.3, 'liso', ROJO);
  bajo(0, 0.9, 1.4, 2.2, 6.39, 0x8a2a20);
  pano('frente', 0, 0.9, 3.4, 6.4, 2.18, 'liso', OSC);
  ventana('frente', 0.05, 0.85, 4.8, 5.7, 2.17, {vidrio: VID, marco: 0x55595c, ny: 2});
  caja(0, 0.9, 5.8, 6.0, 1.8, 2.2, 'liso', LOSA);
  caja(0, 0.9, 2.9, 3.4, 1.6, 2.2, 'liso', BLANCO);

  // Red portal
  caja(9.3, 11.0, 6.5, 7.2, 1.2, 2.3, 'liso', ROJO);
  caja(10.2, 11.0, 0, 6.5, 1.2, 3.2, 'liso', ROJO);
  bajo(9.3, 10.2, 1.2, 2.2, 6.49, 0x8f2b20);
  pano('frente', 9.3, 10.2, 2.9, 6.5, 2.18, 'liso', OSC);
  ventana('frente', 9.35, 10.15, 4.75, 5.6, 2.17, {vidrio: VID, marco: 0x55595c, ny: 2});
  caja(9.3, 10.2, 5.7, 5.9, 1.7, 2.2, 'liso', LOSA);
  caja(9.3, 10.2, 4.4, 4.65, 1.7, 2.2, 'liso', LOSA);
  caja(9.3, 10.2, 2.9, 3.4, 1.6, 2.2, 'liso', BLANCO);

  // Dark stone end block
  caja(11.0, 12.6, 0, 7.1, 1.6, 6, 'concreto', PIEDRA);
  for (let i = 1; i < 14; i++) {
    const y = i * 0.5;
    pano('frente', 11.0, 12.6, y - 0.012, y + 0.012, 1.585, 'liso', 0x424446);
    pano('der', 1.6, 6, y - 0.012, y + 0.012, 12.615, 'liso', 0x424446);
  }

  // Ground floor: recessed dark shopfront and columns
  for (let i = 0; i < 6; i++) {
    const x = 0.15 + i * 1.67;
    ventana('frente', x, x + 1.55, 0.1, 2.65, 3.2, {vidrio: 0x1d2429, marco: 0x4c5053, nx: 2, ny: 2});
  }
  for (const x of [2.7, 5.2, 7.7]) caja(x, x + 0.35, 0, 2.9, 1.75, 2.1, 'concreto', 0xb9bab7);
  caja(0, 0.25, 0, 2.9, 1.75, 3.2, 'concreto', 0xb9bab7);
  baranda('frente', 1.6, 10.2, 0, 1.9, {alto: 1.1, color: 0xc9cccd, cada: 0.2});

  // ---------- Round Metro sign ----------
  const N = 32;
  const disco = (cx, cy, r, z, c) => {
    const p = k => [cx + r * Math.cos(2 * Math.PI * k / N), cy + r * Math.sin(2 * Math.PI * k / N), z];
    for (let k = 0; k < N; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', c);
  };
  const canto = (cx, cy, r, z0, z1, c) => {
    for (let k = 0; k < N; k++) {
      const a = 2 * Math.PI * k / N, b = 2 * Math.PI * (k + 1) / N;
      const xa = cx + r * Math.cos(a), ya = cy + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), yb = cy + r * Math.sin(b);
      cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', c);
    }
  };
  canto(5.4, 5.2, 1.8, 1.1, 1.6, 0xdcdcd8);
  disco(5.4, 5.2, 1.8, 1.1, 0xf4f4f0);
  disco(5.4, 5.2, 1.62, 1.08, 0xf3bd1d);
  canto(6.5, 6.42, 0.36, 1.05, 1.3, 0xdcdcd8);
  disco(6.5, 6.42, 0.36, 1.05, 0xf4f4f0);
  disco(6.5, 6.42, 0.22, 1.03, 0xd0282e);
  aviso('frente', 3.98, 6.82, 4.95, 5.75, 1.06, 'Metro', {fondo: 0xf3bd1d, tinta: 0xd0282e});
  aviso('frente', 4.75, 6.35, 4.05, 4.4, 1.06, 'cencosud', {fondo: 0xf3bd1d, tinta: 0xd8661f});

  // ---------- Blue / yellow canopy ----------
  caja(0, 0.7, 3.7, 4.5, -1.2, 1.6, 'liso', AZUL);
  caja(0.7, 5.55, 3.7, 4.5, -1.2, 1.6, 'liso', AMAR);
  caja(0, 0.9, 3.7, 4.4, 1.6, 2.2, 'liso', AZUL);
  bajo(0, 5.55, -1.2, 1.6, 3.69, 0xc9c6bb);
  cuad([0.7, 3.7, -1.215], [1.15, 3.7, -1.215], [0.7, 4.5, -1.215], [0.7, 4.5, -1.215], 'liso', AZUL);
  aviso('frente', 3.6, 5.3, 3.95, 4.25, -1.22, 'Gas Natural', {fondo: AMAR, tinta: 0x2a2418});
  caja(0.05, 0.4, 0, 3.7, -0.3, 0.3, 'liso', AMAR);
  caja(0.4, 1.05, 0, 3.7, -0.15, 0.15, 'liso', AZUL);
  caja(1.05, 1.5, 0, 3.7, -0.3, 0.3, 'liso', AMAR);

  // ---------- Red canopy and booths ----------
  caja(8.7, 15.15, 3.8, 4.6, -1.2, 1.2, 'liso', ROJO2);
  caja(11.0, 12.6, 3.8, 4.6, 1.2, 1.6, 'liso', ROJO2);
  bajo(8.7, 15.15, -1.2, 1.2, 3.79, 0xb9b5b0);
  caja(8.7, 15.15, 4.6, 4.66, -1.23, 1.2, 'metal', 0x8a3a3e);
  for (let i = 1; i < 6; i++) {
    const x = 8.7 + i * 1.075;
    pano('frente', x - 0.012, x + 0.012, 3.8, 4.6, -1.215, 'liso', 0x86282f);
  }
  for (const x of [11.9, 14.3]) caja(x, x + 0.32, 0, 3.8, 0.2, 0.52, 'metal', 0x71777d);
  caja(11.4, 12.6, 0, 2.6, 0, 1.3, 'liso', CASETA);
  caja(13.8, 15.1, 0, 2.6, 0, 1.3, 'liso', CASETA);
  ventana('frente', 13.95, 14.55, 1.0, 2.1, 0, {vidrio: VID, marco: 0x5f656b});
  ventana('der', 0.3, 1.0, 1.0, 2.1, 15.1, {vidrio: VID, marco: 0x5f656b});

  // Low annex with red fascia
  caja(12.6, 15.8, 0, 3.0, 3.6, 7.0, 'liso', 0xb3b7ba);
  caja(12.6, 15.85, 2.35, 3.1, 3.5, 7.05, 'liso', ROJO);
  ventana('frente', 12.8, 13.7, 0.05, 2.2, 3.6, {vidrio: VID, marco: 0x4b5054});
  ventana('frente', 14.0, 15.6, 0.9, 2.2, 3.6, {vidrio: VID, marco: 0x4b5054, nx: 2});
  ventana('der', 4.2, 6.4, 0.9, 2.2, 15.8, {vidrio: VID, marco: 0x4b5054, nx: 3});
  techo(12.7, 15.75, 3.6, 6.95, 3.11, 'concreto', 0x8d8e8c);

  // ---------- Rear wing and right facade ----------
  caja(11.1, 12.0, 0, 2.9, 6, 13, 'liso', 0x3b3e41);
  caja(11.1, 12.3, 2.9, 7.0, 6, 13, 'liso', 0x45494d);
  bajo(12.0, 12.8, 6, 13, 2.89, 0x55575a);
  caja(12.3, 13.0, 6.4, 7.2, 6, 13, 'liso', ROJO);
  bajo(12.3, 13.0, 6, 13, 6.39, 0x8f2b20);
  caja(12.0, 13.0, 0, 6.4, 6, 7.1, 'liso', ROJO);
  caja(12.0, 13.0, 0, 6.4, 12.6, 13, 'liso', ROJO);
  caja(12.3, 12.8, 2.9, 3.6, 7.1, 12.6, 'liso', BLANCO);
  caja(12.3, 12.7, 5.0, 5.2, 7.1, 12.6, 'liso', LOSA);
  for (let i = 0; i < 4; i++) {
    const z = 7.2 + i * 1.35;
    ventana('der', z, z + 1.25, 3.7, 4.9, 12.3, {vidrio: VID, marco: 0x5a5f63, nx: 2});
    ventana('der', z, z + 1.25, 5.3, 6.3, 12.3, {vidrio: VID, marco: 0x5a5f63, nx: 2});
    ventana('der', z, z + 1.25, 0.1, 2.7, 12.0, {vidrio: 0x1d2429, marco: 0x4c5053, nx: 2, ny: 2});
  }
  caja(12.3, 12.75, 3.6, 5.0, 10.9, 12.2, 'liso', AMAR);
  for (const z of [8.8, 10.7]) caja(12.4, 12.7, 0, 2.9, z, z + 0.3, 'liso', AZUL);

  // ---------- Left side ----------
  pano('izq', 2.2, 6, 6.4, 7.0, -0.0 + 0.0, 'liso', ROJO);
  for (let i = 1; i < 4; i++) {
    const z = 2.2 + i * 0.95;
    caja(0, 0.03, 2.9, 6.4, z - 0.015, z + 0.015, 'liso', JUNTA);
  }
  ventana('izq', 3.6, 5.6, 4.6, 5.6, 0.07, {vidrio: VID, marco: 0x5a5f63, nx: 3});

  // ---------- Back ----------
  rejilla(0.4, 10.8, 4.5, 5.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 6, {vidrio: VID, marco: 0x5a5f63, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});
  pano('fondo', 4.2, 6.6, 0, 2.6, 6.02, 'metal', 0x7b8083);
  pano('fondo', 8.6, 9.6, 0, 2.2, 6.02, 'metal', 0x54585b);
  pano('fondo', 0, 11.1, 2.8, 2.95, 6.02, 'liso', JUNTA);
  ventana('fondo', 11.3, 12.1, 4.5, 5.6, 13, {vidrio: VID, marco: 0x5a5f63});
  for (const z of [7.8, 9.8, 11.8]) {
    ventana('izq', z - 0.6, z + 0.6, 4.5, 5.5, 11.1, {vidrio: VID, marco: 0x5a5f63, nx: 2});
  }

  // ---------- Roof ----------
  techo(0.15, 11.0, 2.3, 5.85, 7.02, 'concreto', 0x8f908e);
  techo(11.25, 12.3, 6, 12.85, 7.02, 'concreto', 0x8f908e);
  caja(0, 11.0, 7.0, 7.18, 5.85, 6, 'liso', GRIS2);
  caja(0, 0.15, 7.0, 7.18, 2.3, 5.85, 'liso', GRIS2);
  caja(11.1, 11.25, 7.0, 7.18, 6, 13, 'liso', GRIS2);
  caja(11.25, 12.3, 7.0, 7.18, 12.85, 13, 'liso', GRIS2);
  caja(2.2, 3.6, 7.0, 7.65, 4.1, 5.2, 'metal', 0xa0a4a6);
  caja(6.4, 7.8, 7.0, 7.65, 4.1, 5.2, 'metal', 0xa0a4a6);
  caja(9.75, 9.79, 7.2, 8.4, 1.8, 1.84, 'metal', 0x55595c);
  caja(5.35, 5.5, 7.1, 7.26, 1.32, 1.5, 'metal', 0x2f3234);
}

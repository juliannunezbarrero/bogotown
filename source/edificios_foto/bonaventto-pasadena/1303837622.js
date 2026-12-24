export const medidas = { ancho: 10.3, fondo: 24.2, alto: 7.12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xdcc48f, CREMA2 = 0xd0b680, ZOCALO = 0x8f4a3a, TEJA = 0xa5483a, TEJA2 = 0x8e5a40,
        CAFE = 0x3b2a22, NEGRO = 0x24211f, VID = 0x2c363b, REJA = 0x5a3022, PISO = 0x9a9186, BLANCO = 0xe4dfd2;

  // tiled slope: base sheet plus raised tile ridges
  function tejado(x0, x1, y0, z0, y1, z1, paso, color){
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', color);
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', color);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', color);
    }
  }

  // ---------- main volumes ----------
  caja(0, 10.2, 0, 0.06, 0.12, 13.4, 'concreto', PISO);          // patio floor
  caja(0, 3.3, 0, 3.1, 0.12, 1.2, 'liso', CREMA);                // front room, ground floor
  caja(0, 4.6, 0, 5.4, 1.1, 13.4, 'liso', CREMA);                // left wing, two storeys
  caja(4.6, 10.2, 0, 5.6, 6.5, 13.4, 'liso', CREMA);             // recessed right wing
  caja(0, 2.8, 0, 3.0, 13.4, 24.0, 'liso', CREMA2);              // narrow rear strip
  caja(0, 2.8, 3.0, 3.15, 13.4, 24.0, 'concreto', 0x9b8f80);

  // gables
  cuad([4.6, 5.4, 1.1], [4.6, 5.4, 13.4], [4.6, 6.98, 8.1], [4.6, 6.98, 7.9], 'liso', CREMA);
  cuad([0.02, 5.4, 1.1], [0.02, 5.4, 13.4], [0.02, 6.98, 8.1], [0.02, 6.98, 7.9], 'liso', CREMA);
  cuad([10.18, 5.6, 6.5], [10.18, 5.6, 13.4], [10.18, 6.58, 10.1], [10.18, 6.58, 9.9], 'liso', CREMA);

  // tiled roofs
  tejado(0, 4.75, 5.32, 0.55, 7.0, 8.0, 0.3, TEJA2);
  tejado(0, 4.75, 5.36, 13.48, 7.0, 8.0, 0.3, TEJA2);
  tejado(4.6, 10.25, 5.5, 6.1, 6.6, 10.0, 0.3, TEJA2);
  tejado(4.6, 10.25, 5.56, 13.48, 6.6, 10.0, 0.3, TEJA2);
  // eaves
  caja(0, 4.7, 5.22, 5.36, 0.6, 1.15, 'liso', CAFE);
  caja(4.6, 10.2, 5.42, 5.56, 6.15, 6.55, 'liso', CAFE);
  // dark verge along the large side wall
  cuad([4.76, 5.17, 0.55], [4.76, 5.33, 0.55], [4.76, 7.0, 8.0], [4.76, 6.84, 8.0], 'liso', CAFE);
  cuad([4.76, 5.21, 13.48], [4.76, 5.37, 13.48], [4.76, 7.0, 8.0], [4.76, 6.84, 8.0], 'liso', CAFE);

  // ---------- street wall ----------
  caja(3.3, 3.75, 0, 3.1, 0.12, 0.4, 'liso', CREMA);
  caja(7.15, 8.3, 0, 3.1, 0.12, 0.4, 'liso', CREMA);
  caja(9.45, 10.2, 0, 3.1, 0.12, 0.4, 'liso', CREMA);
  caja(3.75, 7.15, 2.6, 3.1, 0.12, 0.4, 'liso', CREMA);
  caja(8.3, 9.45, 2.6, 3.1, 0.12, 0.4, 'liso', CREMA);
  // reddish plinth
  caja(0, 3.75, 0, 0.32, 0.06, 0.14, 'liso', ZOCALO);
  caja(7.15, 8.3, 0, 0.32, 0.06, 0.14, 'liso', ZOCALO);
  caja(9.45, 10.2, 0, 0.32, 0.06, 0.14, 'liso', ZOCALO);

  // red tiled canopy along the whole front
  tejado(0, 10.25, 2.72, -0.5, 3.14, 0.16, 0.22, TEJA);
  caja(0, 10.2, 2.62, 2.72, -0.42, 0.14, 'liso', 0xc9ae7c);
  caja(0, 10.2, 3.08, 3.17, 0.12, 0.4, 'liso', TEJA);

  // spiked railing above the wall
  baranda('frente', 0.05, 10.15, 3.16, 0.3, {alto: 0.65, color: NEGRO, cada: 0.16});
  for (let i = 0; i < 50; i++){
    const x = 0.1 + i * 0.2;
    cuad([x, 3.76, 0.3], [x + 0.03, 3.76, 0.3], [x + 0.13, 4.02, 0.14], [x + 0.1, 4.02, 0.14], 'metal', NEGRO);
    cuad([x + 0.1, 3.76, 0.3], [x + 0.13, 3.76, 0.3], [x + 0.03, 4.02, 0.42], [x, 4.02, 0.42], 'metal', NEGRO);
  }

  // ground floor window with grille
  ventana('frente', 1.0, 2.5, 1.2, 2.45, 0.12, {vidrio: VID, marco: REJA, nx: 2, ny: 1});
  caja(0.92, 2.58, 1.1, 1.2, 0.0, 0.14, 'liso', CREMA2);
  for (let i = 0; i <= 10; i++){
    const x = 1.0 + i * 0.147;
    caja(x, x + 0.03, 1.18, 2.47, 0.0, 0.03, 'metal', REJA);
  }
  for (let j = 0; j < 4; j++) caja(0.98, 2.52, 1.2 + j * 0.41, 1.23 + j * 0.41, 0.0, 0.12, 'metal', REJA);

  // garage gate, open bars
  caja(3.75, 3.87, 0, 2.6, 0.2, 0.32, 'metal', CAFE);
  caja(7.03, 7.15, 0, 2.6, 0.2, 0.32, 'metal', CAFE);
  caja(5.4, 5.5, 0, 2.6, 0.2, 0.32, 'metal', CAFE);
  caja(3.75, 7.15, 2.45, 2.6, 0.2, 0.32, 'metal', CAFE);
  caja(3.75, 7.15, 0.06, 0.42, 0.22, 0.3, 'metal', CAFE);
  caja(3.75, 7.15, 1.28, 1.36, 0.22, 0.3, 'metal', CAFE);
  for (let i = 1; i < 22; i++){
    const x = 3.8 + i * 0.15;
    caja(x, x + 0.03, 0.4, 2.47, 0.24, 0.27, 'metal', CAFE);
  }

  // pedestrian door: dark metal and glass
  caja(8.3, 9.45, 0, 2.6, 0.28, 0.36, 'metal', CAFE);
  ventana('frente', 8.42, 8.84, 0.5, 2.45, 0.28, {vidrio: VID, marco: CAFE, nx: 1, ny: 3});
  ventana('frente', 8.9, 9.33, 0.5, 2.45, 0.28, {vidrio: VID, marco: CAFE, nx: 1, ny: 3});
  for (let i = 0; i < 7; i++){
    const x = 8.42 + i * 0.145;
    caja(x, x + 0.025, 0.2, 2.5, 0.2, 0.29, 'metal', CAFE);
  }
  // plaque and small meter box
  caja(7.6, 7.88, 1.75, 2.0, 0.08, 0.13, 'liso', 0x5b4a3c);
  caja(9.7, 9.95, 1.3, 1.6, 0.08, 0.13, 'metal', 0x8a8275);

  // ---------- upper floor, left wing ----------
  caja(0, 1.75, 3.1, 5.3, 1.04, 1.12, 'liso', BLANCO);
  ventana('frente', 0.35, 1.45, 3.75, 4.95, 1.04, {vidrio: VID, marco: CAFE, nx: 3, ny: 2});
  // dark projecting bay
  caja(1.75, 4.6, 3.1, 5.24, 0.7, 1.12, 'liso', CAFE);
  ventana('frente', 1.88, 4.48, 3.9, 5.08, 0.7, {vidrio: VID, marco: NEGRO, nx: 6, ny: 2});
  ventana('der', 0.76, 1.06, 3.9, 5.08, 4.6, {vidrio: VID, marco: NEGRO, grosor: 0.04, saliente: 0.04});
  for (let i = 0; i < 15; i++){
    const x = 1.85 + i * 0.187;
    caja(x, x + 0.04, 3.2, 3.8, 0.66, 0.71, 'liso', NEGRO);
  }

  // big blank side wall: just a vent
  caja(4.58, 4.65, 4.55, 4.8, 4.6, 4.95, 'liso', 0x4b4038);
  // patio-side ground window and door
  ventana('der', 2.2, 3.8, 1.0, 2.3, 4.6, {vidrio: VID, marco: REJA, nx: 3, ny: 1});
  caja(4.58, 4.66, 0.05, 2.2, 4.7, 5.6, 'liso', 0x5a3a28);

  // ---------- recessed right wing ----------
  caja(4.6, 10.2, 2.75, 2.92, 6.3, 6.52, 'liso', CREMA2);
  tejado(4.65, 10.2, 2.78, 5.8, 3.12, 6.5, 0.24, TEJA);
  ventana('frente', 6.6, 9.1, 3.75, 5.05, 6.5, {vidrio: VID, marco: REJA, nx: 4, ny: 2});
  caja(6.5, 9.2, 3.63, 3.74, 6.36, 6.52, 'liso', CREMA2);
  ventana('frente', 7.1, 9.4, 0.9, 2.35, 6.5, {vidrio: VID, marco: REJA, nx: 4, ny: 2});
  for (let i = 0; i <= 14; i++){
    const u = 6.6 + i * 0.176, g = 7.1 + i * 0.162;
    caja(u, u + 0.025, 3.72, 5.07, 6.4, 6.43, 'metal', REJA);
    caja(g, g + 0.025, 0.88, 2.37, 6.4, 6.43, 'metal', REJA);
  }
  for (let j = 0; j < 3; j++){
    caja(6.6, 9.1, 3.78 + j * 0.6, 3.81 + j * 0.6, 6.4, 6.5, 'metal', REJA);
    caja(7.1, 9.4, 0.95 + j * 0.65, 0.98 + j * 0.65, 6.4, 6.5, 'metal', REJA);
  }
  // house entrance
  caja(5.3, 6.3, 0.05, 2.25, 6.44, 6.52, 'liso', 0x5a3a28);

  // low patio boundary with railing
  caja(10.05, 10.2, 0, 1.0, 0.4, 6.5, 'liso', CREMA2);
  baranda('der', 0.42, 6.48, 1.0, 10.12, {alto: 1.3, color: 0x6e7580, cada: 0.18});

  // ---------- back ----------
  ventana('fondo', 3.3, 4.3, 3.8, 4.9, 13.4, {vidrio: VID, marco: CAFE, nx: 2});
  ventana('fondo', 5.4, 7.0, 3.8, 4.9, 13.4, {vidrio: VID, marco: CAFE, nx: 3});
  ventana('fondo', 8.0, 9.4, 3.8, 4.9, 13.4, {vidrio: VID, marco: CAFE, nx: 2});
  ventana('fondo', 5.4, 7.0, 1.0, 2.2, 13.4, {vidrio: VID, marco: CAFE, nx: 3});
  caja(8.2, 9.2, 0, 2.2, 13.38, 13.46, 'liso', 0x5a3a28);
  ventana('fondo', 0.8, 2.0, 1.1, 2.2, 24.0, {vidrio: VID, marco: CAFE, nx: 2});
  for (let i = 0; i < 3; i++){
    const z = 15 + i * 3;
    ventana('der', z, z + 1.4, 1.0, 2.2, 2.8, {vidrio: VID, marco: CAFE, nx: 2, saliente: 0.04});
  }
}

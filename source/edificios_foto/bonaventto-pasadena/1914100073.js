export const medidas = { ancho: 13.5, fondo: 22.3, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, SOMBRA = 0xcfcdc6, VERDE = 0x1f7d40, VERDE2 = 0x17632f;
  const LADRILLO = 0x9c6248, VIDRIO = 0x3c4a50, MADERA = 0x5a3b28;
  const TEJAS = [0xb0704f, 0xa56245, 0xbb7d5a, 0x98593f, 0xb57652];

  // Clay tile slope: base plane plus raised half-round ribs
  function tejado(x0, x1, y0, z0, y1, z1){
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', 0x8a4f38);
    const n = Math.round((x1 - x0) / 0.27), w = (x1 - x0) / n, h = 0.08;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, b = a + w * 0.45, c = a + w * 0.9;
      const col = TEJAS[(i * 7 + (i % 3)) % 5];
      cuad([a, y0, z0], [b, y0 + h, z0], [b, y1 + h, z1], [a, y1, z1], 'liso', col);
      cuad([b, y0 + h, z0], [c, y0, z0], [c, y1, z1], [b, y1 + h, z1], 'liso', col);
    }
  }
  // Vertical bars plus rails for a window grille
  function reja(a0, a1, y0, y1, z, paso, color){
    const n = Math.round((a1 - a0) / paso);
    for (let i = 0; i <= n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.015, x + 0.015, y0, y1, z - 0.1, z, 'metal', color);
    }
    for (const y of [y0, (y0 + y1) / 2, y1])
      caja(a0, a1, y - 0.02, y + 0.02, z - 0.11, z, 'metal', color);
  }

  // ---------- Volumes ----------
  caja(0, 13.5, 0, 2.9, 4, 21.5, 'liso', BLANCO);          // ground floor
  caja(9.3, 13.5, 0, 2.9, 1.6, 4, 'liso', BLANCO);         // projecting right wing
  caja(1.5, 10.8, 2.9, 5.9, 7.5, 17, 'liso', BLANCO);      // set-back upper floor
  caja(0, 9.3, 2.9, 4.1, 7.3, 7.5, 'liso', BLANCO);
  caja(9.3, 13.5, 2.9, 4.35, 7.3, 7.5, 'liso', BLANCO);

  // ---------- Lower tiled roofs ----------
  tejado(0, 9.3, 2.9, 3.4, 4.12, 7.5);
  caja(0, 9.3, 2.68, 2.88, 3.4, 4, 'liso', BLANCO);
  cuad([0.01, 2.88, 3.4], [0.01, 2.88, 7.4], [0.01, 4.1, 7.4], [0.01, 2.9, 3.42], 'liso', BLANCO);
  tejado(9.15, 13.5, 2.95, 1.1, 4.37, 7.5);
  caja(9.15, 13.5, 2.72, 2.93, 1.1, 1.65, 'liso', BLANCO);
  cuad([9.28, 2.7, 1.12], [9.28, 2.7, 7.4], [9.28, 4.33, 7.4], [9.28, 2.94, 1.12], 'liso', BLANCO);
  cuad([13.49, 2.7, 1.12], [13.49, 2.7, 7.4], [13.49, 4.33, 7.4], [13.49, 2.94, 1.12], 'liso', BLANCO);
  // White bargeboard along the visible rake
  cuad([9.14, 2.72, 1.1], [9.14, 4.14, 7.5], [9.14, 4.4, 7.5], [9.14, 2.98, 1.1], 'liso', 0xf3f2ee);

  // ---------- Upper tiled gable roof ----------
  tejado(1.35, 10.8, 5.8, 6.95, 7.2, 12.25);
  tejado(1.35, 10.8, 5.8, 17.5, 7.2, 12.25);
  caja(1.35, 10.8, 5.62, 5.79, 6.95, 7.55, 'liso', SOMBRA);
  caja(1.35, 10.8, 5.62, 5.79, 16.95, 17.5, 'liso', SOMBRA);
  caja(1.35, 10.8, 7.14, 7.34, 12.12, 12.38, 'liso', 0xa56245);
  for (const x of [1.49, 10.79])
    cuad([x, 5.75, 7.0], [x, 5.75, 17.45], [x, 7.19, 12.27], [x, 7.19, 12.23], 'ladrillo', LADRILLO);
  pano('izq', 7.5, 17, 2.9, 5.8, 1.48, 'ladrillo', LADRILLO);

  // White chimney with tiled cap
  caja(10.8, 11.6, 2.9, 7.0, 8, 8.8, 'liso', 0xf0efeb);
  caja(10.7, 11.7, 7.0, 7.12, 7.9, 8.9, 'liso', SOMBRA);
  caja(10.95, 11.45, 7.12, 7.3, 8.15, 8.65, 'liso', 0x55504a);
  caja(10.7, 11.7, 7.3, 7.42, 7.9, 8.9, 'liso', 0xa56245);

  // ---------- Upper front windows with white grilles ----------
  for (const [a, b, n] of [[2.1, 5.6, 4], [6.3, 10.2, 5]]){
    ventana('frente', a, b, 4.3, 5.4, 7.5, {vidrio: VIDRIO, marco: 0xf2f2ee, nx: n, ny: 1});
    reja(a, b, 4.3, 5.4, 7.45, 0.18, 0xf4f4f0);
    caja(a - 0.1, b + 0.1, 4.18, 4.28, 7.36, 7.5, 'liso', 0xf2f2ee);
  }

  // ---------- Ground-floor facade behind the garden ----------
  ventana('frente', 0.6, 4.2, 0.7, 2.45, 4, {vidrio: 0x53686a, marco: 0xe4e4de, nx: 5, ny: 1});
  reja(0.6, 4.2, 0.7, 2.45, 3.95, 0.2, 0x2d6b45);
  caja(0.5, 4.3, 0.58, 0.68, 3.84, 4, 'liso', SOMBRA);
  // Entrance
  caja(4.85, 6.05, 0, 0.12, 3.5, 4, 'concreto', 0x9a958c);
  caja(4.85, 6.05, 0.12, 2.4, 3.93, 4, 'liso', 0xf2f2ee);
  caja(4.97, 5.93, 0.12, 2.3, 3.88, 3.95, 'liso', MADERA);
  ventana('frente', 5.2, 5.7, 1.35, 2.1, 3.88, {vidrio: VIDRIO, marco: MADERA, grosor: 0.05});
  ventana('frente', 6.5, 8.9, 0.5, 2.45, 4, {vidrio: VIDRIO, marco: 0xe4e4de, nx: 3, ny: 2});
  // Right wing
  ventana('frente', 9.9, 12.9, 0.6, 2.4, 1.6, {vidrio: VIDRIO, marco: 0xe4e4de, nx: 4, ny: 1});
  reja(9.9, 12.9, 0.6, 2.4, 1.55, 0.2, 0xf0f0ec);
  caja(9.8, 13.0, 0.48, 0.58, 1.45, 1.6, 'liso', SOMBRA);
  ventana('izq', 2.2, 3.4, 0.9, 2.3, 9.3, {vidrio: VIDRIO, marco: 0xe4e4de, nx: 2, ny: 1});

  // ---------- Front garden and side walls ----------
  caja(0.15, 9.3, 0, 0.06, 0.2, 4, 'liso', 0x5d7a3c);
  caja(9.3, 13.35, 0, 0.06, 0.2, 1.6, 'liso', 0x5d7a3c);
  caja(4.85, 6.05, 0.06, 0.09, 0.2, 3.5, 'concreto', 0xa39d92);
  caja(0, 0.15, 0, 2.5, 0, 4, 'liso', BLANCO);
  caja(13.35, 13.5, 0, 2.5, 0, 1.6, 'liso', BLANCO);

  // ---------- Green street fence ----------
  caja(0, 4.8, 0, 0.35, 0, 0.2, 'liso', BLANCO);
  caja(6.1, 13.5, 0, 0.35, 0, 0.2, 'liso', BLANCO);
  for (const x of [0.02, 2.4, 4.78, 6.08, 8.5, 10.95, 13.38])
    caja(x, x + 0.1, 0, 2.75, 0.03, 0.15, 'metal', VERDE2);
  for (let i = 1; i < 60; i++){
    const x = i * 0.225;
    caja(x - 0.022, x + 0.022, 0.1, 2.72, 0.06, 0.11, 'metal', VERDE);
  }
  for (const y of [0.42, 0.98, 1.54, 2.1, 2.66])
    caja(0.02, 13.48, y, y + 0.07, 0.04, 0.13, 'metal', VERDE);
  caja(4.9, 6.08, 0.1, 0.2, 0.03, 0.14, 'metal', VERDE2);
  caja(5.8, 5.95, 1.15, 1.4, 0.0, 0.14, 'metal', 0x2b2f2c);

  // Dark translucent canopy between the fence and the house
  cuad([4.4, 2.76, 0.05], [9.2, 2.76, 0.05], [9.2, 2.84, 3.5], [4.4, 2.84, 3.5], 'liso', 0x5b6063);
  caja(4.4, 9.2, 2.7, 2.78, 0.03, 0.12, 'metal', 0x4a4f52);
  for (let i = 0; i < 5; i++){
    const x = 4.4 + i * 1.185;
    caja(x, x + 0.06, 2.68, 2.75, 0.05, 3.5, 'metal', VERDE2);
  }

  // ---------- Rear roof terrace, back and sides ----------
  techo(0, 13.5, 17, 21.5, 2.92, 'concreto', 0x9b8f84);
  techo(0, 1.5, 7.5, 17, 2.92, 'concreto', 0x9b8f84);
  techo(10.8, 13.5, 7.5, 17, 2.92, 'concreto', 0x9b8f84);
  caja(0, 13.5, 2.9, 3.5, 21.35, 21.5, 'liso', BLANCO);
  caja(0, 0.15, 2.9, 3.5, 7.5, 21.35, 'liso', BLANCO);
  caja(13.35, 13.5, 2.9, 3.5, 7.5, 21.35, 'liso', BLANCO);
  for (const a of [2.3, 5.2, 8.1])
    ventana('fondo', a, a + 1.8, 4.1, 5.3, 17, {vidrio: VIDRIO, marco: 0xf2f2ee, nx: 2, ny: 1});
  ventana('fondo', 1.2, 3.4, 0.9, 2.3, 21.5, {vidrio: VIDRIO, marco: 0xf2f2ee, nx: 2, ny: 1});
  ventana('fondo', 8.6, 11.6, 0.9, 2.3, 21.5, {vidrio: VIDRIO, marco: 0xf2f2ee, nx: 3, ny: 1});
  caja(5.4, 6.4, 0, 2.2, 21.5, 21.56, 'liso', MADERA);
  ventana('der', 11.5, 13, 4.1, 5.3, 10.8, {vidrio: VIDRIO, marco: 0xf2f2ee, nx: 2, ny: 1});
}

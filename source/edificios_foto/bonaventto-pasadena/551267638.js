export const medidas = { ancho: 9.0, fondo: 27.2, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e3, BLANCO2 = 0xdedcd5, REJA = 0xf1f1ef, GRIS = 0x85847f, GRIS2 = 0x6d6c68;
  const TEJA = 0xb0664a, TEJA2 = 0x8a4a36, MADERA = 0x4a2a20, VID = 0x39434a, OSC = 0x2c2b2a;

  // corrugated / barrel-tile slope running from (yA,zA) to (yB,zB)
  function onda(x0, x1, yA, zA, yB, zB, paso, amp, mat, c1, c2){
    const n = Math.max(2, Math.round((x1 - x0) / paso) * 2);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, b = x0 + (i + 1) * w;
      const ha = i % 2 ? amp : 0, hb = i % 2 ? 0 : amp;
      cuad([a, yA + ha, zA], [b, yA + hb, zA], [b, yB + hb, zB], [a, yB + ha, zB], mat, i % 2 ? c2 : c1);
    }
  }
  // two-sided clay tile coping with visible tile ends
  function coping(x0, x1, y, zF, zM, zB, alza){
    onda(x0, x1, y, zF, y + alza, zM, 0.24, 0.08, 'liso', TEJA, TEJA2);
    onda(x0, x1, y + alza, zM, y, zB, 0.24, 0.08, 'liso', TEJA, TEJA2);
    const n = Math.round((x1 - x0) / 0.24), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w;
      caja(a + w * 0.25, a + w * 0.75, y - 0.03, y + 0.05, zF, zF + 0.12, 'liso', i % 3 ? TEJA : 0xc27a58);
    }
    for (const x of [x0, x1])
      cuad([x, y, zF], [x, y + alza, zM], [x, y + alza, zM + 0.01], [x, y, zB], 'liso', TEJA2);
  }

  // ---------- main two-storey house ----------
  caja(0, 9, 0, 5.5, 5.6, 15, 'liso', BLANCO);
  pano('frente', 0, 4.6, 3.2, 5.45, 5.59, 'liso', BLANCO2);
  for (const x of [0, 9])
    cuad([x, 5.5, 5.6], [x, 7.2, 10], [x, 7.2, 10.02], [x, 5.5, 15], 'liso', BLANCO2);

  // main fibre-cement roof
  onda(0, 4.6, 5.58, 5.15, 7.2, 10, 0.24, 0.06, 'concreto', GRIS, GRIS2);
  onda(4.6, 9, 5.58, 5.42, 7.2, 10, 0.24, 0.06, 'concreto', GRIS, GRIS2);
  onda(0, 9, 7.2, 10, 5.5, 15.2, 0.24, 0.06, 'concreto', GRIS, GRIS2);
  caja(0, 9, 7.14, 7.3, 9.88, 10.12, 'concreto', GRIS2);
  // eaves
  caja(0, 4.6, 5.4, 5.58, 5.17, 5.62, 'liso', BLANCO);
  pano('frente', 0, 4.6, 5.52, 5.58, 5.16, 'liso', 0x7a5a50);
  caja(4.6, 9, 5.42, 5.58, 5.44, 5.62, 'liso', REJA);
  caja(4.57, 4.65, 3.1, 5.42, 5.52, 5.62, 'liso', 0xcfcdc8);
  caja(7.82, 7.88, 3.4, 5.42, 5.54, 5.62, 'liso', 0xcfcdc8);

  // upper windows, left half (with security grilles)
  ventana('frente', 0.3, 0.95, 4.8, 5.32, 5.59, {vidrio: VID, marco: 0x55504b, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 1.3, 3.05, 4.35, 5.32, 5.59, {vidrio: VID, marco: 0xc9c8c3, nx: 3, ny: 1, grosor: 0.05});
  for (let i = 1; i < 12; i++){
    const x = 1.3 + i * 1.75 / 12;
    caja(x - 0.01, x + 0.01, 4.35, 5.32, 5.5, 5.6, 'metal', OSC);
  }
  for (let j = 1; j < 4; j++) caja(1.3, 3.05, 4.34 + j * 0.24, 4.36 + j * 0.24, 5.5, 5.6, 'metal', OSC);
  caja(1.25, 3.1, 4.27, 4.35, 5.48, 5.62, 'liso', BLANCO);

  // upper windows, right half
  ventana('frente', 5.5, 7.2, 4.35, 5.25, 5.6, {vidrio: 0x59636a, marco: 0xd8d8d5, nx: 3, ny: 1, grosor: 0.05});
  for (let i = 1; i < 6; i++)
    caja(5.5 + i * 0.16, 5.515 + i * 0.16, 4.38, 5.22, 5.53, 5.6, 'metal', 0x8d9092);
  aviso('frente', 6.5, 7.17, 4.55, 5.2, 5.52, 'SE VENDE', {fondo: 0xe8dfa6, tinta: 0x222222});
  caja(6.5, 7.17, 4.55, 5.2, 5.53, 5.6, 'liso', 0xe8dfa6);
  ventana('frente', 8.08, 8.72, 4.72, 5.28, 5.6, {vidrio: VID, marco: REJA, nx: 2, ny: 1, grosor: 0.07});

  // ground floor openings behind the carport and garden
  caja(2.45, 3.35, 0, 2.2, 5.53, 5.62, 'liso', 0x5a3a2a);
  ventana('frente', 3.5, 4.5, 0.9, 2.3, 5.6, {vidrio: VID, marco: REJA, nx: 2, ny: 1});
  ventana('frente', 5.2, 8.2, 0.7, 2.4, 5.6, {vidrio: VID, marco: REJA, nx: 4, ny: 1});
  caja(2.3, 3.5, 2.75, 2.85, 5.0, 5.62, 'liso', 0xb9ab84);
  inclinado(2.3, 3.5, 2.86, 5.0, 3.25, 5.59, 'concreto', 0xa89c78);

  // ---------- low front volume on the left ----------
  caja(0, 2.2, 0, 3.2, 4.6, 5.6, 'liso', BLANCO);
  caja(0, 2.3, 3.1, 3.27, 4.2, 4.65, 'liso', BLANCO);
  onda(0, 2.3, 3.27, 4.15, 4.3, 5.6, 0.24, 0.06, 'concreto', 0x928f88, GRIS2);
  for (const x of [0, 2.2])
    cuad([x, 3.18, 4.3], [x, 3.36, 4.3], [x, 4.27, 5.6], [x, 3.18, 5.6], 'liso', BLANCO2);
  ventana('frente', 0.2, 2.0, 1.2, 2.95, 4.6, {vidrio: 0x2f3638, marco: 0x6a625a, nx: 4, ny: 2, grosor: 0.05});

  // ---------- floors of garden and carport ----------
  caja(0, 9, 0, 0.05, 3.5, 5.6, 'concreto', 0x8c8880);
  caja(4.7, 9, 0, 0.05, 0.12, 3.5, 'concreto', 0x9a6a58);

  // ---------- garden wall (follows the set-back outline) ----------
  const zg = 3.42, zg2 = 3.62;
  caja(0, 0.85, 0, 2.65, zg, zg2, 'concreto', BLANCO);
  caja(3.0, 4.7, 0, 2.65, zg, zg2, 'concreto', BLANCO);
  caja(0.85, 3.0, 0, 0.75, zg, zg2, 'concreto', BLANCO);
  caja(0.85, 3.0, 2.25, 2.65, zg, zg2, 'concreto', BLANCO);
  pano('frente', 0, 4.7, 0, 0.16, zg - 0.01, 'concreto', 0x77766c);
  coping(0, 4.7, 2.65, 3.41, 3.58, 3.85, 0.17);
  // white picket fence in the opening
  caja(0.85, 3.0, 0.92, 1.0, 3.5, 3.55, 'liso', REJA);
  caja(0.85, 3.0, 1.8, 1.88, 3.5, 3.55, 'liso', REJA);
  for (let i = 0; i < 12; i++){
    const x = 0.9 + i * 0.176;
    caja(x, x + 0.1, 0.77, i % 2 ? 2.08 : 2.14, 3.46, 3.5, 'liso', REJA);
  }
  caja(2.55, 2.98, 0.95, 1.82, 3.44, 3.47, 'liso', REJA);
  // gas meter door and small box
  caja(2.6, 3.12, 0.06, 0.7, 3.4, 3.45, 'metal', 0xb9b4a4);
  for (let j = 0; j < 4; j++) pano('frente', 2.7, 3.02, 0.35 + j * 0.06, 0.38 + j * 0.06, 3.395, 'liso', 0x5b584f);
  caja(3.55, 3.75, 1.85, 2.03, 3.4, 3.45, 'metal', 0x6e6b60);

  // ---------- side walls ----------
  caja(0, 0.15, 0, 2.65, 3.6, 4.6, 'concreto', BLANCO);
  caja(4.7, 4.85, 0, 2.65, 0.4, 3.62, 'concreto', BLANCO);
  caja(8.85, 9, 0, 2.65, 0.4, 5.6, 'concreto', BLANCO);
  caja(4.7, 4.88, 2.65, 2.73, 1.1, 3.4, 'liso', TEJA);
  caja(8.82, 9, 2.65, 2.73, 1.1, 5.6, 'liso', TEJA);

  // ---------- gateway on the street line ----------
  caja(4.7, 5.1, 0, 3.0, 0.1, 0.5, 'concreto', BLANCO);
  caja(8.05, 9, 0, 3.0, 0.1, 0.5, 'concreto', BLANCO);
  pano('frente', 4.7, 5.1, 0, 0.18, 0.09, 'concreto', 0x77766c);
  pano('frente', 8.05, 9, 0, 0.14, 0.09, 'concreto', 0x8a8980);
  caja(4.7, 9, 2.97, 3.22, 0.02, 0.85, 'liso', MADERA);
  for (let i = 0; i < 10; i++){
    const x = 4.75 + i * 0.46;
    caja(x, x + 0.07, 3.1, 3.2, -0.2, 0.05, 'liso', MADERA);
  }
  coping(4.7, 9, 3.2, -0.28, 0.42, 1.1, 0.3);
  caja(4.7, 9, 3.48, 3.6, 0.35, 0.49, 'liso', TEJA);

  // double gate
  caja(5.1, 8.05, 2.55, 2.65, 0.2, 0.27, 'metal', REJA);
  caja(5.1, 8.05, 2.9, 2.97, 0.2, 0.27, 'metal', REJA);
  for (let i = 0; i < 34; i++){
    const x = 5.12 + i * 0.086;
    caja(x, x + 0.03, 2.62, 2.93, 0.22, 0.25, 'metal', REJA);
  }
  for (const [a, b] of [[5.1, 6.13], [6.16, 8.05]]){
    caja(a, b, 0.1, 0.24, 0.19, 0.26, 'metal', REJA);
    caja(a, b, 2.43, 2.56, 0.19, 0.26, 'metal', REJA);
    caja(a, a + 0.07, 0.03, 2.56, 0.19, 0.26, 'metal', REJA);
    caja(b - 0.07, b, 0.03, 2.56, 0.19, 0.26, 'metal', REJA);
  }
  caja(5.8, 6.13, 0.1, 2.5, 0.18, 0.25, 'metal', REJA);
  caja(6.16, 6.42, 0.1, 2.5, 0.18, 0.25, 'metal', REJA);
  for (let i = 0; i < 3; i++) caja(5.24 + i * 0.185, 5.35 + i * 0.185, 0.2, 2.5, 0.2, 0.24, 'metal', REJA);
  for (let i = 0; i < 8; i++) caja(6.51 + i * 0.187, 6.62 + i * 0.187, 0.2, 2.5, 0.2, 0.24, 'metal', REJA);
  caja(6.04, 6.09, 1.2, 1.42, 0.13, 0.19, 'metal', 0x55585a);

  // house number plates and wall grille
  caja(4.74, 5.08, 2.48, 2.94, 0.07, 0.11, 'liso', 0xe9ebe6);
  aviso('frente', 4.76, 5.06, 2.79, 2.92, 0.06, '103 A', {fondo: 0x4c5b56, tinta: 0xe8e8e0});
  aviso('frente', 4.76, 5.06, 2.65, 2.78, 0.06, 'CRA 34', {fondo: 0xe9ebe6, tinta: 0x1f2a28});
  aviso('frente', 4.76, 5.06, 2.5, 2.64, 0.06, '103 A 14', {fondo: 0xe9ebe6, tinta: 0x1f2a28});
  caja(8.53, 8.88, 1.78, 2.24, 0.05, 0.11, 'metal', 0xc4c4be);
  for (let j = 0; j < 5; j++) pano('frente', 8.57, 8.84, 1.83 + j * 0.08, 1.86 + j * 0.08, 0.045, 'liso', 0x66675f);

  // ---------- rear single-storey volumes ----------
  caja(0, 5.95, 0, 2.9, 15, 18.35, 'liso', BLANCO2);
  onda(0, 5.95, 3.5, 15, 2.92, 18.38, 0.27, 0.06, 'concreto', GRIS, GRIS2);
  for (const x of [0, 5.95])
    cuad([x, 2.9, 15], [x, 3.5, 15], [x, 2.93, 18.35], [x, 2.9, 18.35], 'liso', BLANCO2);
  caja(6.15, 9, 0, 2.9, 15, 27.1, 'liso', BLANCO2);
  onda(6.15, 9, 3.6, 15, 2.92, 27.13, 0.27, 0.06, 'concreto', GRIS, GRIS2);
  for (const x of [6.15, 9])
    cuad([x, 2.9, 15], [x, 3.6, 15], [x, 2.93, 27.1], [x, 2.9, 27.1], 'liso', BLANCO2);

  // rear and patio windows
  for (const [a, b] of [[0.7, 2.3], [3.4, 5.0], [6.6, 8.2]])
    ventana('fondo', a, b, 4.0, 5.1, 15, {vidrio: VID, marco: REJA, nx: 2, ny: 1});
  ventana('fondo', 0.7, 2.6, 0.9, 2.2, 18.35, {vidrio: VID, marco: REJA, nx: 3, ny: 1});
  caja(3.8, 4.7, 0, 2.1, 18.3, 18.39, 'liso', 0x6a4a38);
  ventana('fondo', 6.9, 8.3, 0.9, 2.2, 27.1, {vidrio: VID, marco: REJA, nx: 2, ny: 1, saliente: 0.04});
  ventana('izq', 20, 21.6, 0.9, 2.2, 6.15, {vidrio: VID, marco: REJA, nx: 2, ny: 1, saliente: 0.04});
  ventana('izq', 23.4, 25, 0.9, 2.2, 6.15, {vidrio: VID, marco: REJA, nx: 2, ny: 1, saliente: 0.04});
}

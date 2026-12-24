export const medidas = { ancho: 13.1, fondo: 18.2, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xb9794f, DUR = 0xc99f7c, OSC = 0x2b2523, TEJA = 0x8a5540, TEJA2 = 0x6f4232;
  const VID = 0x54657a, ZOC = 0x5a4238, LAT = 0xa87355, GRIS = 0xa8a49b;
  const W = 13.1;

  // ---------- Volumes ----------
  // recessed dark plinth
  caja(0.05, 4.9, 0, 1.0, 1.0, 14, 'liso', ZOC);
  caja(4.9, 9.2, 0, 1.0, 0.4, 14, 'liso', ZOC);
  caja(9.2, W, 0, 1.0, 2.4, 14, 'liso', DUR);
  // two main storeys: orange wing, projecting peach bay, recessed entrance
  caja(0, 4.9, 1.0, 7.9, 0.6, 14, 'liso', NAR);
  caja(4.9, 9.2, 1.0, 7.9, 0, 14, 'liso', DUR);
  caja(9.2, W, 1.0, 7.9, 2.4, 14, 'liso', DUR);
  // dark band under the overhang
  caja(0, 4.9, 0.92, 1.06, 0.56, 1.05, 'liso', OSC);
  caja(4.86, 9.24, 0.92, 1.06, -0.04, 0.45, 'liso', OSC);
  // set-back attic storey
  caja(0.3, 12.8, 7.8, 9.7, 3, 12, 'liso', NAR);
  // low rear volume
  caja(0, W, 0, 4.3, 14, 18.2, 'ladrillo', LAT);
  caja(0, W, 4.3, 4.5, 18.0, 18.2, 'concreto', GRIS);
  techo(0, W, 14, 18, 4.32, 'concreto', GRIS);
  // rear terrace parapet
  caja(0, W, 7.9, 8.8, 13.85, 14, 'liso', NAR);
  caja(0, 0.15, 7.9, 8.8, 12, 13.85, 'liso', NAR);
  caja(W - 0.15, W, 7.9, 8.8, 12, 13.85, 'liso', NAR);
  techo(0.15, W - 0.15, 12, 13.85, 7.92, 'concreto', GRIS);

  // ---------- Clay tile roofs ----------
  function tejado(x0, x1, z0, y0, z1, y1){
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA);
    const n = Math.max(2, Math.round((x1 - x0) / 0.26));
    const paso = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const c = x0 + (i + 0.5) * paso, r = 0.085, h = 0.08;
      cuad([c - r, y0, z0], [c, y0 + h, z0], [c, y1 + h, z1], [c - r, y1, z1], 'liso', TEJA);
      cuad([c, y0 + h, z0], [c + r, y0, z0], [c + r, y1, z1], [c, y1 + h, z1], 'liso', TEJA2);
    }
  }
  function costado(x, z0, y0, z1, y1, color){
    cuad([x, y0 - 0.12, z0], [x, y0, z0], [x, y1, z1], [x, y0 - 0.12, z1], 'liso', color);
  }
  // lower roof, following the three facade planes
  const tramos = [[0, 4.9, 0.2, 0.6, 8.65], [4.9, 9.2, -0.4, 0, 8.65], [9.2, W, 1.95, 2.4, 8.3]];
  for (const [a, b, zE, zM, yT] of tramos){
    caja(a, b, 7.78, 7.9, zE, zM + 0.05, 'liso', TEJA2);
    tejado(a, b, zE, 7.9, 3, yT);
    costado(a, zE, 7.9, 3, yT, NAR);
    costado(b, zE, 7.9, 3, yT, DUR);
  }
  // attic gable roof
  caja(0, W, 9.62, 9.74, 2.55, 3.05, 'liso', TEJA2);
  caja(0, W, 9.62, 9.74, 11.95, 12.4, 'liso', TEJA2);
  tejado(0, W, 2.55, 9.74, 7.3, 10.75);
  tejado(0, W, 12.4, 9.74, 7.6, 10.75);
  caja(0, W, 10.66, 10.86, 7.28, 7.62, 'liso', TEJA2);
  for (const x of [0.3, 12.8]){
    cuad([x, 9.6, 2.6], [x, 10.74, 7.3], [x, 10.74, 7.6], [x, 9.6, 12.35], 'liso', NAR);
  }

  // ---------- Front windows ----------
  function vent(a0, a1, y0, y1, p, nx, ny){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: OSC, grosor: 0.1, saliente: 0.07, nx: nx, ny: ny});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.14, y0, p - 0.12, p + 0.03, 'liso', OSC);
  }
  function rejas(a0, a1, y0, y1, p, color){
    const n = Math.round((a1 - a0) / 0.17);
    for (let i = 1; i < n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.1, p - 0.05, 'metal', color);
    }
    for (const y of [y0 + 0.3, y1 - 0.3]) caja(a0, a1, y - 0.015, y + 0.015, p - 0.1, p - 0.05, 'metal', color);
  }
  // orange wing
  vent(0.3, 2.2, 2.45, 4.3, 0.6, 2, 1);
  vent(3.05, 4.7, 2.45, 4.3, 0.6, 2, 1);
  rejas(3.05, 4.7, 2.45, 4.3, 0.6, 0xc9c5bb);
  vent(0.6, 3.4, 5.6, 7.25, 0.6, 4, 1);
  // pale curtain visible in the upper window
  pano('frente', 1.42, 1.85, 5.72, 7.13, 0.55, 'vidrio', 0xc3cbd2);
  // peach bay
  vent(5.25, 8.8, 2.45, 4.3, 0, 5, 1);
  rejas(5.25, 8.8, 2.45, 4.3, 0, 0xc9c5bb);
  vent(5.25, 8.8, 5.6, 7.25, 0, 5, 1);
  // recessed right part
  vent(11.0, 12.7, 2.5, 4.3, 2.4, 3, 1);
  rejas(11.0, 12.7, 2.5, 4.3, 2.4, 0xc9c5bb);
  vent(9.8, 12.4, 5.6, 7.25, 2.4, 4, 1);
  // attic glazing
  ventana('frente', 1.1, 4.4, 8.72, 9.55, 3, {vidrio: 0x36517a, marco: OSC, nx: 3});
  ventana('frente', 5.2, 8.2, 8.72, 9.55, 3, {vidrio: 0x36517a, marco: OSC, nx: 3});
  ventana('frente', 9.2, 12.0, 8.6, 9.55, 3, {vidrio: 0x36517a, marco: OSC, nx: 3});

  // letting signs
  aviso('frente', 0.75, 1.8, 3.25, 3.9, 0.5, 'ARRIENDO 322 325 8692', {fondo: 0xf2f0ec, tinta: 0xc22a2a});
  aviso('frente', 3.65, 4.6, 3.25, 3.9, 0.48, 'ARRIENDO 322 325 8692', {fondo: 0xf2f0ec, tinta: 0xc22a2a});

  // ---------- Entrance: stone stairs, door, tiled canopy ----------
  for (let i = 0; i < 10; i++){
    const z = -0.9 + i * 0.25, y = (i + 1) * 0.2, x1 = 12.0 - i * 0.13;
    caja(9.2, x1, i * 0.2, y, z, 2.4, 'concreto', i % 2 ? 0xa9a59c : 0x99958c);
    caja(9.2, x1, y - 0.04, y + 0.005, z - 0.03, z + 0.05, 'concreto', 0xc4c0b6);
    // handrail post on the right side
    if (i % 2 === 0) caja(x1 - 0.1, x1 - 0.06, y, y + 0.9, z + 0.1, z + 0.14, 'metal', OSC);
  }
  cuad([11.92, 1.04, -0.78], [11.92, 1.12, -0.78], [10.75, 2.92, 1.47], [10.75, 2.84, 1.47], 'metal', OSC);
  caja(9.35, 10.55, 2.0, 4.25, 2.32, 2.42, 'liso', OSC);
  caja(9.45, 10.15, 2.0, 4.15, 2.27, 2.34, 'liso', 0x4a2f22);
  ventana('frente', 10.19, 10.5, 2.1, 4.15, 2.32, {vidrio: VID, marco: OSC, grosor: 0.05, ny: 3});
  caja(10.02, 10.06, 2.95, 3.2, 2.22, 2.28, 'metal', 0xb8a878);
  caja(9.2, 11.0, 4.5, 4.62, 1.2, 2.42, 'liso', TEJA2);
  tejado(9.2, 11.0, 1.2, 4.62, 2.4, 5.05);
  costado(11.0, 1.2, 4.62, 2.4, 5.05, DUR);
  // semi-basement opening beside the stairs
  caja(12.1, 13.0, 0, 1.9, 2.34, 2.42, 'metal', 0x25211f);
  for (let i = 1; i < 6; i++) caja(12.1, 13.0, i * 0.32, i * 0.32 + 0.03, 2.31, 2.35, 'metal', 0x4a4542);

  // ---------- Back ----------
  rejilla(0.6, 12.5, 5.4, 7.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14, {vidrio: VID, marco: OSC, nx: 3});
  }, {margenX: 0.5, margenY: 0.1});
  rejilla(0.6, 12.5, 0.9, 3.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.2, {vidrio: VID, marco: OSC, nx: 3, saliente: 0});
  }, {margenX: 0.7, margenY: 0.1});
  ventana('fondo', 2, 5.2, 8.1, 9.5, 12, {vidrio: VID, marco: OSC, nx: 3});
  ventana('fondo', 7.6, 10.8, 8.1, 9.5, 12, {vidrio: VID, marco: OSC, nx: 3});
}

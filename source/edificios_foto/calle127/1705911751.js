export const medidas = { ancho: 11.1, fondo: 20.9, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.1, D = 20.9, H = 8.2;
  const OSC = 0x3b3e44, NEGRO = 0x24262a, BLANCO = 0xe4e4e0, GRIS = 0xa9a8a2;
  const VID = 0x5d6b6e, VID2 = 0x4a5759, MARCO = 0x2c2f33;
  const P = 0.4; // recessed glazing plane

  // ---- massing ----
  caja(0, W, 0, 7.8, P, D - 0.02, 'concreto', GRIS);
  techo(0.2, W - 0.2, 0.6, D - 0.2, 7.82, 'concreto', 0x8b8a85);
  // parapets
  caja(0, 0.2, 7.8, H, P, D - 0.02, 'concreto', GRIS);
  caja(W - 0.2, W, 7.8, H, P, D - 0.02, 'concreto', GRIS);
  caja(0.2, W - 0.2, 7.8, H, D - 0.22, D - 0.02, 'concreto', GRIS);

  // ---- front frame: dark fascia, column, plinth, white pillar ----
  caja(0, W, 6.5, H, 0, 0.6, 'liso', OSC);
  caja(0, W, H - 0.08, H + 0.02, -0.04, 0.62, 'metal', 0x55585e);
  caja(0, W, 6.42, 6.52, -0.03, P, 'metal', NEGRO);
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    caja(x - 0.012, x + 0.012, 6.52, H - 0.08, -0.01, 0.02, 'liso', 0x2e3136);
  }
  caja(0, 0.45, 0, 6.5, 0, P, 'liso', OSC);
  caja(10.05, W, 0, 6.5, 0.02, P, 'liso', BLANCO);
  caja(0.45, 10.05, 0, 0.22, 0.12, P, 'concreto', 0x77767a);

  // ---- left bay: double-height glazing with landscape graphic ----
  ventana('frente', 0.45, 4.1, 0.22, 6.42, P, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 3, ny: 4});
  const g = P - 0.075;
  const colina = [[0.55, 1.9], [1.1, 2.35], [1.7, 2.05], [2.3, 2.7], [2.9, 2.3], [3.5, 2.75], [4.0, 2.4]];
  for (let i = 0; i < colina.length - 1; i++) {
    const a = colina[i], b = colina[i + 1];
    cuad([a[0], 0.32, g], [b[0], 0.32, g], [b[0], b[1], g], [a[0], a[1], g], 'liso', i % 2 ? 0x5d8a62 : 0x6b9870);
    cuad([a[0], 0.32, g - 0.01], [b[0], 0.32, g - 0.01], [b[0], b[1] * 0.55, g - 0.01], [a[0], a[1] * 0.5, g - 0.01], 'liso', i % 2 ? 0x3c6844 : 0x46734c);
  }
  aviso('frente', 2.35, 3.95, 3.0, 3.4, g - 0.01, 'Xtreme Machines', {fondo: 0xc9d3cf, tinta: 0x2b3a42});
  // horizontal blinds behind the upper panes, read as light slats
  for (let k = 0; k < 6; k++) {
    caja(0.55, 4.0, 4.98 + k * 0.22, 5.01 + k * 0.22, P - 0.03, P, 'liso', 0x8f9998);
  }

  // mullion between bays
  caja(4.1, 4.28, 0, 6.5, 0.14, P, 'metal', MARCO);

  // ---- right bay: ground floor, white slab edge, upper showroom ----
  ventana('frente', 4.28, 6.55, 0.22, 3.85, P, {vidrio: VID2, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 8.35, 10.05, 0.22, 3.85, P, {vidrio: VID2, marco: MARCO, nx: 2, ny: 2});
  // entrance
  ventana('frente', 6.55, 8.35, 2.6, 3.85, P, {vidrio: VID2, marco: MARCO, nx: 2});
  ventana('frente', 6.55, 7.45, 0.22, 2.6, P, {vidrio: 0x3e4a4d, marco: NEGRO, grosor: 0.09});
  ventana('frente', 7.45, 8.35, 0.22, 2.6, P, {vidrio: 0x3e4a4d, marco: NEGRO, grosor: 0.09});
  caja(7.3, 7.34, 0.95, 1.75, P - 0.12, P, 'metal', 0xc4c6c8);
  caja(7.56, 7.6, 0.95, 1.75, P - 0.12, P, 'metal', 0xc4c6c8);
  caja(6.5, 8.4, 0, 0.12, 0.02, 0.14, 'concreto', 0x8b8a86);

  caja(4.28, 10.05, 3.85, 4.6, 0.22, P, 'liso', 0xd3d8d5);
  caja(4.28, 10.05, 3.81, 3.87, 0.18, P, 'metal', 0x6a6e72);

  ventana('frente', 4.28, 10.05, 4.6, 6.42, P, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  // lettering on the upper glass
  aviso('frente', 5.0, 6.95, 5.45, 6.15, g, 'Vespa', {fondo: 0x566366, tinta: 0xffffff});
  aviso('frente', 5.15, 6.8, 5.02, 5.35, g, '$12.990.000', {fondo: 0x566366, tinta: 0xf4f4f4});

  // ---- fascia signs ----
  const marcas = [
    ['PIAGGIO', 0x2f86b5], ['Vespa', 0x3fa088],
    ['aprilia', 0xb52a35], ['MOTO GUZZI', 0x17181b]
  ];
  for (let i = 0; i < 4; i++) {
    const a = 0.4 + i * 1.12;
    caja(a, a + 1.07, 6.85, 7.75, -0.06, 0, 'liso', marcas[i][1]);
    aviso('frente', a + 0.03, a + 1.04, 6.9, 7.7, -0.07, marcas[i][0], {fondo: marcas[i][1], tinta: 0xffffff});
  }
  // can-am: black emblem box and yellow panel
  caja(6.75, 10.5, 6.8, 7.8, -0.08, 0, 'liso', 0x151515);
  aviso('frente', 7.75, 10.45, 6.86, 7.74, -0.09, 'can-am', {fondo: 0xf0c21c, tinta: 0x111111});
  const cx = 7.25, cy = 7.3, N = 12;
  for (let i = 0; i < N; i++) {
    const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    cuad([cx + 0.31 * c0, cy + 0.31 * s0, -0.095], [cx + 0.39 * c0, cy + 0.39 * s0, -0.095],
         [cx + 0.39 * c1, cy + 0.39 * s1, -0.095], [cx + 0.31 * c1, cy + 0.31 * s1, -0.095], 'liso', 0xd9c06a);
  }
  caja(cx - 0.16, cx + 0.16, cy - 0.05, cy + 0.05, -0.1, -0.07, 'liso', 0xe8e2c8);
  caja(cx - 0.05, cx + 0.05, cy - 0.16, cy + 0.16, -0.1, -0.07, 'liso', 0xe8e2c8);

  // ---- brand logos on the white pillar ----
  const logos = [
    ['SHERCO', 0x2f4f86, 0xffffff], ['KYMCO', 0xe9e9e6, 0x222222],
    ['BETA', 0xb8322f, 0xffffff], ['SEGWAY', 0xe9e9e6, 0x2a6b46],
    ['POLINI', 0x30343a, 0xffffff]
  ];
  for (let i = 0; i < logos.length; i++) {
    const y = 5.7 - i * 0.72;
    aviso('frente', 10.22, 10.93, y, y + 0.5, 0.005, logos[i][0], {fondo: logos[i][1], tinta: logos[i][2]});
  }

  // ---- rooftop "Xtreme Machines" sign ----
  caja(7.9, 11.05, H, 9.2, 0.1, 0.22, 'liso', 0xeeeeec);
  aviso('frente', 7.95, 8.85, 8.27, 9.15, 0.085, 'X', {fondo: 0xeeeeec, tinta: 0x23405c});
  aviso('frente', 8.85, 11.0, 8.27, 9.15, 0.085, 'Xtreme Machines', {fondo: 0xeeeeec, tinta: 0x25282c});
  for (const x of [8.2, 9.5, 10.75]) {
    caja(x - 0.03, x + 0.03, H, 9.0, 0.22, 0.3, 'metal', 0x6c7075);
  }

  // ---- roof: skylights, stair hatch, equipment ----
  for (let i = 0; i < 3; i++) {
    const z = 4 + i * 3.6;
    caja(3.2, 7.4, 7.8, 8.02, z, z + 1.5, 'metal', 0x8d9296);
    techo(3.3, 7.3, z + 0.1, z + 1.4, 8.04, 'vidrio', 0x9fb2b8);
  }
  caja(0.7, 2.6, 7.8, 8.9, 15.8, 18.6, 'concreto', 0xb5b3ac);
  pano('frente', 1.2, 2.0, 7.85, 8.8, 15.79, 'metal', 0x5b5f63);
  caja(8.6, 9.7, 7.8, 8.7, 13.5, 14.4, 'metal', 0xc3c5c4);
  caja(8.6, 9.7, 7.8, 8.7, 15.0, 15.9, 'metal', 0xc3c5c4);

  // ---- back facade ----
  const F = D - 0.02 - 0.07;
  rejilla(0.8, W - 0.8, 4.7, 6.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.02, {vidrio: VID2, marco: MARCO, saliente: 0.015, nx: 2});
  }, {margenX: 0.25, margenY: 0.1});
  pano('fondo', 1.0, 4.2, 0.02, 3.2, D - 0.01, 'metal', 0x7d8286);
  for (let k = 1; k < 8; k++) {
    pano('fondo', 1.0, 4.2, k * 0.4, k * 0.4 + 0.03, D - 0.005, 'metal', 0x5e6367);
  }
  pano('fondo', 5.4, 6.4, 0.02, 2.2, D - 0.01, 'metal', 0x4a4e52);
  ventana('fondo', 7.4, 9.8, 1.2, 2.8, D - 0.02, {vidrio: VID2, marco: MARCO, saliente: 0.015, nx: 3});
}

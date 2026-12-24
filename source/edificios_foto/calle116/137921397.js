export const medidas = { ancho: 20.4, fondo: 37.7, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27a5c, LAD2 = 0xa56e52, CON = 0x8f836a, CON2 = 0x9c9179;
  const BLANCO = 0xd6d2c8, OSC = 0x2b2a29, ROJO = 0x8c3a30, AZUL = 0x2b3f8f;
  const VID = 0x59636a, CLARO = 0xaab0b0, GRISP = 0x8d8980;
  const F = 0.3;            // main facade plane
  const S = 5.0;            // soffit of the ground floor
  const T = 17.7;           // terrace level
  const P = 18.5;           // parapet top
  const H = 20.7;           // penthouse top
  const tops = [8.4, 11.27, 14.13, 17.0];
  const hv = 1.5;

  // ---------- MASSING ----------
  caja(0.1, 20.4, 0, S, 2.8, 20.5, 'liso', BLANCO);
  caja(0.1, 20.4, S, T, 4, 20.5, 'ladrillo', LAD);
  caja(1.25, 8.3, S, T, F, 4, 'ladrillo', LAD);
  caja(9.65, 20.4, S, T, F, 4, 'ladrillo', LAD);
  caja(8.3, 9.65, S, T, 1.5, 4, 'ladrillo', LAD2);
  caja(0.1, 1.25, S, T, 1.3, 4, 'concreto', CON);
  // soffits
  cuad([1.25, S, F], [8.3, S, F], [8.3, S, 2.8], [1.25, S, 2.8], 'liso', 0xb9b3a6);
  cuad([9.65, S, F], [20.4, S, F], [20.4, S, 2.8], [9.65, S, 2.8], 'liso', 0xb9b3a6);
  cuad([8.3, S, 1.5], [9.65, S, 1.5], [9.65, S, 2.8], [8.3, S, 2.8], 'liso', 0xb9b3a6);
  cuad([0.1, S, 1.3], [1.25, S, 1.3], [1.25, S, 2.8], [0.1, S, 2.8], 'liso', 0xb9b3a6);
  // connector and rear block
  caja(7.9, 12.7, 0, T, 20.5, 28.2, 'ladrillo', LAD2);
  caja(0.1, 20.35, 0, T, 28.2, 37.3, 'ladrillo', LAD);
  // penthouse
  caja(1.6, 20.4, T, H, 2.3, 20.2, 'ladrillo', LAD);
  caja(7.9, 12.7, T, H - 0.4, 20.2, 28.4, 'ladrillo', LAD2);
  caja(0.4, 20.1, T, H - 0.2, 28.4, 37.0, 'ladrillo', LAD);

  // ---------- ROOFS ----------
  techo(1.8, 20.2, 2.5, 20.0, H + 0.02, 'concreto', 0x85817a);
  techo(0.6, 19.9, 28.6, 36.8, H - 0.18, 'concreto', 0x85817a);
  techo(1.3, 20.3, 0.5, 2.3, T + 0.02, 'concreto', 0x9a8d80);
  caja(1.6, 20.4, H, H + 0.12, 2.3, 2.5, 'concreto', CON);
  caja(1.6, 1.8, H, H + 0.12, 2.5, 20.2, 'concreto', CON);
  caja(20.2, 20.4, H, H + 0.12, 2.5, 20.2, 'concreto', CON);
  caja(1.8, 20.2, H, H + 0.12, 20.0, 20.2, 'concreto', CON);
  caja(8.6, 11.8, H, H + 0.48, 12, 16, 'concreto', CON2);
  caja(2.2, 2.6, H, H + 0.45, 9, 9.4, 'metal', 0x5c5a57);

  // ---------- PARAPETS ----------
  caja(1.25, 8.3, T, P, F, F + 0.2, 'ladrillo', LAD);
  caja(9.65, 10.4, T, P, F, F + 0.2, 'ladrillo', LAD);
  caja(12.85, 17.6, T, P, F, F + 0.2, 'ladrillo', LAD);
  caja(19.05, 20.4, T, P, F, F + 0.2, 'ladrillo', LAD);
  caja(10.4, 12.85, T, 18.02, F, F + 0.2, 'concreto', CON);
  caja(17.6, 19.05, T, 18.02, F, F + 0.2, 'concreto', CON);
  caja(8.3, 9.65, T, 18.1, 1.5, 1.7, 'ladrillo', LAD);
  caja(0.1, 1.25, T, 18.1, 1.3, 1.5, 'concreto', CON);
  caja(0.1, 0.3, T, 18.1, 1.5, 20.5, 'concreto', CON);
  baranda('frente', 10.4, 12.85, 18.02, F + 0.1, {alto: 0.5, color: 0x3a3a3a, cada: 0.4});
  baranda('frente', 17.6, 19.05, 18.02, F + 0.1, {alto: 0.5, color: 0x3a3a3a, cada: 0.4});
  baranda('frente', 0.15, 1.25, 18.1, 1.4, {alto: 0.5, color: 0x3a3a3a, cada: 0.4});
  baranda('izq', 1.5, 6, 18.1, 0.2, {alto: 0.5, color: 0x3a3a3a, cada: 0.5});
  baranda('frente', 2.9, 5.4, P, F + 0.1, {alto: 0.25, color: 0x3a3a3a, cada: 0.6});

  // ---------- BRICK PIERS (stepped ribs) ----------
  const rib = (a, b, z, y1) => caja(a, b, S, y1, z, F, 'ladrillo', LAD);
  rib(1.25, 2.9, 0.08, 13.0);          // low projecting corner buttress
  rib(6.95, 8.3, 0.16, P);
  rib(7.4, 8.3, 0.02, P);
  rib(7.85, 8.3, -0.12, P);
  rib(9.65, 10.4, -0.12, P);
  rib(9.95, 10.4, -0.2, P);
  rib(12.85, 13.25, 0.02, P);
  rib(13.25, 16.1, 0.16, P);
  rib(16.1, 16.6, 0.08, P);
  rib(16.6, 17.1, -0.02, P);
  rib(17.1, 17.6, -0.12, P);
  rib(19.05, 19.5, -0.02, P);
  rib(19.5, 20.4, -0.12, P);
  // toothed brick edges beside the right-hand pier
  for (let k = 0; k < 44; k++) {
    const y = 5.1 + k * 0.3;
    caja(19.42, 19.52, y, y + 0.14, -0.16, -0.02, 'ladrillo', LAD2);
  }
  // downpipe
  caja(20.12, 20.22, 1.0, P, -0.21, -0.12, 'metal', 0xa5abb0);

  // ---------- FRONT WINDOWS ----------
  const win = (a0, a1, y0, y1, p, vid, mull, blinds) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vid, marco: OSC, grosor: 0.06, saliente: 0.06});
    for (const m of mull) caja(m - 0.025, m + 0.025, y0, y1, p - 0.06, p, 'metal', OSC);
    if (blinds) {
      const n = 7;
      for (let k = 1; k < n; k++) {
        const y = y0 + (y1 - y0) * k / n;
        pano('frente', a0 + 0.07, a1 - 0.07, y - 0.02, y + 0.02, p - 0.045, 'liso', 0x7d8182);
      }
    }
  };
  // concrete infill bays
  pano('frente', 10.4, 12.85, S + 0.7, 18.02, F - 0.02, 'concreto', CON);
  pano('frente', 17.6, 19.05, S + 0.7, 18.02, F - 0.02, 'concreto', CON);

  for (let j = 0; j < 4; j++) {
    const y1 = tops[j], y0 = y1 - hv;
    // large left window
    win(3.95, 6.25, y0, y1, F, CLARO, [4.4, 5.85], false);
    caja(3.88, 6.32, y0 - 0.1, y0, F - 0.1, F, 'ladrillo', LAD2);
    // recessed stair windows
    win(8.38, 9.57, y0 + 0.1, y1 - 0.05, 1.5, 0x3f474c, [8.95], false);
    caja(8.3, 9.65, y0 - 0.12, y0 + 0.02, 1.2, 1.5, 'concreto', CON2);
    // wide bay
    win(10.42, 12.83, y0, y1, F - 0.03, j === 3 ? VID : CLARO, [10.8, 12.45], j === 1 || j === 2);
    // square window in the brick panel
    win(13.95, 15.4, y0 + 0.05, y1, 0.16, j === 3 ? VID : CLARO, [15.08], j === 1 || j === 2);
    caja(13.9, 15.45, y0 - 0.05, y0 + 0.05, 0.08, 0.16, 'ladrillo', LAD2);
    // narrow concrete bay
    win(17.62, 19.03, y0, y1, F - 0.03, j === 2 ? 0x454c50 : (j === 3 ? 0x858d90 : CLARO), [18.72], j === 1);
    // set-back corner glazing at the left
    ventana('frente', 0.17, 1.22, y0, y1 + 0.05, 1.3, {vidrio: 0x8d989d, marco: OSC, grosor: 0.05, nx: 2});
    ventana('izq', 1.38, 3.6, y0, y1 + 0.05, 0.1, {vidrio: 0x7c878c, marco: OSC, grosor: 0.05, nx: 3});
  }
  // dark lower panes in the first floor (half-raised blinds)
  pano('frente', 10.88, 12.4, 6.97, 7.6, F - 0.075, 'vidrio', 0x30363a);
  pano('frente', 14.02, 15.03, 7.02, 7.6, 0.115, 'vidrio', 0x30363a);
  pano('frente', 17.7, 18.67, 6.97, 7.6, F - 0.075, 'vidrio', 0x30363a);
  // small paper notices behind the glass
  pano('frente', 11.4, 11.85, 13.3, 13.6, F - 0.08, 'liso', 0xf0f0ec);
  pano('frente', 14.3, 14.75, 13.3, 13.6, 0.1, 'liso', 0xf0f0ec);
  pano('frente', 18.0, 18.4, 13.3, 13.6, F - 0.08, 'liso', 0xf0f0ec);

  // ---------- PENTHOUSE FRONT ----------
  pano('frente', 3.9, 6.2, T, H, 2.28, 'concreto', CON);
  pano('frente', 17.4, 19.2, T, H, 2.28, 'concreto', CON);
  pano('frente', 10.4, 16.3, 19.95, H, 2.28, 'concreto', CON);
  ventana('frente', 4.0, 6.1, 18.0, 19.8, 2.27, {vidrio: VID, marco: OSC, nx: 3});
  ventana('frente', 8.0, 9.6, 18.0, 20.0, 2.3, {vidrio: 0x8d989d, marco: OSC, nx: 2});
  ventana('frente', 10.6, 16.1, T + 0.05, 19.9, 2.3, {vidrio: VID, marco: OSC, nx: 6});
  ventana('frente', 17.6, 19.0, 18.0, 19.8, 2.27, {vidrio: VID, marco: OSC, nx: 2});
  // blue awning
  inclinado(10.5, 16.25, 19.55, 1.0, 19.97, 2.3, 'liso', 0x2465b5);
  cuad([10.5, 19.53, 1.0], [16.25, 19.53, 1.0], [16.25, 19.95, 2.3], [10.5, 19.95, 2.3], 'liso', 0x1d4f91);
  caja(10.5, 16.25, 19.36, 19.57, 0.96, 1.04, 'liso', 0x2a70c4);

  // ---------- GROUND FLOOR ----------
  const B = 1.0;
  caja(0.1, 20.4, 0, B, -0.9, 2.8, 'concreto', 0x9b8a80);
  techo(0.1, 20.4, -0.9, 2.8, B + 0.01, 'liso', 0x9a6a5c);
  // planters
  const jard = (a, b) => {
    caja(a, b, 0, 0.6, -1.4, -0.9, 'concreto', GRISP);
    caja(a, b, 0.6, 1.3, -1.4, -0.9, 'ladrillo', ROJO);
    caja(a, b, 1.3, 1.36, -1.45, -0.85, 'liso', 0x9b4a3e);
  };
  jard(2.0, 10.8);
  jard(13.2, 20.3);
  for (const [a, b] of [[0.15, 2.0], [10.8, 13.2]]) {
    caja(a, b, 0, 0.33, -1.45, -1.18, 'concreto', 0x99958c);
    caja(a, b, 0, 0.67, -1.18, -0.9, 'concreto', 0x99958c);
  }
  // columns
  for (const [a, b] of [[2.15, 2.8], [9.55, 10.1], [16.3, 16.85]])
    caja(a, b, B, S, 0.45, 1.05, 'liso', BLANCO);
  // brick pier under the downpipe
  caja(19.1, 20.4, B, S, -0.12, 2.8, 'ladrillo', LAD);

  const G = 2.8;
  // left shop, red accents
  pano('frente', 0.2, 2.6, B, S, G - 0.02, 'liso', 0x7c2a2a);
  ventana('frente', 0.35, 2.45, B + 0.1, 3.7, G - 0.03, {vidrio: 0x3b4246, marco: 0x8f2525, nx: 2});
  pano('frente', 0.3, 2.5, 3.85, 4.6, G - 0.05, 'liso', 0xb02a2a);
  // blue shop
  pano('frente', 2.9, 8.2, B, 3.85, G - 0.02, 'liso', AZUL);
  pano('frente', 3.5, 4.7, B + 0.9, 3.6, G - 0.04, 'liso', 0xd9dce0);
  for (let k = 0; k < 5; k++)
    pano('frente', 3.6, 4.6, B + 1.1 + k * 0.32, B + 1.16 + k * 0.32, G - 0.06, 'liso', 0x8a93a8);
  ventana('frente', 4.95, 6.3, B + 0.05, 3.65, G - 0.03, {vidrio: 0x2e3438, marco: AZUL, nx: 2});
  ventana('frente', 6.55, 8.05, B + 0.9, 3.65, G - 0.03, {vidrio: 0x4b555b, marco: AZUL, nx: 2});
  pano('frente', 2.9, 6.2, 3.9, 4.75, G - 0.05, 'liso', 0xdedcd4);
  aviso('frente', 6.3, 9.4, 3.9, 4.75, G - 0.05, 'RESTAURANTE', {fondo: 0xd8d2c2, tinta: 0x3a2a22});
  // shop door behind the tree
  ventana('frente', 8.35, 9.6, B + 0.05, 3.7, G, {vidrio: 0x3b4246, marco: 0xc9c5bb, nx: 2});
  // restaurant
  pano('frente', 10.0, 12.6, B, S, G - 0.02, 'liso', 0x3b2b22);
  ventana('frente', 10.15, 11.3, B + 0.6, 3.75, G - 0.03, {vidrio: 0x5a5346, marco: 0x2a1f19, nx: 2});
  ventana('frente', 11.4, 12.45, B + 0.05, 3.75, G - 0.03, {vidrio: 0x3f3a33, marco: 0xb9b3a6});
  aviso('frente', 10.1, 12.5, 3.95, 4.7, G - 0.06, 'RESTAURANTE', {fondo: 0x33231a, tinta: 0xe0b860});
  // stone-clad pier and dark entrance
  caja(12.6, 13.1, B, S, 2.3, G, 'concreto', 0xa58c6c);
  pano('frente', 13.1, 16.6, B, S, G - 0.02, 'liso', 0x1d1b1a);
  ventana('frente', 13.3, 16.2, B + 0.05, 3.9, G - 0.03, {vidrio: 0x24282b, marco: 0x151515, nx: 4});
  caja(14.0, 15.2, B, B + 0.6, 2.35, G - 0.1, 'liso', 0xb98238);
  caja(14.0, 15.2, B, B + 0.4, G - 0.1, G, 'liso', 0x5a3c1d);
  // right glazed shop with bars
  ventana('frente', 16.95, 19.0, B + 0.5, 4.2, G, {vidrio: 0x5b6468, marco: 0xc9c5bb, nx: 3, ny: 2});
  for (let k = 0; k < 9; k++)
    caja(17.1 + k * 0.21, 17.13 + k * 0.21, B + 0.5, 4.2, G - 0.09, G, 'metal', 0xc9c5bb);

  // ---------- LEFT SIDE ----------
  for (let j = 0; j < 4; j++) {
    const y1 = tops[j], y0 = y1 - hv;
    for (const z of [7.2, 12.0, 16.6])
      ventana('izq', z, z + 1.5, y0, y1, 0.1, {vidrio: VID, marco: OSC, nx: 2});
  }
  for (const z of [3.6, 7.8, 12.0, 16.2])
    ventana('izq', z, z + 3.2, 1.2, 4.0, 0.1, {vidrio: 0x5e655f, marco: 0xe0ddd4, nx: 4});
  pano('izq', 2.8, 20.5, 4.5, S, 0.08, 'concreto', CON2);
  for (const z of [4, 9, 14])
    ventana('izq', z, z + 2, 18.4, 20.0, 1.6, {vidrio: VID, marco: OSC, nx: 2});

  // ---------- COURTYARDS, REAR BLOCK AND BACK ----------
  for (let j = 0; j < 4; j++) {
    const y1 = tops[j], y0 = y1 - hv;
    for (const x of [1.6, 4.8, 14.2, 17.4]) {
      ventana('fondo', x, x + 1.8, y0, y1, 20.5, {vidrio: VID, marco: OSC, nx: 2});
      ventana('frente', x, x + 1.8, y0, y1, 28.2, {vidrio: VID, marco: OSC, nx: 2});
    }
    ventana('izq', 23.2, 25.2, y0, y1, 7.9, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', 23.2, 25.2, y0, y1, 12.7, {vidrio: VID, marco: OSC, nx: 2});
    ventana('izq', 31.5, 33.3, y0, y1, 0.1, {vidrio: VID, marco: OSC, nx: 2});
    rejilla(0.8, 19.6, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 37.3, {vidrio: VID, marco: OSC, nx: 3});
    }, {margenX: 0.8, margenY: 0});
  }
  for (const x of [1.6, 6.2, 12.4, 17.0])
    ventana('fondo', x, x + 1.8, 1.4, 3.8, 37.3, {vidrio: 0x4b5357, marco: OSC, nx: 2});
  caja(9.3, 11.2, 0, 2.6, 37.3, 37.38, 'metal', 0x55504a);
  // rear block parapet
  caja(0.1, 20.35, T, 18.1, 37.1, 37.3, 'ladrillo', LAD);
  caja(0.1, 0.3, T, 18.1, 28.2, 37.1, 'ladrillo', LAD);
  caja(20.15, 20.35, T, 18.1, 28.2, 37.1, 'ladrillo', LAD);
  for (const x of [2, 6.5, 12, 16.5])
    ventana('fondo', x, x + 2, 18.3, 19.9, 37.0, {vidrio: VID, marco: OSC, nx: 2});
}

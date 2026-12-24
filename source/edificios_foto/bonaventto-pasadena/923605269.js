export const medidas = { ancho: 10.1, fondo: 24.1, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.0;
  const BLANCO = 0xe4e2dc, LATERAL = 0xcfccc4, CORNISA = 0xd2d1cc, VERDE = 0x86ad58;
  const MARCO = 0x9a948a, VIDRIO = 0x67747a, OSCURO = 0x2f363a, PUERTA = 0xdedad3, JUNTA = 0xb5b0a8;
  const F = 0.1;    // upper facade plane
  const G = 0.4;    // ground floor plane, below the overhang
  const B = 1.3;    // front of the main body
  const H = 6.2;    // roof level

  // ---------- main volumes ----------
  caja(0, W, 0, H, B, 19.9, 'liso', LATERAL);
  caja(4.8, W, 0, 3.1, 19.9, 24.05, 'liso', LATERAL);

  // ---------- upper floor, with the recess of the central window ----------
  const R0 = 3.35, R1 = 5.5, RY0 = 4.05, RY1 = 5.88, RZ = 0.45;
  caja(0, R0, 2.95, H, F, B, 'liso', BLANCO);
  caja(R1, W, 2.95, H, F, B, 'liso', BLANCO);
  caja(R0, R1, 2.95, RY0, F, B, 'liso', BLANCO);
  caja(R0, R1, RY1, H, F, B, 'liso', BLANCO);
  caja(R0, R1, RY0, RY1, RZ, B, 'liso', BLANCO);

  // projecting planter box under the central window
  caja(2.85, 5.52, 3.38, 4.05, -0.4, F, 'liso', BLANCO);
  caja(2.81, 5.56, 4.03, 4.09, -0.44, F, 'liso', CORNISA);

  // green band, wrapping around the planter box
  caja(0, 2.85, 3.5, 3.76, F - 0.02, F, 'liso', VERDE);
  caja(5.52, W, 3.5, 3.76, F - 0.02, F, 'liso', VERDE);
  caja(2.83, 5.54, 3.5, 3.76, -0.42, F, 'liso', VERDE);

  // ---------- upper windows: narrow side lights with transom, wide centre pane ----------
  function ventanal(a, b, c, d, y0, y1, p, yt){
    const o = {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05};
    ventana('frente', a, b, y0, yt, p, o);
    ventana('frente', a, b, yt, y1, p, o);
    ventana('frente', b, c, y0, y1, p, o);
    ventana('frente', c, d, y0, yt, p, o);
    ventana('frente', c, d, yt, y1, p, o);
  }
  ventanal(0.5, 1.02, 2.22, 2.72, 4.4, 5.8, F, 5.45);
  ventanal(3.45, 3.98, 4.98, 5.45, 4.12, 5.82, RZ, 5.5);
  ventanal(6.25, 6.87, 8.8, 9.38, 4.48, 5.9, F, 5.5);
  caja(0.42, 2.8, 4.33, 4.4, F - 0.06, F, 'liso', CORNISA);
  caja(6.17, 9.46, 4.41, 4.48, F - 0.06, F, 'liso', CORNISA);

  // ---------- ground floor: wide shop window ----------
  caja(0, 5.05, 0, 2.95, G, B, 'liso', BLANCO);
  const cortes = [0.15, 1.22, 2.33, 3.48, 4.62];
  for (let i = 0; i < 4; i++){
    const o = {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05};
    ventana('frente', cortes[i], cortes[i + 1], 1.02, 2.4, G, o);
    ventana('frente', cortes[i], cortes[i + 1], 2.4, 2.92, G, o);
  }
  caja(0.08, 4.7, 0.95, 1.02, G - 0.08, G, 'liso', CORNISA);
  caja(0, 5.05, 0, 0.1, G - 0.02, G, 'concreto', 0xaaa69e);

  // ---------- recessed pedestrian entrance ----------
  caja(5.05, 6.25, 0, 0.3, G, B, 'concreto', 0xa9a8a2);
  caja(4.35, 6.2, 0, 0.16, -0.5, G, 'concreto', 0xb0afa8);
  const DZ = 1.0;
  caja(5.05, 6.25, 0.3, 2.95, DZ, B, 'liso', PUERTA);
  // sidelight
  for (let j = 0; j < 3; j++){
    const y = 1.1 + j * 0.6;
    pano('frente', 5.13, 5.28, y, y + 0.53, DZ - 0.015, 'vidrio', OSCURO);
  }
  caja(5.33, 5.39, 0.3, 2.95, DZ - 0.05, DZ, 'metal', JUNTA);
  // door leaf
  caja(5.41, 6.2, 0.33, 2.9, DZ - 0.04, DZ, 'metal', PUERTA);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++){
    const x = 5.5 + i * 0.225, y = 1.1 + j * 0.6;
    pano('frente', x, x + 0.16, y, y + 0.53, DZ - 0.055, 'vidrio', OSCURO);
  }
  caja(5.5, 6.11, 0.45, 0.98, DZ - 0.055, DZ - 0.04, 'metal', 0xd0ccc5);
  caja(5.43, 5.48, 1.28, 1.48, DZ - 0.1, DZ - 0.04, 'metal', 0x77736c);

  // ---------- pier between door and garage ----------
  caja(6.25, 6.62, 0, 2.95, G, B, 'liso', BLANCO);

  // ---------- garage: two metal leaves with slender glass panes ----------
  caja(9.75, W, 0, 2.95, G, B, 'liso', BLANCO);
  const PZ = 0.62;
  caja(6.62, 9.75, 0, 2.95, PZ, B, 'metal', JUNTA);
  const hojas = [[6.68, 8.16], [8.21, 9.69]];
  for (const [a, b] of hojas){
    caja(a, b, 0.05, 2.88, PZ - 0.05, PZ, 'metal', PUERTA);
    const paso = (b - a - 0.16) / 5;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++){
      const x = a + 0.08 + i * paso + 0.05, y = 0.86 + j * 0.65;
      pano('frente', x, x + paso - 0.1, y, y + 0.58, PZ - 0.065, 'vidrio', OSCURO);
    }
    caja(a + 0.1, b - 0.1, 0.15, 0.73, PZ - 0.065, PZ - 0.05, 'metal', 0xd0ccc5);
  }
  caja(8.08, 8.13, 1.25, 1.5, PZ - 0.11, PZ - 0.05, 'metal', 0x77736c);
  caja(8.24, 8.29, 1.25, 1.5, PZ - 0.11, PZ - 0.05, 'metal', 0x77736c);

  // ---------- small signs ----------
  const NAR = {fondo: 0xe58a24, tinta: 0x2a2018};
  aviso('frente', 0.52, 0.88, 0.7, 0.88, G - 0.02, 'AVISO', NAR);
  aviso('frente', 3.05, 3.4, 0.7, 0.88, G - 0.02, 'AVISO', NAR);
  aviso('frente', 6.27, 6.6, 1.82, 2.02, G - 0.02, 'AVISO', NAR);
  aviso('frente', 6.33, 6.54, 2.2, 2.42, G - 0.02, 'P', {fondo: 0xf0f0ea, tinta: 0x222222});
  pano('frente', 6.35, 6.52, 2.1, 2.17, G - 0.02, 'liso', 0x292929);
  pano('frente', 6.34, 6.53, 2.5, 2.72, G - 0.02, 'liso', 0xc8b46a);
  pano('frente', 6.32, 6.58, 2.82, 2.92, G - 0.02, 'liso', 0x26352f);
  aviso('frente', 7.5, 7.82, 1.75, 1.98, PZ - 0.08, 'NO PARQUEAR', {fondo: 0xe9e5dd, tinta: 0x9b5a4a});
  pano('frente', 4.78, 4.88, 1.82, 1.98, G - 0.015, 'liso', 0xaaa59b);

  // ---------- downpipe on the right edge ----------
  caja(9.84, 9.92, 2.95, 6.02, F - 0.08, F, 'metal', 0xc9c7c1);
  caja(9.84, 9.92, 2.87, 2.95, F - 0.08, G, 'metal', 0xc9c7c1);
  caja(9.84, 9.92, 0, 2.9, G - 0.08, G, 'metal', 0xc9c7c1);

  // ---------- fascia, parapets and roof ----------
  caja(0, W, 6.0, 6.52, -0.15, F, 'liso', CORNISA);
  caja(0, W, H, 6.52, F, 0.3, 'liso', CORNISA);
  caja(0, W, 6.52, 6.57, -0.18, 0.33, 'concreto', 0x99978f);
  caja(0, 0.15, H, 6.5, 0.3, 19.9, 'liso', LATERAL);
  caja(W - 0.15, W, H, 6.5, 0.3, 19.9, 'liso', LATERAL);
  caja(0.15, W - 0.15, H, 6.5, 19.75, 19.9, 'liso', LATERAL);
  techo(0.15, W - 0.15, 0.3, 19.75, H + 0.02, 'concreto', 0x96938b);
  // skylight over the middle of the deep plan
  caja(4.0, 6.2, H, 6.5, 9.5, 12.0, 'concreto', 0xaaa79f);
  inclinado(4.05, 6.15, 6.51, 9.55, 6.73, 10.75, 'vidrio', 0x7d8c92);
  inclinado(4.05, 6.15, 6.73, 10.75, 6.51, 11.95, 'vidrio', 0x7d8c92);
  cuad([4.05, 6.5, 9.55], [4.05, 6.5, 11.95], [4.05, 6.73, 10.75], [4.05, 6.73, 10.75], 'metal', 0xaaa79f);
  cuad([6.15, 6.5, 9.55], [6.15, 6.5, 11.95], [6.15, 6.73, 10.75], [6.15, 6.73, 10.75], 'metal', 0xaaa79f);

  // rear single-storey wing roof
  techo(4.8, W, 19.9, 24.05, 3.12, 'concreto', 0x96938b);
  caja(4.8, 4.95, 3.1, 3.35, 19.9, 24.05, 'liso', LATERAL);
  caja(W - 0.15, W, 3.1, 3.35, 19.9, 24.05, 'liso', LATERAL);
  caja(4.95, W - 0.15, 3.1, 3.35, 23.9, 24.05, 'liso', LATERAL);

  // ---------- back facade (inferred) ----------
  const T = {vidrio: VIDRIO, marco: MARCO, nx: 3};
  ventana('fondo', 0.9, 3.7, 4.3, 5.7, 19.9, T);
  ventana('fondo', 5.9, 8.9, 4.3, 5.7, 19.9, T);
  ventana('fondo', 0.6, 2.7, 1.0, 2.5, 19.9, T);
  caja(3.2, 4.1, 0, 2.2, 19.9, 19.95, 'metal', PUERTA);
  ventana('fondo', 5.7, 8.9, 1.0, 2.5, 24.05, {vidrio: VIDRIO, marco: MARCO, nx: 3, saliente: 0.04});
}

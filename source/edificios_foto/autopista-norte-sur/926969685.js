export const medidas = { ancho: 10.3, fondo: 24.8, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.3, F = 5, G = 5.6, B = 17;
  const beige = 0xc4b598, crema = 0xd3c6a8, panel = 0xb9aa8d, junta = 0x968a72;
  const negro = 0x1d1f21, gris = 0xb9bab6, vid = 0x4b5a66, osc = 0x2a2d30;

  // ---------- paved base joining the front yard, house and rear patio ----------
  caja(0, W, 0, 0.08, 0, 24.7, 'concreto', 0xa39b8d);
  for (let i = 1; i < 9; i++) caja(0.35, W - 0.35, 0.08, 0.095, i * 0.55, i * 0.55 + 0.05, 'concreto', 0x857d70);

  // ---------- main volumes ----------
  caja(0, W, 0, 2.95, G, B, 'concreto', beige);
  caja(0, W, 2.9, 6.0, F, B, 'liso', beige);
  caja(0, 0.3, 0, 2.95, F, G, 'concreto', crema);
  caja(W - 0.3, W, 0, 2.95, F, G, 'concreto', crema);
  // rear single-storey wing
  caja(0, 6.2, 0, 2.9, B, 24.6, 'concreto', 0xb5a88f);
  caja(0, 6.3, 2.9, 3.05, B, 24.7, 'concreto', 0x9c9b96);
  // rear patio walls
  caja(W - 0.18, W, 0, 2.4, B, 24.6, 'ladrillo', 0x9a6a52);
  caja(6.2, W, 0, 2.4, 24.42, 24.6, 'ladrillo', 0x9a6a52);

  // ---------- upper floor: joints of the wall panels ----------
  for (const y of [4.25, 4.87, 5.48]) pano('frente', 3.75, 6.4, y, y + 0.025, F - 0.012, 'liso', junta);
  pano('frente', 5.05, 5.075, 3.6, 5.95, F - 0.012, 'liso', junta);

  // ribbed cladding band under the windows
  pano('frente', 0.3, W - 0.3, 2.92, 3.58, F - 0.015, 'liso', panel);
  for (let i = 0; i < 48; i++) {
    const x = 0.36 + i * 0.2;
    caja(x, x + 0.09, 2.92, 3.56, F - 0.055, F, 'liso', crema);
  }
  caja(0.3, W - 0.3, 3.56, 3.63, F - 0.1, F, 'concreto', 0xa99c82);

  // ---------- upper windows: narrow, wide and transomed panes ----------
  const op = { vidrio: vid, marco: negro, grosor: 0.07, saliente: 0.07 };
  const op2 = { vidrio: vid, marco: negro, grosor: 0.07, saliente: 0.07, nx: 1, ny: 1 };
  ventana('frente', 0.75, 1.2, 3.68, 5.45, F, op);
  ventana('frente', 1.2, 2.95, 3.68, 5.45, F, { vidrio: 0x7b8b96, marco: negro, grosor: 0.07, saliente: 0.07 });
  ventana('frente', 2.95, 3.5, 3.68, 5.05, F, op2);
  ventana('frente', 2.95, 3.5, 5.05, 5.45, F, op2);
  ventana('frente', 6.5, 6.85, 3.68, 5.45, F, op);
  ventana('frente', 6.85, 8.45, 3.68, 5.45, F, { vidrio: 0x5d625e, marco: negro, grosor: 0.07, saliente: 0.07 });
  ventana('frente', 8.45, 9.0, 3.68, 5.05, F, op2);
  ventana('frente', 8.45, 9.0, 5.05, 5.45, F, op2);

  // ---------- slanted end fins carrying the eave ----------
  const aleta = (a, b) => {
    const y0 = 2.95, y1 = 5.95, zb = F - 0.08, zt = F - 0.72;
    cuad([a, y0, zb], [b, y0, zb], [b, y1, zt], [a, y1, zt], 'liso', crema);
    cuad([a, y0, zb], [a, y0, F], [a, y1, F], [a, y1, zt], 'liso', crema);
    cuad([b, y0, zb], [b, y0, F], [b, y1, F], [b, y1, zt], 'liso', panel);
    cuad([a, y0, zb], [b, y0, zb], [b, y0, F], [a, y0, F], 'liso', panel);
  };
  aleta(0, 0.28);
  aleta(W - 0.28, W);

  // ---------- eave and low-pitched roof ----------
  caja(0, W, 5.93, 6.0, F - 0.8, F, 'liso', 0x857b69);
  caja(0, W, 6.0, 6.2, F - 0.85, B + 0.2, 'concreto', 0xc3c1b9);
  caja(0, W, 6.12, 6.22, F - 0.95, F - 0.83, 'metal', 0xd2d3cf);
  const R = 11;
  inclinado(0, W, 6.21, F - 0.85, 6.9, R, 'metal', gris);
  inclinado(0, W, 6.9, R, 6.21, B + 0.2, 'metal', gris);
  for (const x of [0, W]) {
    cuad([x, 6.18, F - 0.85], [x, 6.18, B + 0.2], [x, 6.9, R + 0.02], [x, 6.9, R - 0.02], 'liso', 0xa9a18f);
  }
  caja(0, W, 6.86, 6.94, R - 0.12, R + 0.12, 'metal', 0x9fa19f);
  for (let i = 1; i < 13; i++) {
    const x = i * W / 13;
    inclinado(x, x + 0.05, 6.23, F - 0.85, 6.92, R, 'metal', 0x92959a);
    inclinado(x, x + 0.05, 6.92, R, 6.23, B + 0.2, 'metal', 0x92959a);
  }

  // rainwater pipe between the left window and the central panels
  caja(3.62, 3.7, 2.9, 5.95, F - 0.09, F, 'metal', 0xd8d5ca);
  caja(3.62, 3.7, 0, 2.95, F - 0.09, F + 0.01, 'metal', 0xd8d5ca);

  // ---------- recessed ground floor ----------
  pano('frente', 0.3, W - 0.3, 0.08, 0.65, G - 0.015, 'concreto', 0x9b8d76);
  ventana('frente', 0.8, 3.1, 0.85, 2.45, G, { vidrio: 0x35404a, marco: negro, nx: 4, ny: 1 });
  // entrance with security bars
  ventana('frente', 3.95, 5.0, 0.08, 2.5, G, { vidrio: 0x252b30, marco: negro, grosor: 0.09, nx: 2, ny: 1 });
  for (let i = 0; i < 7; i++) caja(4.06 + i * 0.13, 4.09 + i * 0.13, 0.08, 2.45, G - 0.08, G, 'metal', negro);
  caja(3.85, 5.1, 0.08, 0.2, F + 0.1, G, 'concreto', 0x8e877b);
  // red cabinet beside the door
  caja(5.25, 5.65, 1.25, 1.95, G - 0.16, G, 'metal', 0xa33a2c);
  ventana('frente', 6.1, 8.9, 0.95, 2.45, G, { vidrio: 0x35404a, marco: 0xd9d6cc, nx: 4, ny: 1 });
  caja(6.0, 9.0, 0.86, 0.95, G - 0.1, G, 'concreto', crema);

  // ---------- street railing ----------
  const barra = (x) => {
    caja(x, x + 0.055, 0.08, 2.5, 0.08, 0.135, 'metal', negro);
    cuad([x, 2.48, 0.1], [x + 0.055, 2.48, 0.1], [x + 0.055, 2.78, -0.12], [x, 2.78, -0.12], 'metal', negro);
    cuad([x, 2.78, -0.12], [x + 0.055, 2.78, -0.12], [x + 0.04, 2.8, -0.36], [x + 0.015, 2.8, -0.36], 'metal', negro);
  };
  for (let i = 0; i < 46; i++) barra(0.42 + i * 0.207);
  for (const y of [0.18, 2.12, 2.44]) caja(0.3, W, y, y + 0.07, 0.07, 0.15, 'metal', negro);
  for (const x of [3.55, 6.85, W - 0.14]) caja(x, x + 0.14, 0, 2.6, 0.04, 0.18, 'metal', negro);
  caja(4.9, 5.2, 1.05, 1.3, 0.05, 0.16, 'metal', 0x303335);
  // pale corner post
  caja(0, 0.3, 0, 2.95, 0, 0.3, 'concreto', 0xb7b8b5);
  caja(0.3, 0.42, 0, 1.25, 0, 0.22, 'concreto', 0x9aa6b1);

  // coiled razor wire above the spikes
  for (let i = 0; i < 40; i++) {
    const x = 0.35 + i * 0.245;
    cuad([x, 2.74, -0.1], [x + 0.02, 2.74, -0.1], [x + 0.145, 3.02, -0.1], [x + 0.125, 3.02, -0.1], 'metal', 0x8b8e90);
    cuad([x + 0.125, 3.02, -0.1], [x + 0.145, 3.02, -0.1], [x + 0.265, 2.74, -0.1], [x + 0.245, 2.74, -0.1], 'metal', 0x8b8e90);
  }

  // ---------- left side railing on a dark plinth ----------
  caja(0.04, 0.22, 0, 0.75, 0.3, F, 'concreto', 0x45474a);
  for (let i = 0; i < 22; i++) {
    const z = 0.42 + i * 0.207;
    caja(0.1, 0.155, 0.75, 2.5, z, z + 0.055, 'metal', negro);
    cuad([0.12, 2.48, z], [0.12, 2.48, z + 0.055], [0.01, 2.8, z + 0.04], [0.01, 2.8, z + 0.015], 'metal', negro);
  }
  for (const y of [0.85, 2.12, 2.44]) caja(0.09, 0.17, y, y + 0.07, 0.3, F, 'metal', negro);

  // right boundary wall of the front yard
  caja(W - 0.16, W, 0, 2.1, 0.18, F, 'concreto', 0xcfcdc5);
  caja(W - 0.2, W, 2.1, 2.18, 0.18, F, 'concreto', 0xa8a69f);

  // ---------- blank party walls: floor line ----------
  for (const c of [['izq', 0.001], ['der', W - 0.001]]) {
    pano(c[0], F, B, 2.88, 3.0, c[1], 'concreto', 0x9d927c);
  }

  // ---------- rear facade ----------
  for (const x of [0.9, 4.1, 7.3]) {
    ventana('fondo', x, x + 2.0, 3.9, 5.3, B, { vidrio: vid, marco: osc, nx: 3, ny: 1 });
  }
  ventana('fondo', 7.0, 8.0, 0.08, 2.3, B, { vidrio: 0x30383e, marco: osc, nx: 1, ny: 2 });
  ventana('fondo', 8.4, 9.7, 1.0, 2.3, B, { vidrio: vid, marco: osc, nx: 2, ny: 1 });
  ventana('der', 18.5, 20.5, 0.95, 2.3, 6.2, { vidrio: vid, marco: osc, nx: 3, ny: 1 });
  ventana('der', 21.6, 22.6, 0.08, 2.3, 6.2, { vidrio: 0x30383e, marco: osc });
}

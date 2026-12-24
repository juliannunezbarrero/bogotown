export const medidas = { ancho: 13.0, fondo: 17.1, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, D = 17.1, H = 11.5;
  const BL = 0xe9eae9, GR = 0xb4b7bd, JUN = 0x858990, NEG = 0x1d1f22;
  const VID = 0x46524f, MAR = 0x2b2e30, LAD = 0x8d5f4c, CON = 0xa39c90;
  const F = 1.2;   // plane of the white piers
  const G = 1.5;   // recessed plane of the glazing
  const yT = 2.8;  // terrace level

  // ---- main volume ----
  caja(0, W, 0, 10.7, G, D - 0.05, 'liso', BL);
  techo(0.2, W - 0.2, G + 0.1, D - 0.3, 10.72, 'concreto', 0x8f8f8c);

  // ---- front frame: base, piers and lintel ----
  const vanos = [[0.12, 2.45, 3.0], [2.87, 5.6, 4.0], [6.02, 8.8, 4.0], [9.2, 11.65, yT]];
  caja(0, W, 0, yT, F, G, 'liso', BL);
  caja(0, W, 8.8, 9.1, F, G, 'liso', BL);
  let prev = 0;
  for (const [a, b, y] of vanos) {
    caja(prev, a, yT, 8.8, F, G, 'liso', BL);
    if (y > yT) caja(a, b, yT, y, F, G, 'liso', BL);
    prev = b;
  }
  caja(prev, W, yT, 8.8, F, G, 'liso', BL);

  // ---- grey panelled parapet ----
  const P = 1.12;
  caja(0, W, 9.1, H, P, P + 0.3, 'liso', GR);
  caja(0, W, 9.1, 10.7, P + 0.3, G, 'liso', GR);
  caja(0, 0.2, 10.7, H, P + 0.3, D - 0.05, 'liso', GR);
  caja(W - 0.2, W, 10.7, H, P + 0.3, D - 0.05, 'liso', GR);
  caja(0.2, W - 0.2, 10.7, H, D - 0.25, D - 0.05, 'liso', GR);
  pano('frente', 0, W, 11.4, 11.5, P - 0.01, 'metal', 0x73777d);
  pano('frente', 0, W, 9.1, 9.14, P - 0.01, 'liso', JUN);
  pano('frente', 0, W, 10.33, 10.36, P - 0.01, 'liso', JUN);
  for (const x of [2.6, 5.2, 7.8, 10.4, 12.2])
    pano('frente', x - 0.015, x + 0.015, 9.1, 11.4, P - 0.01, 'liso', JUN);

  // ---- main glazing ----
  // entrance bay
  ventana('frente', 0.12, 2.45, 5.6, 8.8, G, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 0.12, 0.75, 3.0, 5.6, G, {vidrio: VID, marco: MAR});
  ventana('frente', 0.75, 1.6, 3.0, 5.6, G, {vidrio: 0x33403f, marco: MAR});
  ventana('frente', 1.6, 2.45, 3.0, 5.6, G, {vidrio: 0x33403f, marco: MAR});
  caja(1.53, 1.56, 3.9, 4.8, G - 0.12, G, 'metal', 0xb9bcbe);
  caja(1.64, 1.67, 3.9, 4.8, G - 0.12, G, 'metal', 0xb9bcbe);
  // two large showroom panes
  ventana('frente', 2.87, 5.6, 4.0, 8.8, G, {vidrio: VID, marco: MAR});
  ventana('frente', 6.02, 8.8, 4.0, 8.8, G, {vidrio: 0x4d5957, marco: MAR});
  // terrace bay, with timber-toned lower part
  ventana('frente', 9.2, 11.65, 6.9, 8.8, G, {vidrio: 0x39454a, marco: MAR, nx: 2});
  ventana('frente', 9.2, 11.65, 4.0, 6.9, G, {vidrio: VID, marco: MAR, nx: 2});
  caja(9.2, 11.65, yT, 4.0, G - 0.06, G, 'liso', 0x79503c);
  for (const x of [9.8, 10.42, 11.04])
    pano('frente', x - 0.02, x + 0.02, yT, 4.0, G - 0.07, 'liso', 0x4e3428);
  // sills
  for (const [a, b] of [[2.87, 5.6], [6.02, 8.8]])
    caja(a - 0.05, b + 0.05, 3.9, 4.0, F - 0.07, G, 'liso', 0xd9dbda);

  // ---- signs ----
  caja(0.1, 4.5, 9.65, 11.05, P - 0.16, P, 'liso', 0xdfe1e4);
  aviso('frente', 1.55, 4.42, 9.8, 10.9, P - 0.18, 'TOYOTA', {fondo: 0xdfe1e4, tinta: 0xc4262e});
  const anillo = (cx, cy, rx, ry, g, z, col) => {
    const n = 20;
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2, u = (i + 1) / n * Math.PI * 2;
      cuad([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z],
           [cx + rx * Math.cos(u), cy + ry * Math.sin(u), z],
           [cx + (rx - g) * Math.cos(u), cy + (ry - g) * Math.sin(u), z],
           [cx + (rx - g) * Math.cos(t), cy + (ry - g) * Math.sin(t), z], 'metal', col);
    }
  };
  anillo(0.87, 10.35, 0.64, 0.45, 0.09, P - 0.18, 0x6d7278);
  anillo(0.87, 10.55, 0.42, 0.18, 0.06, P - 0.185, 0x6d7278);
  anillo(0.87, 10.35, 0.19, 0.4, 0.06, P - 0.19, 0x6d7278);
  caja(6.0, 11.7, 9.65, 11.05, P - 0.16, P, 'liso', 0xdfe1e4);
  aviso('frente', 6.6, 11.1, 9.85, 10.85, P - 0.18, 'Usados', {fondo: 0xdfe1e4, tinta: 0x4a4e54});

  // ---- entrance stairs ----
  const n = 8, z0 = -1.4, paso = 0.23;
  for (let i = 0; i < n; i++) {
    const y0 = i * 3 / n, y1 = (i + 1) * 3 / n, z = z0 + i * paso;
    caja(0, 3.1, y0, y1, z, F, 'ladrillo', LAD);
    caja(0, 3.1, y1 - 0.06, y1, z - 0.03, z + 0.1, 'concreto', 0xa98672);
  }
  // stepped stone side wall between the stairs and the garage
  caja(3.1, 3.5, 0, 1.3, -1.4, -0.7, 'concreto', CON);
  caja(3.1, 3.5, 0, 2.2, -0.7, 0, 'concreto', CON);
  caja(3.1, 3.5, 0, 3.1, 0, F, 'concreto', CON);

  // ---- basement garage gate ----
  pano('frente', 3.5, 9.4, 0, 2.6, F - 0.02, 'liso', 0x17191b);
  caja(3.5, 9.4, 2.55, 2.65, -0.05, 0.05, 'metal', NEG);
  caja(3.5, 9.4, 0.05, 0.15, -0.05, 0.05, 'metal', NEG);
  caja(3.5, 6.2, 0, 2.6, 0.0, 0.04, 'metal', 0x24272a);
  for (let i = 0; i <= 32; i++) {
    const x = 3.53 + i * (5.8 / 32);
    caja(x, x + 0.05, 0, 2.6, -0.04, 0.02, 'metal', NEG);
  }
  for (const x of [3.5, 6.2, 9.28]) caja(x, x + 0.12, 0, 2.7, -0.07, 0.07, 'metal', NEG);

  // ---- raised terrace on the right ----
  caja(9.4, W, 0, yT, 0, F, 'liso', BL);
  caja(7.7, 9.4, 2.65, yT, 0, F, 'liso', BL);
  techo(7.7, W, 0, F, yT + 0.01, 'concreto', 0xa7a39b);
  caja(7.7, W, yT - 0.08, yT + 0.04, -0.06, 0.08, 'concreto', 0xcfcfcb);
  baranda('frente', 7.75, W - 0.05, yT + 0.04, 0.03, {alto: 1.15, color: NEG, cada: 0.16});
  baranda('izq', 0.05, F, yT + 0.01, 7.76, {alto: 1.15, color: NEG, cada: 0.16});
  baranda('der', 0.05, F, yT + 0.01, W - 0.06, {alto: 1.15, color: NEG, cada: 0.16});

  // ---- sides: white walls, grey parapet band ----
  pano('der', G, D - 0.05, 9.1, 10.7, W - 0.005 + 0.004, 'liso', GR);
  caja(W - 0.03, W, 9.1, 10.7, G, D - 0.05, 'liso', GR);
  caja(0, 0.03, 9.1, 10.7, G, D - 0.05, 'liso', GR);

  // ---- back: plain service facade ----
  rejilla(0.8, W - 0.8, 5.2, 7.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.05, {vidrio: VID, marco: MAR, saliente: 0.04, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
  pano('fondo', 1.2, 2.3, 0, 2.2, D - 0.03, 'metal', 0x6f7478);

  // ---- rooftop equipment, set back ----
  caja(8.6, 10.4, 10.7, 11.4, 11, 12.6, 'metal', 0x9a9da0);
  caja(3.0, 4.4, 10.7, 11.3, 12, 13.2, 'metal', 0xa6a9ab);
}

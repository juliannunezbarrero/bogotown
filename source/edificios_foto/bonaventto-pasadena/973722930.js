export const medidas = { ancho: 12.0, fondo: 20.7, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e5e0, BL2 = 0xd9d8d2, NEGRO = 0x1d1c1b, TEJA = 0xb06f4c;
  const MARCO = 0xb39a76, VID = 0x8d979b, GRIS = 0x8d9294;
  const F = 1.1;   // street wall plane
  const H = 3.5;   // house facade plane
  const R = 7.9;   // right side of the two-storey volume

  // ---------- Yard and patio floors ----------
  caja(0, 12, 0, 0.06, F, H, 'concreto', 0x9a958b);
  caja(4.4, 11.95, 0, 0.06, 11.4, 17.5, 'concreto', 0x9a958b);

  // ---------- Main volumes ----------
  caja(0, R, 0, 6.05, H, 12.5, 'liso', BL);
  caja(0, 4.5, 0, 5.4, 12.5, 17.4, 'liso', BL2);
  caja(0, 12, 0, 3.0, 17.4, 20.5, 'liso', BL2);
  caja(R, 11.9, 0, 3.4, H, 11.4, 'liso', BL2);

  // ---------- Street wall ----------
  caja(0, 6.35, 0, 2.75, F, F + 0.25, 'concreto', BL);
  caja(6.35, 11.75, 2.42, 2.75, F, F + 0.25, 'concreto', BL);
  caja(11.75, 12, 0, 2.75, F, F + 0.25, 'concreto', BL);
  caja(0, 0.15, 0, 2.7, F + 0.25, H, 'concreto', BL2);
  caja(11.75, 11.9, 0, 2.85, F + 0.25, H, 'concreto', BL2);
  caja(11.75, 11.9, 0, 2.7, 11.4, 17.4, 'concreto', BL2);

  // Irregular stone base
  caja(0, 6.2, 0, 0.62, F - 0.03, F, 'concreto', 0x9b8f7c);
  const piedra = [0xa99a80, 0x8f8878, 0xb5a78d, 0x9c8a6d, 0x878175];
  for (let i = 0; i < 14; i++) {
    for (let j = 0; j < 2; j++) {
      const w = 6.2 / 14;
      const a = i * w + 0.02, b = (i + 1) * w - 0.02;
      const s = ((i * 7 + j * 5) % 5) * 0.022;
      const y0 = j === 0 ? 0.02 : 0.3 + s;
      const y1 = j === 0 ? 0.27 + s : 0.62 + (((i * 3) % 4) * 0.035);
      const d = ((i + j) % 3) * 0.02;
      cuad([a + d, y0, F - 0.04], [b, y0 + d * 0.5, F - 0.04], [b - d, y1, F - 0.04], [a, y1 - d, F - 0.04],
        'concreto', piedra[(i * 3 + j * 2) % 5]);
    }
  }

  // Meter cabinet, barred box, small grille, letter slot
  caja(4.95, 5.2, 1.75, 2.4, F - 0.12, F, 'metal', 0xd3d5d3);
  caja(5.3, 5.82, 0.15, 0.82, F - 0.07, F, 'metal', 0x2b2d2e);
  for (let i = 0; i < 6; i++) {
    pano('frente', 5.35 + i * 0.08, 5.37 + i * 0.08, 0.2, 0.77, F - 0.08, 'metal', 0x777b7c);
  }
  for (let i = 0; i < 4; i++) {
    pano('frente', 5.35, 5.77, 0.25 + i * 0.15, 0.27 + i * 0.15, F - 0.085, 'metal', 0x777b7c);
  }
  ventana('frente', 5.93, 6.13, 1.65, 1.98, F, {vidrio: 0x59636a, marco: 0x2b2d2e, grosor: 0.025, saliente: 0.06, nx: 3, ny: 2});
  pano('frente', 5.28, 5.62, 1.6, 1.65, F - 0.01, 'liso', 0x3a2d28);
  aviso('frente', 5.88, 6.08, 2.12, 2.28, F - 0.02, '49', {fondo: 0xd8cdb9, tinta: 0x4a3028});
  aviso('frente', 6.12, 6.32, 2.12, 2.28, F - 0.02, '22', {fondo: 0xd8cdb9, tinta: 0x4a3028});
  aviso('frente', 8.5, 8.75, 2.52, 2.64, F - 0.02, '49-22', {fondo: 0x2c5148, tinta: 0xe8eee8});

  // ---------- Wooden door and garage gate, recessed ----------
  caja(6.35, 11.75, 0, 2.42, F + 0.13, F + 0.2, 'metal', NEGRO);
  caja(6.35, 6.45, 0, 2.42, F + 0.03, F + 0.13, 'metal', NEGRO);
  caja(7.4, 7.47, 0, 2.42, F + 0.03, F + 0.13, 'metal', NEGRO);
  caja(6.45, 11.75, 2.37, 2.42, F + 0.03, F + 0.13, 'metal', NEGRO);
  const madera = [0x9e6334, 0xa86c3b, 0x935a2e, 0xb07644, 0x99602f];
  const baja = [0x85674a, 0x8d6f50, 0x7c6046, 0x94775a, 0x826345];
  function tablas(a, b, n) {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x0 = a + i * w + 0.004, x1 = a + (i + 1) * w - 0.004;
      const k = (i * 7 + (i % 3)) % 5;
      const c = 0.52 + ((i * 5) % 4) * 0.04;
      pano('frente', x0, x1, 0.1, c, F + 0.08, 'liso', baja[k]);
      pano('frente', x0, x1, c, 2.36, F + 0.08, 'liso', madera[k]);
      for (let j = 0; j < 3; j++) {
        const y = [0.3, 0.98, 1.75][j], m = (x0 + x1) / 2;
        pano('frente', m - 0.013, m + 0.013, y, y + 0.026, F + 0.07, 'metal', 0x4b3526);
      }
    }
    caja(a, b, 0.1, 2.36, F + 0.085, F + 0.13, 'liso', 0x5a3a20);
    for (const y of [0.285, 0.965, 1.735]) {
      pano('frente', a, b, y, y + 0.008, F + 0.074, 'liso', 0x6c4526);
    }
  }
  tablas(6.47, 7.38, 7);
  tablas(7.49, 11.73, 31);
  caja(7.29, 7.33, 1.12, 1.26, F + 0.03, F + 0.085, 'metal', 0xa58a55);

  // ---------- Clay tile coping ----------
  caja(0, 12, 2.75, 2.8, F - 0.12, F + 0.42, 'concreto', 0x9c7a62);
  cuad([0, 2.8, F - 0.12], [12, 2.8, F - 0.12], [12, 2.98, F + 0.42], [0, 2.98, F + 0.42], 'liso', 0x7e4f38);
  pano('fondo', 0, 12, 2.8, 2.98, F + 0.42, 'concreto', 0x9c7a62);
  const tejas = [0xb8775a, 0xa9674a, 0xc08763, 0x9d6048, 0xb27050];
  const NT = 52, tw = 12 / NT;
  for (let i = 0; i < NT; i++) {
    const c = (i + 0.5) * tw, r = tw * 0.46;
    const px = [-r, -r * 0.6, r * 0.6, r], py = [0, 0.085, 0.085, 0];
    const col = tejas[(i * 3 + (i % 4)) % 5];
    const zf = F - 0.24, zb = F + 0.42, yf = 2.76, yb = 2.98;
    for (let k = 0; k < 3; k++) {
      cuad([c + px[k], yf + py[k], zf], [c + px[k + 1], yf + py[k + 1], zf],
        [c + px[k + 1], yb + py[k + 1], zb], [c + px[k], yb + py[k], zb], 'liso', col);
    }
    cuad([c + px[0], yf, zf + 0.03], [c + px[3], yf, zf + 0.03],
      [c + px[2], yf + 0.08, zf + 0.03], [c + px[1], yf + 0.08, zf + 0.03], 'liso', 0x5d3b2c);
  }
  // Security spikes on the coping
  caja(0, 12, 2.95, 3.08, F + 0.38, F + 0.42, 'concreto', 0xa39a8c);
  for (let i = 0; i < 80; i++) {
    const x = 0.075 + i * 0.15;
    cuad([x - 0.03, 3.07, F + 0.4], [x + 0.03, 3.07, F + 0.4], [x + 0.005, 3.22, F + 0.4], [x - 0.005, 3.22, F + 0.4], 'metal', 0x9b9c94);
  }

  // ---------- Low green roof over the garage ----------
  const verdes = [0x8a9f8d, 0x748b7a];
  for (let i = 0; i < 20; i++) {
    const x0 = R + i * 0.2, x1 = x0 + 0.2;
    cuad([x0, 2.96, F + 0.4], [x1, 2.96, F + 0.4], [x1, 3.43, H + 0.1], [x0, 3.43, H + 0.1], 'metal', verdes[i % 2]);
    techo(x0, x1, H + 0.1, 11.4, 3.42, 'metal', verdes[i % 2]);
  }
  caja(R, 11.9, 3.4, 3.55, H + 0.1, H + 0.25, 'liso', 0xd5d6cf);
  caja(11.75, 11.9, 3.4, 3.6, H + 0.25, 11.4, 'concreto', BL2);

  // ---------- Upper facade ----------
  // Wide window: narrow left light, curtained centre, wooden lattice at right
  caja(4.0, 7.72, 4.28, 4.38, H - 0.12, H, 'liso', 0xcfcac0);
  ventana('frente', 4.1, 4.75, 4.4, 5.6, H, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 1, ny: 2});
  ventana('frente', 4.75, 6.85, 4.4, 5.6, H, {vidrio: 0xa3a9aa, marco: MARCO, grosor: 0.06});
  ventana('frente', 6.85, 7.65, 4.4, 5.6, H, {vidrio: VID, marco: 0xa17b50, grosor: 0.09, nx: 2, ny: 3});
  for (let i = 0; i < 13; i++) {
    const x = 4.9 + i * 0.15;
    pano('frente', x, x + 0.02, 4.47, 5.53, H - 0.035, 'liso', 0xc3c5c3);
  }
  caja(4.0, 7.75, 5.62, 5.72, H - 0.1, H, 'liso', 0xb9ad98);
  // Second bedroom window, behind the tree
  caja(0.7, 3.2, 4.28, 4.38, H - 0.12, H, 'liso', 0xcfcac0);
  ventana('frente', 0.8, 3.1, 4.4, 5.6, H, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // Ground floor behind the street wall
  ventana('frente', 0.8, 3.4, 0.9, 2.3, H, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(5.9, 6.85, 0.06, 2.2, H - 0.05, H, 'liso', 0x7a4d2b);
  ventana('frente', 4.2, 5.5, 0.9, 2.3, H, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Gabled roof ----------
  const Z0 = 3.0, ZR = 8.0, Z1 = 13.0, YE = 5.95, YR = 7.2, XR = R + 0.3;
  const yr = z => YE + (YR - YE) * (1 - Math.abs(z - ZR) / 5);
  const NR = 41, rw = XR / NR;
  for (let i = 0; i < NR; i++) {
    const x0 = i * rw, x1 = (i + 1) * rw;
    const c = i % 2 ? 0xb4b1a8 : 0x96938b;
    cuad([x0, yr(3.45), 3.45], [x1, yr(3.45), 3.45], [x1, YR, ZR], [x0, YR, ZR], 'concreto', c);
    cuad([x0, YE, Z1], [x1, YE, Z1], [x1, YR, ZR], [x0, YR, ZR], 'concreto', c);
    // clay tile edge at the front eave
    const m = (x0 + x1) / 2, t = tejas[(i * 2) % 5];
    cuad([x0, YE, Z0], [m, YE + 0.07, Z0], [m, yr(3.5) + 0.07, 3.5], [x0, yr(3.5), 3.5], 'liso', t);
    cuad([m, YE + 0.07, Z0], [x1, YE, Z0], [x1, yr(3.5), 3.5], [m, yr(3.5) + 0.07, 3.5], 'liso', t);
  }
  caja(0, XR, YR - 0.04, YR + 0.06, ZR - 0.14, ZR + 0.14, 'liso', TEJA);
  // White eave boxes
  caja(0, XR, 5.8, 5.95, Z0 + 0.04, H, 'liso', 0xdedcd5);
  caja(0, XR, 5.8, 5.95, 12.5, Z1 - 0.04, 'liso', 0xdedcd5);
  // Gable walls and sloping barge boards
  for (const x of [0.01, R]) {
    cuad([x, 6.0, H], [x, 6.0, ZR], [x, 6.0, 12.5], [x, YR - 0.02, ZR], 'liso', BL);
  }
  cuad([XR, YE - 0.17, Z0], [XR, YR - 0.17, ZR], [XR, YR + 0.03, ZR], [XR, YE + 0.03, Z0], 'liso', 0xeceae4);
  cuad([XR, YE - 0.17, Z1], [XR, YR - 0.17, ZR], [XR, YR + 0.03, ZR], [XR, YE + 0.03, Z1], 'liso', 0xeceae4);
  cuad([R, YE - 0.15, Z0], [XR, YE - 0.15, Z0], [XR, YR - 0.15, ZR], [R, YR - 0.15, ZR], 'liso', 0xd0cec7);
  cuad([R, YE - 0.15, Z1], [XR, YE - 0.15, Z1], [XR, YR - 0.15, ZR], [R, YR - 0.15, ZR], 'liso', 0xd0cec7);

  // Metal chimney with dark hood
  caja(7.55, 7.77, 6.1, 6.95, 4.3, 4.52, 'metal', 0xb9bcbb);
  caja(7.48, 7.84, 6.93, 7.12, 4.22, 4.6, 'metal', 0x34383a);
  // Grey downpipe at the right corner
  caja(R, R + 0.16, 3.4, 5.85, H + 0.08, H + 0.24, 'metal', 0x737b7e);

  // ---------- Right side ----------
  ventana('der', 6.0, 7.2, 4.3, 5.4, R, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 9.4, 10.4, 4.5, 5.4, R, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Patio facades ----------
  ventana('fondo', 5.0, 7.3, 4.3, 5.5, 12.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 5.0, 7.3, 0.3, 2.3, 12.5, {vidrio: VID, marco: GRIS, nx: 3});
  ventana('der', 13.4, 14.8, 4.0, 5.0, 4.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 15.4, 16.7, 4.0, 5.0, 4.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 13.4, 14.8, 0.9, 2.2, 4.5, {vidrio: VID, marco: MARCO, nx: 2});
  caja(4.5, 4.55, 0.06, 2.15, 15.5, 16.4, 'liso', 0x7a4d2b);
  ventana('frente', 5.6, 7.6, 0.9, 2.2, 17.4, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 9.4, 11.2, 0.9, 2.2, 17.4, {vidrio: VID, marco: MARCO, nx: 2});
  caja(8.1, 9.0, 0.06, 2.15, 17.35, 17.4, 'liso', 0x7a4d2b);

  // ---------- Rear wing roofs and back facade ----------
  techo(0, 4.5, 13.0, 17.4, 5.42, 'concreto', 0x9d9a92);
  caja(0, 0.15, 5.4, 5.65, 13.0, 17.4, 'concreto', BL2);
  caja(4.35, 4.5, 5.4, 5.65, 13.0, 17.4, 'concreto', BL2);
  caja(0.15, 4.35, 5.4, 5.65, 17.25, 17.4, 'concreto', BL2);
  techo(0, 12, 17.4, 20.5, 3.02, 'concreto', 0xa3806a);
  caja(0, 12, 3.0, 3.25, 20.35, 20.5, 'concreto', BL2);
  caja(0, 0.15, 3.0, 3.25, 17.4, 20.35, 'concreto', BL2);
  caja(11.85, 12, 3.0, 3.25, 17.4, 20.35, 'concreto', BL2);
  ventana('fondo', 1.4, 2.8, 1.5, 2.4, 20.5, {vidrio: VID, marco: GRIS, nx: 2});
  ventana('fondo', 8.6, 10.0, 1.5, 2.4, 20.5, {vidrio: VID, marco: GRIS, nx: 2});
  ventana('fondo', 1.4, 3.0, 4.1, 5.0, 17.4, {vidrio: VID, marco: MARCO, nx: 2});
}

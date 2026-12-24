export const medidas = { ancho: 18, fondo: 20.8, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e4, BL2 = 0xd9d9d6, NEG = 0x1d1e22, VID = 0x3b4650, TEJA = 0x9a6a50, TEJA2 = 0xb08468;
  const AZ = 0x8c98ab, ZINC = 0xc9ccce, LAD = 0x9c5a44, TOLDO = 0xb9b7a0, HOJA = 0x3c4a30;

  // ---- Paved forecourt ----
  caja(0, 18, 0, 0.08, 0, 8.6, 'ladrillo', 0xa8796a);

  // ---- Main two-storey house ----
  caja(1.8, 17.9, 0, 6.8, 9.5, 17.5, 'liso', BL);
  caja(1.8, 6.7, 0, 6.8, 8.5, 9.5, 'liso', BL);
  caja(11.2, 17.9, 0, 6.8, 8.5, 9.5, 'liso', BL);
  caja(6.7, 11.2, 0, 5.1, 8.5, 9.5, 'liso', BL);
  caja(6.7, 11.2, 6.45, 6.8, 8.5, 9.5, 'liso', BL);
  // low side strip and rear wing
  caja(0.1, 1.8, 0, 4.3, 8.5, 17.5, 'liso', BL2);
  caja(3, 12, 0, 3.4, 17.5, 20.6, 'liso', BL2);
  caja(2.9, 12.1, 3.4, 3.55, 17.5, 20.7, 'concreto', 0xa9a6a0);

  // ---- Clay tile gable roof ----
  const rx0 = 1.45, rx1 = 18, zE = 7.95, zR = 13, zB = 18.05, yE = 6.75, yR = 8.5;
  inclinado(rx0, rx1, yE, zE, yR, zR, 'ladrillo', TEJA);
  inclinado(rx0, rx1, yE, zB, yR, zR, 'ladrillo', TEJA);
  cuad([rx0, yE - 0.02, zE], [rx1, yE - 0.02, zE], [rx1, yE - 0.02, 8.6], [rx0, yE - 0.02, 8.6], 'liso', 0xcfc8bd);
  cuad([rx0, yE - 0.02, 17.4], [rx1, yE - 0.02, 17.4], [rx1, yE - 0.02, zB], [rx0, yE - 0.02, zB], 'liso', 0xcfc8bd);
  caja(rx0, rx1, 6.65, 6.79, zE, zE + 0.1, 'liso', 0x7b5444);
  caja(rx0, rx1, 6.65, 6.79, zB - 0.1, zB, 'liso', 0x7b5444);
  for (const x of [1.8, 17.9]) {
    cuad([x, 6.75, 8.3], [x, 6.75, 17.7], [x, 8.46, 13], [x, 8.46, 13], 'liso', BL);
  }
  const nT = 62, pT = (rx1 - rx0) / nT;
  for (let i = 0; i < nT; i++) {
    const a = rx0 + i * pT, m = a + pT * 0.35, b = a + pT * 0.7;
    const col = i % 3 === 0 ? TEJA2 : (i % 3 === 1 ? 0xa3725a : 0x8d5f49);
    for (const z of [zE, zB]) {
      cuad([a, yE, z], [m, yE + 0.09, z], [m, yR + 0.09, zR], [a, yR, zR], 'liso', col);
      cuad([m, yE + 0.09, z], [b, yE, z], [b, yR, zR], [m, yR + 0.09, zR], 'liso', col);
    }
  }
  caja(rx0, rx1, 8.42, 8.66, 12.87, 13.13, 'ladrillo', TEJA2);

  // ---- Upper floor windows ----
  const vo = { vidrio: VID, marco: 0xf4f4f2, nx: 4, ny: 1 };
  ventana('frente', 4.3, 6.2, 5.2, 6.45, 8.5, vo);
  ventana('frente', 11.5, 13.4, 5.2, 6.45, 8.5, vo);
  ventana('frente', 14.7, 16.8, 5.2, 6.3, 8.5, vo);
  // recessed central balcony with overgrown planters
  ventana('frente', 6.9, 8.8, 5.15, 6.4, 9.5, { vidrio: VID, marco: 0xf4f4f2, nx: 3 });
  ventana('frente', 9.3, 11.0, 5.15, 6.4, 9.5, { vidrio: VID, marco: 0xf4f4f2, nx: 3 });
  caja(8.9, 9.15, 5.1, 6.45, 8.55, 9.5, 'liso', BL);
  caja(6.75, 11.15, 5.1, 5.35, 8.4, 8.8, 'ladrillo', 0x7c5140);
  for (let i = 0; i < 11; i++) {
    const x = 6.8 + i * 0.395;
    caja(x, x + 0.36, 5.33, 5.6 + ((i * 7) % 5) * 0.07, 8.42 + (i % 2) * 0.06, 8.78, 'liso', i % 3 ? 0x5e4638 : 0x4b4a33);
  }
  // white block at the left, below the eave
  caja(2.3, 3.7, 4.3, 6.2, 7.5, 8.5, 'liso', 0xf0efec);

  // ---- Left wing: garage below, room above ----
  caja(0.2, 6.2, 0, 2.2, 6.3, 8.5, 'liso', BL2);
  caja(0.2, 6.2, 2.2, 4.3, 5, 8.5, 'liso', BL);
  caja(0.2, 0.45, 0, 2.2, 5, 6.3, 'liso', BL);
  caja(5.95, 6.2, 0, 2.2, 5, 6.3, 'liso', BL);
  caja(0.2, 6.2, 2.2, 2.32, 4.9, 5, 'liso', 0xf4f4f2);
  caja(0.65, 1.6, 0.05, 2.0, 6.22, 6.3, 'metal', 0x8a8f94);
  ventana('frente', 1.9, 3.9, 0.9, 2.0, 6.3, { vidrio: 0x2a2d30, marco: 0xf0f0ee, nx: 4 });
  for (let i = 0; i < 9; i++) caja(4.2 + i * 0.18, 4.26 + i * 0.18, 0.05, 2.1, 6.24, 6.3, 'liso', 0xf4f4f2);
  ventana('frente', 0.7, 4.3, 2.95, 3.75, 5, { vidrio: 0x59636b, marco: 0xdadcdc, nx: 4, ny: 3 });
  pano('frente', 0.5, 4.5, 2.5, 2.62, 4.98, 'liso', 0x3a3c40);
  // blue-grey fascia and corrugated roof
  caja(0.1, 7.6, 3.88, 4.5, 4.6, 5.05, 'liso', AZ);
  caja(6.2, 7.6, 3.88, 4.4, 5.05, 8.5, 'liso', BL2);
  inclinado(0.1, 7.6, 4.5, 4.6, 5.08, 8.52, 'metal', ZINC);
  for (const x of [0.12, 7.58]) cuad([x, 4.25, 4.62], [x, 4.25, 8.5], [x, 5.07, 8.5], [x, 4.49, 4.62], 'liso', AZ);
  for (let i = 0; i < 30; i++) {
    const a = 0.12 + i * 0.249;
    cuad([a, 4.505, 4.6], [a + 0.06, 4.55, 4.6], [a + 0.06, 5.13, 8.5], [a, 5.085, 8.5], 'metal', 0xe0e2e3);
    cuad([a + 0.06, 4.55, 4.6], [a + 0.12, 4.505, 4.6], [a + 0.12, 5.085, 8.5], [a + 0.06, 5.13, 8.5], 'metal', 0xa9adb0);
  }

  // ---- Entrance: landing, porch, door ----
  caja(6.2, 10, 0, 1.4, 6.2, 8.5, 'concreto', 0xcac8c3);
  caja(8.6, 9.5, 1.4, 3.6, 8.42, 8.5, 'liso', 0x3a2f2a);
  ventana('frente', 6.9, 8.2, 2.1, 3.6, 8.5, { vidrio: VID, marco: 0xf4f4f2, nx: 3, ny: 2 });
  caja(7.6, 10.1, 3.95, 4.15, 5.7, 8.5, 'liso', 0xf0f0ee);
  inclinado(7.6, 10.1, 4.15, 5.7, 4.6, 8.5, 'metal', 0xd6d8d8);
  caja(7.65, 7.9, 1.4, 3.95, 6.25, 6.5, 'liso', BL);
  caja(9.7, 9.95, 1.4, 3.95, 6.25, 6.5, 'liso', BL);

  // Oblique stair descending toward the street
  const N = 9;
  for (let i = 0; i < N; i++) {
    const t = i / N, z = 1.8 + 4.4 * t, xl = 8 - 1.8 * t;
    caja(xl, xl + 1.95, 0, 0.155 * (i + 1), z, z + 4.4 / N, 'concreto', i % 2 ? 0xbdbbb6 : 0xc8c6c1);
  }
  // White solid balustrade with a curved top
  const S = 10;
  const P = (t) => [8 - 1.8 * t, 0.55 + 1.95 * Math.pow(t, 1.25), 1.6 + 4.6 * t];
  for (let i = 0; i < S; i++) {
    const a = P(i / S), b = P((i + 1) / S), w = 0.2;
    cuad([a[0] - w, 0, a[2]], [b[0] - w, 0, b[2]], [b[0] - w, b[1], b[2]], [a[0] - w, a[1], a[2]], 'liso', 0xf1f0ed);
    cuad([a[0], 0, a[2]], [b[0], 0, b[2]], [b[0], b[1], b[2]], [a[0], a[1], a[2]], 'liso', BL);
    cuad([a[0] - w, a[1], a[2]], [a[0], a[1], a[2]], [b[0], b[1], b[2]], [b[0] - w, b[1], b[2]], 'liso', 0xf7f6f3);
  }
  caja(7.8, 8, 0, 0.55, 1.55, 1.65, 'liso', 0xf1f0ed);
  // metal handrail on the other side
  for (const h of [0.5, 0.95]) {
    cuad([9.85, h + 0.1, 1.9], [9.85, h + 0.16, 1.9], [8.1, h + 1.46, 6.2], [8.1, h + 1.4, 6.2], 'metal', 0x9ea3a6);
  }
  for (let i = 0; i <= 4; i++) {
    const t = i / 4, x = 9.82 - 1.72 * t, z = 1.9 + 4.25 * t;
    caja(x, x + 0.05, 0, 1.08 + 1.3 * t, z, z + 0.05, 'metal', 0x9ea3a6);
  }

  // ---- Right-hand raised terrace ----
  caja(10, 17.8, 0, 1.0, 3, 8.5, 'liso', BL);
  techo(10, 17.8, 3, 8.5, 1.01, 'concreto', 0x9b8f86);
  for (let i = 0; i < 6; i++) {
    const x = 10.15 + i * 1.27;
    caja(x, x + 1.12, 1.0, 1.55, 3.1, 3.6, 'liso', 0x2c2c2f);
    for (let k = 0; k < 4; k++) {
      caja(x + k * 0.28, x + 0.26 + k * 0.28, 1.5, 2.0 + ((i * 3 + k * 5) % 7) * 0.08, 3.14 + (k % 2) * 0.08, 3.52, 'liso', (i + k) % 3 ? HOJA : 0x55603c);
    }
  }
  rejilla(10.3, 17.6, 1.1, 3.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 8.5, { vidrio: 0x2b3238, marco: NEG, nx: 2, ny: 2 });
  }, { margenX: 0.12, margenY: 0.02 });

  // Dark steel canopy with beige awning
  const cx0 = 9.9, cx1 = 17.95, cz = 0.9, cy = 3.35, ty = 4.45;
  cuad([cx0, cy, cz], [cx1, cy, cz], [cx1, ty, 8.5], [cx0, ty, 8.5], 'liso', TOLDO);
  caja(cx0, cx1, cy - 0.2, cy + 0.02, cz - 0.08, cz + 0.04, 'metal', NEG);
  caja(cx0, cx1, 4.2, 4.5, 8.38, 8.5, 'metal', NEG);
  for (let i = 0; i <= 6; i++) {
    const x = cx0 + i * (cx1 - cx0 - 0.1) / 6;
    cuad([x, cy + 0.03, cz], [x + 0.1, cy + 0.03, cz], [x + 0.1, ty + 0.03, 8.5], [x, ty + 0.03, 8.5], 'metal', i === 0 ? NEG : 0x8f8e7c);
    cuad([x, cy - 0.18, cz], [x, cy + 0.03, cz], [x, ty + 0.03, 8.5], [x, ty - 0.18, 8.5], 'metal', NEG);
  }
  for (const x of [10, 13.9, 17.65]) caja(x, x + 0.12, 0, cy, cz - 0.06, cz + 0.06, 'metal', NEG);

  // ---- Side boundary walls ----
  caja(0, 0.22, 0, 2.65, 0, 5, 'ladrillo', LAD);
  caja(0, 0.3, 0, 2.75, 0, 0.35, 'ladrillo', 0xa9634b);
  caja(0.5, 0.75, 0, 1.6, 1.1, 5, 'liso', 0xf0efec);
  caja(17.82, 18, 0, 2.7, 0, 8.5, 'liso', BL);

  // ---- Black street fence ----
  caja(0.3, 17.82, 2.3, 2.48, 0.04, 0.14, 'metal', NEG);
  caja(0.3, 17.82, 2.1, 2.15, 0.05, 0.13, 'metal', NEG);
  caja(0.3, 17.82, 0.1, 0.22, 0.04, 0.14, 'metal', NEG);
  caja(0.3, 17.82, 1.05, 1.1, 0.05, 0.13, 'metal', NEG);
  for (let i = 0; i < 103; i++) {
    const x = 0.4 + i * 0.169;
    caja(x, x + 0.03, 0.12, 2.35, 0.075, 0.105, 'metal', NEG);
  }
  for (const x of [0.3, 4.6, 9, 11, 13.4, 17.68]) caja(x, x + 0.14, 0, 2.6, 0.02, 0.16, 'metal', NEG);
  // razor-wire coils on top
  for (let i = 0; i < 44; i++) {
    const c = 0.65 + i * 0.388, r = 0.24;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4, q = r - 0.018;
      const y = 2.7;
      cuad([c + r * Math.cos(a), y + r * Math.sin(a), 0.09], [c + r * Math.cos(b), y + r * Math.sin(b), 0.09],
        [c + q * Math.cos(b), y + q * Math.sin(b), 0.09], [c + q * Math.cos(a), y + q * Math.sin(a), 0.09], 'metal', 0xb4b8bb);
    }
  }

  // ---- Rear facade ----
  for (const x of [3, 6.6, 10.2, 13.8]) {
    ventana('fondo', x, x + 1.9, 4.9, 6.2, 17.5, vo);
  }
  ventana('fondo', 13.2, 14.8, 1.0, 2.4, 17.5, vo);
  caja(15.6, 16.5, 0, 2.2, 17.5, 17.56, 'liso', 0x6b6d70);
  ventana('fondo', 4.2, 6.4, 1.0, 2.4, 20.6, vo);
  ventana('fondo', 8.2, 10.4, 1.0, 2.4, 20.6, vo);
}

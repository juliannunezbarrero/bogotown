export const medidas = { ancho: 39.9, fondo: 19.3, alto: 37.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xbab4a8, CLARO = 0xd9d4c8, SOF = 0xa7a398, BLANCO = 0xe6edf0;
  const VID = 0x54789a, VID2 = 0x7fa6bf, TOLDO = 0x9cc3cd, OSC = 0x25323c, MET = 0x9aa3a8;
  const B = 6.6, H = 3.5, N = 8, TOP = B + H * N; // 34.6

  // ---------- main volumes ----------
  caja(5.7, 35.7, 0, TOP, 1.6, 19.2, 'concreto', CON);
  caja(35.7, 38.5, 0, TOP, 1.9, 19.2, 'concreto', CON);
  // corner piers
  caja(5.6, 7.5, 0, TOP + 0.9, 1.5, 2.9, 'concreto', 0xc2bcb0);
  caja(37.1, 38.7, 0, TOP + 0.9, 1.84, 2.9, 'concreto', 0xc2bcb0);
  // solid concrete base beside the piers
  caja(7.5, 9.2, 0, B - 0.4, 1.52, 1.7, 'concreto', 0xc2bcb0);
  caja(35.7, 37.1, 0, B - 0.4, 1.85, 2.0, 'concreto', 0xc2bcb0);

  // ---------- front curtain wall ----------
  for (let i = 0; i < N; i++) {
    const y = B + H * i;
    // spandrels
    pano('frente', 9.2, 35.7, y - 0.45, y + 1.0, 1.57, 'vidrio', VID2);
    // office windows
    ventana('frente', 9.2, 35.7, y + 1.0, y + 3.05, 1.6,
      { vidrio: VID, marco: 0x8fa3b0, grosor: 0.06, saliente: 0.05, nx: 18, ny: 1 });
    // white sill lines
    caja(9.2, 35.7, y + 0.96, y + 1.05, 1.47, 1.6, 'metal', BLANCO);
    caja(9.2, 35.7, y + 0.3, y + 0.36, 1.49, 1.6, 'metal', BLANCO);
    // projecting glass sunshade
    caja(9.2, 35.7, y + 3.08, y + 3.15, 0.15, 1.6, 'vidrio', TOLDO);
    caja(9.2, 35.7, y + 3.05, y + 3.18, 0.09, 0.15, 'metal', 0xb9cdd3);
    for (let k = 0; k < 10; k++) {
      const x = 9.4 + k * 2.89;
      caja(x, x + 0.07, y + 2.96, y + 3.08, 0.35, 1.6, 'metal', MET);
    }
    // smooth glass strips at both ends
    pano('frente', 7.5, 9.2, y - 0.45, y + 3.05, 1.57, 'vidrio', VID2);
    pano('frente', 35.7, 37.1, y - 0.45, y + 3.05, 1.87, 'vidrio', VID2);
    for (const d of [0.33, 1.0]) {
      caja(7.5, 9.2, y + d - 0.04, y + d + 0.04, 1.5, 1.6, 'metal', BLANCO);
      caja(35.7, 37.1, y + d - 0.04, y + d + 0.04, 1.85, 1.9, 'metal', BLANCO);
    }
  }
  for (const x of [7.5, 9.14]) caja(x, x + 0.06, B - 0.4, TOP, 1.51, 1.6, 'metal', MET);
  caja(37.04, 37.1, B - 0.4, TOP, 1.85, 1.9, 'metal', MET);

  // ---------- front ground floor ----------
  ventana('frente', 9.2, 35.7, 5.15, B - 0.45, 1.6,
    { vidrio: OSC, marco: 0x3b454b, grosor: 0.06, nx: 12, ny: 1 });
  caja(9.2, 35.7, 3.3, 5.15, 1.5, 1.6, 'liso', 0x71878a);
  for (let k = 1; k < 12; k++) {
    const x = 9.2 + k * 26.5 / 12;
    pano('frente', x - 0.02, x + 0.02, 3.3, 5.15, 1.49, 'metal', 0x51656a);
  }
  caja(9.2, 35.7, 3.2, 3.32, 1.4, 1.6, 'metal', 0xaeb5b5);
  caja(9.2, 35.7, 0, 0.15, 1.45, 1.6, 'concreto', 0xa59f95);
  // Bancolombia
  ventana('frente', 9.2, 14, 0.15, 3.2, 1.6, { vidrio: 0x5b7078, marco: 0xb4bbbb, nx: 2, ny: 1 });
  ventana('frente', 14, 16.5, 0.15, 3.2, 1.6, { vidrio: 0x2b2a28, marco: 0xc2c7c7, nx: 3, ny: 1 });
  ventana('frente', 16.5, 24.5, 0.15, 3.2, 1.6, { vidrio: 0x5b7078, marco: 0xb4bbbb, nx: 3, ny: 1 });
  aviso('frente', 16.8, 21.2, 2.5, 3.12, 1.5, 'Bancolombia', { fondo: 0x4b5d63, tinta: 0xffffff });
  const cols = [0xe8742c, 0x6a4fc0, 0xe3c92e, 0x7fb0ea, 0xd79be0, 0x62c48c];
  const onda = (x0, x1, n) => {
    const w = (x1 - x0) / n;
    for (let k = 0; k < n; k++) {
      for (let r = 0; r < 3; r++) {
        const a = x0 + k * w + 0.08 * r, b = a + w * 0.84;
        const y = 1.2 + r * 0.38 + 0.14 * Math.sin(k * 1.7 + r);
        const s = 0.13 * Math.cos(k * 1.7 + r);
        cuad([a, y, 1.52], [b, y + s, 1.52], [b, y + s + 0.24, 1.52], [a, y + 0.24, 1.52],
          'liso', cols[(k * 2 + r) % 6]);
      }
    }
  };
  onda(9.4, 13.8, 3);
  onda(16.7, 24.3, 5);
  // Pan Pa' Ya!
  ventana('frente', 24.5, 28.9, 0.15, 3.2, 1.6, { vidrio: 0x3a2a26, marco: 0x9b9f9f, nx: 2, ny: 1 });
  ventana('frente', 28.9, 31.4, 0.15, 3.2, 1.6, { vidrio: 0x4a3526, marco: 0xc2c7c7, nx: 2, ny: 1 });
  ventana('frente', 31.4, 35.7, 0.15, 3.2, 1.6, { vidrio: 0x4b4a42, marco: 0xc2c7c7, nx: 3, ny: 1 });
  aviso('frente', 27.4, 33.6, 3.6, 4.85, 1.47, "Pan Pa' Ya!", { fondo: 0xc3222c, tinta: 0xffffff });

  // ---------- side facades: concrete bands and ribbon windows ----------
  const lados = [
    { c: 'der', w: 38.5, o: 39.7, s: 1 },
    { c: 'izq', w: 5.7, o: 4.5, s: -1 }
  ];
  const cajaX = (a, b, y0, y1, z0, z1, m, c) => caja(Math.min(a, b), Math.max(a, b), y0, y1, z0, z1, m, c);
  for (const L of lados) {
    for (let i = 0; i < N; i++) {
      const y = B + H * i;
      cajaX(L.w, L.o, y + 0.1, y + 1.25, 2.5, 16.8, 'concreto', CLARO);
      // sloping soffit under the band
      cuad([L.o, y + 0.1, 2.5], [L.o, y + 0.1, 16.8], [L.w, y - 0.42, 16.8], [L.w, y - 0.42, 2.5], 'concreto', SOF);
      cajaX(L.w, L.o + 0.07 * L.s, y + 0.04, y + 0.12, 2.45, 16.85, 'metal', 0xb3afa5);
      ventana(L.c, 2.95, 16.6, y + 1.25, y + 3.05, L.w,
        { vidrio: 0x46545a, marco: 0x81888a, grosor: 0.06, nx: 10, ny: 1 });
      // light opaque panels and blinds between the panes
      for (let k = 0; k < 10; k++) {
        if ((k * 3 + i * 5) % 7 === 1 && i < 6) {
          const z = 2.95 + k * 1.365;
          cajaX(L.w, L.w + 0.07 * L.s, y + 1.3, y + 3.0, z + 0.06, z + 1.3, 'liso', 0xb9bcb5);
        }
      }
      // rear service core louvres
      for (let k = 0; k < 6; k++) {
        const yy = y + 0.2 + k * 0.5;
        cajaX(L.w, L.w + 0.22 * L.s, yy, yy + 0.1, 17.1, 18.9, 'metal', 0xc3c0b7);
      }
    }
    // roof eave
    cajaX(L.w - L.s, L.o, TOP - 0.05, TOP + 0.45, 2.5, 19.2, 'concreto', 0xaaa498);
    for (let k = 0; k < 16; k++) {
      const z = 2.9 + k;
      cajaX(L.w, L.o - 0.1 * L.s, TOP - 0.2, TOP - 0.05, z, z + 0.14, 'concreto', 0x8f8a80);
    }
  }

  // ---------- right side ground floor ----------
  ventana('der', 2.95, 9, 0.15, 3.3, 38.5, { vidrio: 0x5a665f, marco: 0xb9bcb8, nx: 4, ny: 1 });
  caja(38.5, 38.6, 3.3, 6.0, 2.95, 9, 'liso', 0x8f7850);
  for (let k = 0; k < 24; k++) {
    const z = 3.0 + k * 0.25;
    caja(38.6, 38.68, 3.35, 5.95, z, z + 0.1, 'liso', 0xc6ab78);
  }
  aviso('der', 4.2, 7.8, 4.0, 5.0, 38.72, "Pan Pa' Ya!", { fondo: 0xa88f60, tinta: 0xffffff });
  caja(38.5, 38.75, 0, 6.1, 9, 9.35, 'concreto', CON);
  ventana('der', 9.35, 15.7, 0.1, 5.9, 38.5, { vidrio: 0x2f3a3c, marco: 0x8b9190, nx: 4, ny: 2 });
  caja(38.5, 39.5, 3.1, 3.25, 11, 14, 'metal', 0x7d8483);
  caja(38.5, 39.5, 0, 6.65, 15.8, 16.8, 'concreto', CLARO);
  for (let k = 0; k < 11; k++) {
    caja(38.5, 38.72, 0.5 + k * 0.5, 0.62 + k * 0.5, 17.1, 18.9, 'metal', 0xc3c0b7);
  }

  // ---------- left low annex ----------
  caja(0.3, 5.7, 0, 3.7, 5, 19.2, 'concreto', 0xb0aaa0);
  caja(0.3, 5.7, 3.7, 4.0, 4.7, 19.2, 'concreto', CLARO);
  ventana('frente', 0.5, 5.5, 0.15, 3.2, 5, { vidrio: 0x4a5a60, marco: 0xc2c7c7, nx: 4, ny: 1 });
  ventana('izq', 2.95, 4.9, 0.6, 3.2, 5.7, { vidrio: 0x4a5a60, marco: 0x9b9f9f, nx: 2, ny: 1 });

  // ---------- back facade ----------
  for (let i = 0; i < N; i++) {
    const y = B + H * i;
    ventana('fondo', 8, 20, y + 1.2, y + 3.0, 19.2, { vidrio: 0x46545a, marco: 0x81888a, nx: 8, ny: 1 });
    ventana('fondo', 24, 36, y + 1.2, y + 3.0, 19.2, { vidrio: 0x46545a, marco: 0x81888a, nx: 8, ny: 1 });
    pano('fondo', 5.7, 38.5, y - 0.05, y + 0.05, 19.22, 'concreto', 0x918c82);
  }
  ventana('fondo', 9, 19, 1, 3.2, 19.2, { vidrio: OSC, marco: 0x81888a, nx: 6, ny: 1 });
  pano('fondo', 26, 31, 0, 3.4, 19.23, 'metal', 0x858b8c);

  // ---------- roof ----------
  techo(5.7, 38.5, 2.9, 19.2, TOP + 0.03, 'concreto', 0x8f8b83);
  caja(5.7, 38.5, TOP, TOP + 0.45, 18.9, 19.2, 'concreto', CON);
  caja(15, 28, TOP, TOP + 2.3, 9.5, 16.5, 'concreto', 0xb0aaa0);
  caja(14.8, 28.2, TOP + 2.3, TOP + 2.45, 9.3, 16.7, 'concreto', 0x99948a);
  pano('frente', 16, 27, TOP + 0.6, TOP + 1.8, 9.47, 'metal', 0x7c8283);
  caja(31, 34, TOP, TOP + 1.3, 11, 14, 'metal', MET);
  caja(9, 11.5, TOP, TOP + 1.2, 11, 13.5, 'metal', MET);

  // ---------- front steel and louvre crown ----------
  const zc = 1.93, yc = TOP + 2.4;
  for (let k = 0; k <= 16; k++) {
    const x = 7.5 + k * 1.845;
    caja(x, x + 0.08, TOP, yc, zc, zc + 0.12, 'metal', 0xb5bcc0);
    // triangular braces reaching back to the roof
    cuad([x + 0.04, yc, zc + 0.1], [x + 0.04, yc - 0.16, zc + 0.1],
      [x + 0.04, TOP, 4.3], [x + 0.04, TOP, 4.5], 'metal', 0x9da4a8);
  }
  for (let k = 0; k < 9; k++) {
    const y = TOP + 0.25 + k * 0.25;
    caja(7.5, 37.1, y, y + 0.05, zc - 0.02, zc + 0.06, 'metal', 0xd3dadd);
  }
  caja(7.5, 37.1, yc - 0.08, yc + 0.04, zc - 0.02, zc + 0.16, 'metal', 0xb5bcc0);
  caja(7.5, 35.7, TOP - 0.1, TOP + 0.2, 1.5, 1.95, 'metal', 0xc9d3d6);
  caja(35.7, 37.1, TOP - 0.1, TOP + 0.2, 1.86, 2.1, 'metal', 0xc9d3d6);
}

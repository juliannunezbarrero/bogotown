export const medidas = { ancho: 11.9, fondo: 8.0, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2b2e, POSTE = 0x1b1b1d, MARRON = 0x6b5340, BLANCO = 0xd3d5d6;
  const GRIS = 0xa9abac, CONC = 0x8f8c86, VERDE = 0x2f9c86, LADR = 0x9a5f45;

  // ground slab following the lot outline
  caja(0.02, 11.88, 0, 0.06, 0.95, 7.75, 'concreto', 0x85827c);
  caja(4.22, 11.88, 0, 0.06, 0.13, 0.95, 'concreto', 0x85827c);

  // ---------- black tarpaulin hoarding along the street ----------
  function lona(x0, x1, z, n) {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w;
      const h0 = 2.22 + 0.05 * Math.sin(i * 2.1), h1 = 2.22 + 0.05 * Math.sin(i * 2.1 + 1.6);
      const tonos = [0x2b2b2e, 0x353539, 0x29292c, 0x323236];
      const k = 4;
      for (let j = 0; j < k; j++) {
        const u0 = j / k, u1 = (j + 1) / k;
        const xa = a + w * u0, xb = a + w * u1;
        const za = z + (j % 2 ? 0.07 : 0.02), zb = z + (j % 2 ? 0.02 : 0.07);
        const sag = u => h0 + (h1 - h0) * u - 0.08 * Math.sin(Math.PI * u);
        cuad([xa, 0.05, za], [xb, 0.05, zb], [xb, sag(u1), zb], [xa, sag(u0), za], 'liso', tonos[(i + j) % 4]);
      }
      caja(a, a + 0.05, 0, 2.36, z, z + 0.07, 'metal', POSTE);
    }
    caja(x1 - 0.05, x1, 0, 2.36, z, z + 0.07, 'metal', POSTE);
    caja(x0, x1, 2.1, 2.14, z + 0.06, z + 0.1, 'metal', POSTE);
    caja(x0, x1, 0.12, 0.16, z + 0.06, z + 0.1, 'metal', POSTE);
  }
  lona(0.02, 4.24, 0.94, 4);
  lona(4.24, 11.86, 0.14, 7);
  // hoarding return where the lot line steps
  caja(4.22, 4.27, 0, 2.2, 0.16, 1.0, 'liso', NEGRO);
  // tall thin poles rising from the hoarding
  caja(10.1, 10.16, 0, 5.4, 0.2, 0.26, 'metal', POSTE);
  caja(4.9, 4.96, 0, 5.5, 0.2, 0.26, 'metal', POSTE);
  caja(11.74, 11.87, 0, 3.3, 0.15, 0.28, 'metal', POSTE);

  // ---------- right side: low worn wall with green tarpaulin ----------
  caja(11.72, 11.87, 0, 0.95, 0.28, 7.72, 'concreto', 0x77756f);
  for (let i = 0; i < 6; i++) {
    const z = 0.5 + i * 1.2;
    pano('der', z, z + 0.65, 0.35 + 0.1 * (i % 3), 0.8, 11.88, 'concreto', i % 2 ? 0xb5b2aa : 0x9c9992);
  }
  for (let i = 0; i < 24; i++) {
    const a = 0.28 + i * 0.31, b = a + 0.31;
    const xa = i % 2 ? 11.86 : 11.79, xb = i % 2 ? 11.79 : 11.86;
    const ya = 2.45 + 0.06 * Math.sin(i * 0.9), yb = 2.45 + 0.06 * Math.sin((i + 1) * 0.9);
    cuad([xa, 0.92, a], [xb, 0.92, b], [xb, yb, b], [xa, ya, a], 'liso', i % 2 ? VERDE : 0x278873);
  }
  for (let i = 0; i < 7; i++) caja(11.74, 11.79, 0.9, 2.5, 0.35 + i * 1.2, 0.4 + i * 1.2, 'metal', POSTE);

  // ---------- left party wall ----------
  caja(0.02, 0.16, 0, 2.65, 2.4, 7.72, 'concreto', 0x86847f);
  caja(0.02, 0.1, 0, 2.2, 1.0, 2.4, 'liso', NEGRO);

  // ---------- ground storey, recessed behind the hoarding ----------
  caja(0.16, 11.72, 0, 2.65, 4.4, 7.7, 'concreto', 0x716e69);
  rejilla(0.5, 11.4, 0.7, 2.45, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4.4, { vidrio: 0x3b464c, marco: 0x4a4a4a, nx: 2, ny: 1 });
  }, { margenX: 0.2, margenY: 0.05 });
  // remaining slab with a broken edge
  caja(0.02, 11.87, 2.65, 2.95, 2.5, 7.72, 'concreto', CONC);
  for (let i = 0; i < 7; i++) {
    const x = 7.3 + i * 0.63;
    caja(x, x + 0.5, 2.62 + 0.05 * (i % 2), 2.98 + 0.07 * (i % 3), 2.38, 2.56, 'concreto', i % 2 ? 0xa39c8f : 0x7d766c);
  }
  for (let i = 0; i < 6; i++) {
    const x = 0.2 + i * 2.27;
    caja(x, x + 0.25, 0, 2.66, 2.55, 2.8, 'concreto', 0x7c7872);
  }
  // dark grating at the left bay
  for (let i = 0; i < 9; i++) caja(0.1 + i * 0.11, 0.14 + i * 0.11, 2.9, 3.85, 2.52, 2.56, 'metal', POSTE);
  caja(0.05, 1.05, 3.8, 3.86, 2.51, 2.57, 'metal', POSTE);

  // ---------- brown panels ----------
  caja(1.0, 4.8, 2.6, 4.3, 2.4, 2.51, 'liso', MARRON);
  caja(1.0, 1.1, 2.9, 4.3, 2.5, 5.0, 'liso', 0x5d4838);
  for (let i = 1; i < 3; i++) caja(1.0 + i * 1.27, 1.02 + i * 1.27, 2.6, 4.3, 2.385, 2.41, 'liso', 0x55412f);
  caja(1.0, 4.8, 4.26, 4.32, 2.38, 2.53, 'liso', 0x7c6450);
  caja(4.8, 7.3, 2.6, 3.42, 2.42, 2.52, 'liso', 0x705640);
  caja(6.0, 6.03, 2.6, 3.42, 2.405, 2.43, 'liso', 0x55412f);
  pano('frente', 6.35, 6.6, 2.68, 2.92, 2.41, 'liso', 0xd8b53a);
  pano('frente', 3.5, 3.75, 2.68, 2.9, 2.37, 'liso', 0xd8b53a);

  // ---------- brick stubs left from the demolition ----------
  caja(5.2, 5.5, 2.93, 4.6, 3.0, 3.3, 'ladrillo', LADR);
  caja(8.05, 8.4, 2.93, 4.4, 3.0, 3.35, 'ladrillo', LADR);
  caja(8.4, 9.5, 2.93, 3.75, 3.1, 3.3, 'concreto', 0xb0aca2);
  caja(11.45, 11.75, 2.93, 4.7, 5.6, 5.9, 'ladrillo', LADR);
  cuad([10.6, 3.6, 2.7], [10.75, 3.7, 2.7], [11.7, 2.95, 2.7], [11.5, 2.92, 2.7], 'liso', 0xb9b4a8);
  caja(9.4, 10.7, 2.93, 3.12, 2.7, 3.2, 'liso', 0x8b7358);

  // ---------- upper left grey, glazed volume ----------
  caja(0.02, 1.15, 2.93, 6.0, 4.6, 7.7, 'liso', GRIS);
  caja(0.02, 1.2, 5.96, 6.06, 4.5, 7.72, 'metal', 0x77797a);
  ventana('frente', 0.14, 1.04, 4.0, 5.8, 4.6, { vidrio: 0x9fb0b8, marco: 0xd0d2d2, nx: 2, ny: 3 });
  ventana('der', 4.9, 7.3, 4.6, 5.7, 1.15, { vidrio: 0x9fb0b8, marco: 0xd0d2d2, nx: 4, ny: 1 });

  // ---------- white steel frame ----------
  const xs = [1.3, 2.5, 3.7, 4.9, 6.1, 7.3, 8.5], zs = [2.65, 4.3, 5.9, 7.4];
  const t = 0.04;
  for (const z of zs) {
    for (const x of xs) caja(x - t, x + t, 2.93, 6.15, z - t, z + t, 'metal', BLANCO);
    caja(1.26, 8.54, 6.08, 6.18, z - t, z + t, 'metal', BLANCO);
    caja(1.26, 8.54, 5.62, 5.68, z - 0.03, z + 0.03, 'metal', BLANCO);
  }
  for (const x of xs) {
    caja(x - t, x + t, 6.08, 6.16, 2.61, 7.44, 'metal', BLANCO);
    caja(x - 0.03, x + 0.03, 5.62, 5.67, 2.61, 7.44, 'metal', BLANCO);
  }
  // purlins
  for (let i = 0; i < 6; i++) {
    const z = 3.2 + i * 0.75;
    caja(1.26, 8.54, 6.15, 6.2, z, z + 0.04, 'metal', 0xc2c5c7);
  }
  // truss webs on the front and rear frames
  for (const z of [2.65, 7.4]) {
    for (let i = 0; i < 12; i++) {
      const a = 1.3 + i * 0.6, b = a + 0.6;
      const ya = i % 2 ? 6.1 : 5.64, yb = i % 2 ? 5.64 : 6.1;
      cuad([a, ya, z], [b, yb, z], [b, yb + 0.04, z], [a, ya + 0.04, z], 'metal', BLANCO);
    }
  }
  // leaning braces
  cuad([7.3, 5.6, 2.66], [7.38, 5.6, 2.66], [7.98, 2.95, 2.66], [7.9, 2.95, 2.66], 'metal', BLANCO);
  cuad([4.9, 5.6, 2.66], [4.97, 5.6, 2.66], [5.6, 2.95, 2.66], [5.53, 2.95, 2.66], 'metal', BLANCO);

  // ---------- light sheet wall at the back, sloping top ----------
  const X0 = 1.15, X1 = 11.86, ZF = 7.5, ZB = 7.7;
  const alt = x => x < 4.8 ? 5.5 : 5.5 + (x - 4.8) / (X1 - 4.8) * 1.05;
  const tramos = [X0, 4.8, X1];
  for (let i = 0; i < 2; i++) {
    const a = tramos[i], b = tramos[i + 1], ha = alt(a), hb = alt(b);
    const col = i ? 0xc3c6c8 : 0xb3b6b8;
    cuad([a, 2.9, ZF], [b, 2.9, ZF], [b, hb, ZF], [a, ha, ZF], 'liso', col);
    cuad([a, 2.9, ZB], [b, 2.9, ZB], [b, hb, ZB], [a, ha, ZB], 'liso', 0xa3a6a7);
    cuad([a, ha, ZF], [b, hb, ZF], [b, hb, ZB], [a, ha, ZB], 'metal', 0x8b8e90);
  }
  cuad([X1, 2.9, ZF], [X1, 2.9, ZB], [X1, alt(X1), ZB], [X1, alt(X1), ZF], 'liso', 0xb3b6b8);
  for (let i = 0; i < 26; i++) {
    const x = 1.4 + i * 0.4;
    caja(x, x + 0.04, 2.93, alt(x) - 0.03, ZF - 0.03, ZF + 0.01, 'liso', 0xafb3b5);
  }
  // grey lower wall along the right rear, under the sheet wall line
  caja(11.7, 11.86, 2.93, 5.1, 5.0, 7.6, 'liso', 0xaeb1b3);
  caja(11.66, 11.88, 5.08, 5.16, 4.98, 7.6, 'metal', 0x85888a);
  // small roof box above the sheet wall
  caja(10.2, 11.2, 6.15, 6.6, 7.45, 7.72, 'metal', 0x7f8a92);

  // ---------- back: blank party wall with small vents ----------
  for (let i = 0; i < 4; i++) {
    const x = 1.6 + i * 2.6;
    ventana('fondo', x, x + 0.9, 1.7, 2.3, 7.7, { vidrio: 0x3b464c, marco: 0x6a6a6a, saliente: 0.03, nx: 2 });
  }
}

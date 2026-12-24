export const medidas = { ancho: 26.4, fondo: 15.8, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, SOFITO = 0xd6d7d6, GRIS = 0x9c9c98, CONC = 0xa3a29c;
  const NEGRO = 0x1d1d1f, VID = 0x39444a, CUB = 0xb4b5b3, CANTO = 0x8f9294, PISO = 0xa9a9a6, CORT = 0xaaa595;

  // ---------- folded roof planes ----------
  const top1 = x => x < 7.2 ? 4.7 + 0.65 * (x / 7.2) : 5.35 - 0.6 * (x - 7.2) / 8.4;
  const top2 = x => x < 18.6 ? 6.7 + 0.5 * (x - 14.8) / 3.8 : 7.2 - 1.1 * (x - 18.6) / 7.7;
  const H = 0.95;
  const cielo1 = x => top1(x) - H;
  const cielo2 = x => top2(x) - H;
  // curved soffit: section [advance towards the wall, drop]
  const perfil = [[0, 0], [0, 0.1], [0.05, 0.28], [0.16, 0.48], [0.36, 0.7], [0.66, 0.87], [1, H]];
  const alero = (ext, int, top) => {
    const n = ext.length;
    const pt = (i, k) => {
      const t = perfil[k][0];
      const x = ext[i][0] + (int[i][0] - ext[i][0]) * t;
      const z = ext[i][1] + (int[i][1] - ext[i][1]) * t;
      return [x, top(x) - perfil[k][1], z];
    };
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      for (let k = 0; k < perfil.length - 1; k++) {
        cuad(pt(i, k), pt(j, k), pt(j, k + 1), pt(i, k + 1), k === 0 ? 'metal' : 'liso', k === 0 ? CANTO : (k < 3 ? BLANCO : SOFITO));
      }
    }
  };
  const tapa = (xa, za, xb, zb, zf, top) =>
    cuad([xa, top(xa), za], [xb, top(xb), zb], [xb, top(xb), zf], [xa, top(xa), zf], 'liso', CUB);

  // wall strip with a sloping top, split at the ridge
  const tramos = (a, b, q) => (q > a && q < b) ? [[a, q], [q, b]] : [[a, b]];
  const muro = (a, b, y0, z, fn, q, col) => {
    for (const [m, n] of tramos(a, b, q))
      cuad([m, y0, z], [n, y0, z], [n, fn(n), z], [m, fn(m), z], 'liso', col);
  };
  // shopfront glazing whose head follows the roof
  const vidriera = (a, b, y0, z, cielo, q, divs) => {
    const fn = x => cielo(x) - 0.06;
    const g = 0.12, zf = z - 0.1;
    for (const [m, n] of tramos(a, b, q)) {
      cuad([m, y0, z - 0.03], [n, y0, z - 0.03], [n, fn(n), z - 0.03], [m, fn(m), z - 0.03], 'vidrio', VID);
      cuad([m, fn(m) - g, zf], [n, fn(n) - g, zf], [n, fn(n), zf], [m, fn(m), zf], 'metal', NEGRO);
      cuad([m, fn(m) - g, zf], [n, fn(n) - g, zf], [n, fn(n) - g, z], [m, fn(m) - g, z], 'metal', NEGRO);
    }
    caja(a, b, y0, y0 + 0.09, zf, z + 0.02, 'metal', NEGRO);
    caja(a, a + g, y0, Math.min(fn(a), fn(a + g)), zf, z + 0.02, 'metal', NEGRO);
    caja(b - g, b, y0, Math.min(fn(b), fn(b - g)), zf, z + 0.02, 'metal', NEGRO);
    for (const x of divs)
      caja(x - 0.02, x + 0.02, y0, fn(x) - 0.08, z - 0.06, z, 'metal', NEGRO);
  };

  // ---------- LEFT WING: one storey over a plinth ----------
  caja(0.12, 12.2, 0, 1.68, 0.3, 15.4, 'liso', BLANCO);
  caja(0.12, 12.2, 1.68, 1.76, 0.14, 15.4, 'liso', BLANCO);
  caja(0.1, 12.3, 1.76, 1.92, 0.04, 15.4, 'liso', BLANCO);
  caja(1.0, 12.2, 1.9, 3.8, 0.6, 15.4, 'liso', BLANCO);
  muro(1.0, 12.2, 3.78, 0.6, cielo1, 7.2, BLANCO);
  muro(1.0, 12.2, 3.78, 15.4, cielo1, 7.2, BLANCO);
  cuad([12.2, 3.78, 0.6], [12.2, 3.78, 15.4], [12.2, cielo1(12.2), 15.4], [12.2, cielo1(12.2), 0.6], 'liso', BLANCO);
  cuad([1.0, 3.78, 0.6], [1.0, 3.78, 15.4], [1.0, cielo1(1), 15.4], [1.0, cielo1(1), 0.6], 'liso', BLANCO);
  vidriera(1.0, 4.65, 1.92, 0.6, cielo1, 7.2, [1.9, 3.3]);
  vidriera(5.2, 9.1, 1.92, 0.6, cielo1, 7.2, [6.5, 7.8]);
  vidriera(9.5, 12.2, 1.92, 0.6, cielo1, 7.2, [10.85]);
  ventana('izq', 0.65, 3.8, 1.94, 3.76, 1.0, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  ventana('der', 0.65, 3.6, 1.94, 3.85, 12.2, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });

  alero(
    [[0.12, -0.5], [7.2, -0.5], [12.2, -0.5], [15.6, 2.2], [15.6, 15.7], [7.2, 15.7], [0.12, 15.7]],
    [[1.0, 0.6], [7.2, 0.6], [12.2, 0.6], [14.4, 2.9], [14.4, 15.4], [7.2, 15.4], [1.0, 15.4]], top1);
  tapa(0.12, -0.5, 7.2, -0.5, 15.7, top1);
  tapa(7.2, -0.5, 12.2, -0.5, 15.7, top1);
  tapa(12.2, -0.5, 15.6, 2.2, 15.7, top1);
  // flat ceiling over the entrance
  cuad([12.2, cielo1(12.2), 0.6], [14.4, cielo1(14.4), 2.9], [14.4, cielo1(14.4), 5.1], [12.2, cielo1(12.2), 5.1], 'liso', SOFITO);

  // ---------- RECESSED ENTRANCE ----------
  caja(12.1, 17.1, 0, 4.25, 5.0, 15.4, 'liso', GRIS);
  caja(12.2, 17.4, 0, 0.6, 1.9, 5.0, 'concreto', PISO);
  for (let i = 0; i < 3; i++)
    caja(17.4 + i * 0.42, 17.82 + i * 0.42, 0, 0.45 - i * 0.15, 1.9, 4.6, 'concreto', PISO);
  for (let i = 0; i < 5; i++)
    caja(12.2, 16.0 - i * 0.06, 0.6 + i * 0.16, 0.76 + i * 0.16, 2.7 + i * 0.3, 5.0, 'concreto', i % 2 ? PISO : 0x9b9b98);
  ventana('frente', 12.75, 15.9, 1.4, 3.75, 5.0, { vidrio: 0x2a3033, marco: NEGRO, grosor: 0.13, saliente: 0.1, nx: 4, ny: 1 });
  caja(14.22, 14.27, 1.9, 3.1, 4.82, 4.92, 'metal', 0x8a8a8a);
  caja(14.39, 14.44, 1.9, 3.1, 4.82, 4.92, 'metal', 0x8a8a8a);
  // small white parapet beside the steps
  caja(15.35, 16.85, 1.45, 2.3, 2.3, 3.0, 'liso', BLANCO);
  caja(15.5, 16.85, 1.3, 1.45, 2.4, 2.95, 'liso', SOFITO);
  caja(15.15, 16.85, 2.3, 2.46, 2.15, 3.12, 'liso', BLANCO);

  // ---------- RIGHT VOLUME: ground floor, set back ----------
  caja(19.0, 24.7, 0, 2.52, 2.6, 12.4, 'liso', GRIS);
  caja(17.0, 19.0, 0, 2.52, 5.0, 12.4, 'liso', GRIS);
  caja(17.0, 25.0, 0, 3.6, 12.4, 15.4, 'concreto', CONC);
  cuad([16.9, 0, 5.0], [19.0, 0, 2.6], [19.0, 2.52, 2.6], [16.9, 2.52, 5.0], 'liso', GRIS);
  ventana('frente', 19.35, 20.45, 0.04, 2.46, 2.6, { vidrio: VID, marco: 0x55585a, grosor: 0.09 });
  caja(20.28, 20.31, 0.9, 1.5, 2.46, 2.56, 'metal', 0xb0b0b0);
  ventana('frente', 21.15, 24.65, 0.04, 2.46, 2.6, { vidrio: VID, marco: 0x6a6e70, grosor: 0.06, nx: 2, ny: 1 });
  for (let i = 0; i < 6; i++)
    caja(23.68 + i * 0.15, 23.76 + i * 0.15, 0.1, 2.4, 2.54, 2.59, 'liso', CORT);
  // side street: glass between pale piers
  for (const [a, b, n] of [[2.7, 5.2, 2], [5.85, 8.45, 2], [9.1, 12.15, 2]])
    ventana('der', a, b, 0.04, 2.44, 24.7, { vidrio: VID, marco: 0x6a6e70, grosor: 0.06, nx: n, ny: 1 });
  for (const z of [5.2, 8.45])
    caja(24.65, 24.95, 0, 2.52, z + 0.08, z + 0.57, 'liso', 0xc9cdc9);
  for (let i = 0; i < 9; i++)
    caja(24.71, 24.76, 0.1, 2.38, 10.75 + i * 0.15, 10.83 + i * 0.15, 'liso', CORT);

  // cantilevered white band
  caja(16.98, 25.8, 2.5, 2.6, 1.32, 12.4, 'liso', SOFITO);
  caja(16.85, 25.92, 2.6, 3.46, 1.2, 12.4, 'liso', BLANCO);
  caja(16.72, 26.02, 3.46, 3.55, 1.08, 12.4, 'liso', BLANCO);
  caja(16.6, 26.14, 3.55, 3.68, 0.96, 12.4, 'liso', BLANCO);

  // glazed upper floor
  caja(17.0, 25.0, 3.6, 5.3, 1.9, 15.4, 'liso', BLANCO);
  muro(17.0, 25.0, 5.28, 1.9, cielo2, 18.6, BLANCO);
  muro(17.0, 25.0, 5.28, 15.4, cielo2, 18.6, BLANCO);
  cuad([17, 5.28, 1.9], [17, 5.28, 15.4], [17, cielo2(17), 15.4], [17, cielo2(17), 1.9], 'liso', BLANCO);
  cuad([25, 5.28, 1.9], [25, 5.28, 15.4], [25, cielo2(25), 15.4], [25, cielo2(25), 1.9], 'liso', BLANCO);
  vidriera(17.0, 20.4, 3.68, 1.9, cielo2, 18.6, [17.8, 19.3]);
  vidriera(20.72, 25.0, 3.68, 1.9, cielo2, 18.6, [22.1, 23.5]);
  ventana('izq', 1.95, 4.4, 3.7, 5.9, 17.0, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  ventana('der', 1.95, 5.2, 3.7, 5.27, 25.0, { vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 2, ny: 1 });
  ventana('der', 5.3, 8.6, 3.7, 5.27, 25.0, { vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 2, ny: 1 });
  ventana('der', 8.7, 12.15, 3.7, 5.27, 25.0, { vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 2, ny: 1 });

  alero(
    [[14.8, 0.3], [18.6, 0.3], [26.3, 0.3], [26.3, 12.55], [25.08, 12.55], [25.08, 15.7], [18.6, 15.7], [14.8, 15.7]],
    [[17.0, 1.9], [18.6, 1.9], [25.0, 1.9], [25.0, 12.5], [25.0, 12.55], [25.0, 15.4], [18.6, 15.4], [17.0, 15.4]], top2);
  tapa(14.8, 0.3, 18.6, 0.3, 15.7, top2);
  tapa(18.6, 0.3, 25.08, 0.3, 15.7, top2);
  tapa(25.08, 0.3, 26.3, 0.3, 12.55, top2);

  // end wall on the side street and sign
  caja(24.6, 26.2, 0, 3.75, 12.2, 12.55, 'concreto', CONC);
  caja(24.9, 25.65, 3.7, 5.42, 12.2, 12.55, 'liso', BLANCO);
  caja(25.85, 26.24, 3.0, 3.44, 11.2, 12.5, 'metal', NEGRO);
  aviso('der', 11.2, 12.5, 3.0, 3.44, 26.26, 'Minotti', { fondo: 0x18181a, tinta: 0xf2f2f2 });
  aviso('fondo', 25.12, 26.18, 3.1, 3.5, 12.57, 'Minotti', { fondo: 0x18181a, tinta: 0xf2f2f2 });

  // ---------- BACK (inferred) ----------
  for (const x of [2.0, 5.2, 8.4])
    ventana('fondo', x, x + 2.2, 2.2, 3.6, 15.4, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  ventana('fondo', 13.4, 15.6, 1.5, 3.6, 15.4, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  for (const x of [17.8, 21.4])
    ventana('fondo', x, x + 2.6, 3.8, 5.15, 15.4, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
}

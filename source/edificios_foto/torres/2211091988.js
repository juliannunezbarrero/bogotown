export const medidas = { ancho: 66.8, fondo: 44.3, alto: 51 };
export default function edificio({caja, pano, ventana}){
  const LAD = 0x9c5133, CRE = 0xa9a598, ROJ = 0x74342c, GRI = 0x8d8c87, VID = 0x46555f, MAR = 0x4a4642;
  const Y0 = 3.2, H = 2.65, N = 16, YT = Y0 + N * H, YP = YT + 0.9;
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  // Lámina a d metros por fuera del plano p; volumen que sale d metros del plano p
  const lam = (c, a0, a1, y0, y1, p, d, m, k) => pano(c, a0, a1, y0, y1, p + S[c] * d, m, k);
  const sal = (c, a0, a1, y0, y1, p, d, m, k) => c === 'frente' || c === 'fondo'
    ? caja(a0, a1, y0, y1, p, p + S[c] * d, m, k) : caja(p, p + S[c] * d, y0, y1, a0, a1, m, k);
  // Trama: una lámina de vidrio y una franja de antepecho por piso
  const trama = (c, a0, a1, p, y0, n, h, alf, k, m = 'liso', v = VID) => {
    lam(c, a0, a1, y0, y0 + n * h, p, 0.04, 'vidrio', v);
    for (let i = 0; i <= n; i++) lam(c, a0, a1, Math.max(y0, y0 + i * h - 0.3), Math.min(y0 + n * h, y0 + i * h + alf), p, 0.12, m, k);
  };
  // Cara larga: ventanas, pila ancha de balcones claros, ventanas
  const larga = (c, a0, a1, p) => {
    trama(c, a0 + 0.9, a0 + 3.7, p, Y0, N, H, 1, LAD, 'ladrillo');
    trama(c, a1 - 3.7, a1 - 0.9, p, Y0, N, H, 1, LAD, 'ladrillo');
    lam(c, a0 + 4.6, a1 - 4.6, Y0, YT - 0.2, p, 0.05, 'vidrio', VID);
    for (let i = 0; i < N; i++) sal(c, a0 + 4.6, a1 - 4.6, Y0 + i * H - 0.15, Y0 + i * H + 0.8, p, 1.1, 'liso', CRE);
    sal(c, a0 + 4.6, a1 - 4.6, YT - 0.2, YT + 0.1, p, 1.1, 'liso', CRE);
    lam(c, (a0 + a1) / 2 - 0.3, (a0 + a1) / 2 + 0.3, Y0, YT, p, 0.12, 'ladrillo', LAD);
    for (let a = a0 + 1; a + 3 < a1; a += 4.4) ventana(c, a, a + 3, 0.9, 2.6, p, { vidrio: VID, marco: MAR, nx: 2 });
  };
  // Testero: muro gris ciego al centro y balcones rojos en las esquinas
  const corta = (c, a0, a1, p) => {
    lam(c, a0 + 3.3, a1 - 3.3, 0, YP, p, 0.06, 'liso', GRI);
    [[a0 + 0.2, a0 + 3], [a1 - 3, a1 - 0.2]].forEach(([u, v]) => {
      lam(c, u, v, Y0, YT - 0.4, p, 0.05, 'vidrio', VID);
      for (let i = 0; i < N; i++) sal(c, u, v, Y0 + i * H - 0.15, Y0 + i * H + 0.7, p, 1, 'liso', ROJ);
    });
  };
  const bloque = (x0, x1, z0, z1, sin) => {
    caja(x0, x1, 0, YP, z0, z1, 'ladrillo', LAD);
    const enX = x1 - x0 > z1 - z0;
    [['frente', x0, x1, z0, enX], ['fondo', x0, x1, z1, enX], ['izq', z0, z1, x0, !enX], ['der', z0, z1, x1, !enX]]
      .forEach(([c, a0, a1, p, l]) => { if (!sin.includes(c)) (l ? larga : corta)(c, a0, a1, p); });
    const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
    caja(xm - 3, xm + 3, YP, YP + 2.3, zm - 2.5, zm + 2.5, 'liso', GRI);
    [-0.7, 0.7].forEach(d => caja(xm + d - 0.35, xm + d + 0.35, YP + 2.3, YP + 5, zm - 0.4, zm + 0.4, 'liso', CRE));
  };
  bloque(1, 29.4, 27, 43.2, ['der']);
  bloque(29.4, 56.4, 29.2, 43.2, ['izq', 'frente']);
  bloque(47.2, 65.6, 1.1, 29.2, ['fondo']);
  trama('frente', 31, 36, 29.2, Y0, N, H, 1, LAD, 'ladrillo');
  trama('frente', 39, 44, 29.2, Y0, N, H, 1, LAD, 'ladrillo');
}

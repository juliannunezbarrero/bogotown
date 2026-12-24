export const medidas = { ancho: 36.9, fondo: 64.9, alto: 111 };
export default function edificio({caja, pano, ventana}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Columnas de ventanas: una tira de vidrio por columna y una franja de muro por piso encima
  const ventanas = (c, p, cols, y0, n, h, ant, hv, vid, mat, col) => {
    const s = S[c];
    let a = 1e9, b = -1e9;
    cols.forEach(([m, w]) => {
      pano(c, m - w / 2, m + w / 2, y0 + ant, y0 + (n - 1) * h + ant + hv, p + s * 0.06, 'vidrio', vid);
      a = Math.min(a, m - w / 2); b = Math.max(b, m + w / 2);
    });
    for (let i = 1; i < n; i++) pano(c, a - 0.1, b + 0.1, y0 + i * h - (h - ant - hv), y0 + i * h + ant, p + s * 0.14, mat, col);
  };
  const BEI = 0x9c917c, BEI2 = 0xa89d88, AZU = 0x4d7f96, VID = 0x3f6072, OSC = 0x2f3538, NAR = 0x9a6048;
  const Y0 = 5.4, H = 3.2, y = n => Y0 + n * H;
  const X1 = 36.7;
  // Barra del frente, muesca de vidrio y ala trasera que baja en tres escalones
  caja(3.4, X1, 0, y(32) + 1.2, 0.2, 17.6, 'concreto', BEI);
  caja(0.2, 3.4, 0, y(32) + 1.2, 1.5, 15.8, 'concreto', BEI);
  caja(17.4, 34.9, 0, y(32), 17.6, 22.2, 'liso', OSC);
  const ALA = [[22.2, 42, 32], [42, 53.4, 26], [53.4, 64.7, 16]];
  ALA.forEach(([a, b, n]) => caja(17.2, X1, 0, y(n) + 1.2, a, b, 'concreto', BEI));

  // Muro de concreto con ventanas angostas que se corren cada dos pisos
  const trama = (c, p, a0, a1, n0, n, paso) => {
    const s = S[c], k = Math.floor((a1 - a0) / paso);
    for (let i = n0; i < n; i += 2) for (let j = 0; j < k; j++) {
      const m = a0 + paso * (j + (i / 2 % 2 ? 0.72 : 0.34));
      pano(c, m - 0.5, m + 0.5, y(i) + 0.4, y(Math.min(n, i + 2)) - 0.45, p + s * 0.06, 'vidrio', VID);
    }
    for (let i = n0 + 1; i < n; i++) if ((i - n0) % 2) pano(c, a0, a1, y(i) - 0.45, y(i) + 0.4, p + s * 0.14, 'concreto', BEI);
  };
  // Cortina de vidrio azul: una lamina, una linea clara por piso y parales de piso a techo
  const cortina = (c, p, a0, a1, n0, n, vanos, borde) => {
    const s = S[c], w = (a1 - a0) / vanos;
    pano(c, a0, a1, y(n0), y(n) - 0.2, p + s * 0.06, 'vidrio', AZU);
    for (let i = n0; i <= n; i++) pano(c, a0, a1, y(i) - 0.22, y(i) + 0.22, p + s * 0.14, 'concreto', borde);
    for (let j = 0; j <= vanos; j++) {
      const m = Math.min(a1 - 0.15, Math.max(a0 + 0.15, a0 + j * w));
      pano(c, m - 0.15, m + 0.15, y(n0), y(n), p + s * 0.2, 'concreto', borde);
    }
  };
  trama('frente', 0.2, 3.8, X1 - 0.4, 0, 32, 2.95);
  trama('izq', 0.2, 1.9, 15.6, 0, 32, 3.4);
  // Costado de occidente: cortina, muesca y ala de concreto
  cortina('der', X1, 0.6, 17.2, 0, 32, 3, BEI2);
  pano('der', 17.8, 22, Y0, y(32) - 0.4, 34.96, 'vidrio', AZU);
  for (let i = 2; i < 32; i += 2) pano('der', 17.8, 22, y(i) - 0.15, y(i) + 0.15, 35.04, 'liso', OSC);
  ALA.forEach(([a, b, n], k) => {
    trama('der', X1, a + 0.4, b - 0.4, k ? 0 : 0, n - (k ? 0 : 0), 2.7);
    // La cara de oriente del ala es casi toda vidrio, con un canal de concreto
    cortina('izq', 17.2, a + 0.6, b - 2.2, 0, n, Math.max(3, Math.round((b - a) / 3.4)), OSC);
  });
  // Pisos tecnicos con banda corrida de vidrio al pie de cada escalon
  [25, 15].forEach(n => pano('der', 22.6, n > 20 ? 41.8 : 53, y(n) + 0.3, y(n) + 2.5, X1 + 0.2, 'vidrio', AZU));
  // Espalda: cortina con remate naranja y culatas de concreto con una columna de ventanas
  cortina('fondo', 17.6, 4, 16.6, 0, 31, 4, OSC);
  pano('fondo', 4, 16.6, y(31) + 0.3, y(32) + 0.4, 17.66, 'liso', NAR);
  [[42, 26, 32], [53.4, 16, 26], [64.7, 0, 16]].forEach(([z, n0, n]) =>
    ventanas('fondo', z, [[24, 1.5]], y(n0) + (n0 ? 1.2 : 0), n - n0 - (n0 ? 1 : 0), H, 0.8, 1.9, VID, 'concreto', BEI));
  pano('fondo', 26.5, 30.5, y(11), y(16) - 0.8, 64.75, 'liso', 0x6b7074);
  // Primer piso: vestibulo de vidrio y marquesina
  for (let j = 0; j < 4; j++) ventana('frente', 5 + j * 7.7, 12 + j * 7.7, 0.1, 4.4, 0.2, { vidrio: VID, marco: OSC, nx: 4 });
  caja(12, 28, 4.6, 5.0, -1.2, 0.2, 'liso', OSC);
  // Cubierta
  caja(12, 24, y(32) + 1.2, 111, 5, 13, 'concreto', BEI2);
}

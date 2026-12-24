export const medidas = { ancho: 99, fondo: 34, alto: 73 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8865f, LAD2 = 0x967551, VID = 0x5e7d90, LOSA = 0x99958b, AGUA = 0x6f9ba1, CON = 0x8f8c84, OSC = 0x34383b;
  const H = 2.9, YB = 6.4;                                   // piso de vivienda, cubierta de la plataforma
  const fuera = (k, p, d) => k === 'frente' || k === 'izq' ? p - d : p + d;
  // ---------- plataforma quebrada, siguiendo el lote ----------
  [[2.4, 33, 11.2, 20], [9.5, 37, 20, 30.8], [33, 72, 6.9, 33.2], [72, 82.6, 5.6, 31.8], [82.6, 88, 7.6, 31.8], [88, 93, 14, 29.4]].forEach((b, i) => {
    caja(b[0], b[1], 0, YB, b[2], b[3], 'concreto', CON);
    caja(b[0] - 0.12, b[1] + 0.12, YB - 0.1, YB + 0.9, b[2] - 0.12, b[3] + 0.12, 'ladrillo', LAD2);
  });
  [[4, 32, 11.2], [36, 71, 6.9]].forEach(v => {
    pano('frente', v[0], v[1], 3.7, 5.6, v[2] - 0.08, 'vidrio', VID);
    for (let x = v[0]; x <= v[1]; x += 3.5) pano('frente', x - 0.2, x + 0.2, 3.7, 5.6, v[2] - 0.14, 'ladrillo', LAD);
  });
  [[11, 35, 30.8], [38, 70, 33.2]].forEach(v => pano('fondo', v[0], v[1], 3.4, 5.4, v[2] + 0.08, 'vidrio', VID));
  ventana('frente', 46, 53, 0.15, 3.1, 6.9, {vidrio: OSC, marco: LOSA, nx: 5, ny: 1});
  ventana('frente', 57, 61, 0.15, 3.1, 6.9, {vidrio: OSC, marco: LOSA, nx: 3, ny: 1});
  // ---------- torre: tres pantallas de ladrillo escalonadas ----------
  // [x0, x1, z0, z1, pisos, remate]
  const T = [[37, 45.5, 9.2, 30.4, 22, 2.6], [45.5, 56, 9.2, 31.6, 20, 2.2], [56, 66, 9.2, 30, 15, 2]];
  T.forEach((t, i) => {
    const YT = YB + t[4] * H, YR = YT + t[5];
    caja(t[0], t[1], 0, YR, t[2], t[3], 'ladrillo', LAD);
    // cara sur: machones de ladrillo y columnas de ventanas grandes
    const w = t[1] - t[0], c = [[t[0] + 1.1, t[0] + w * 0.42], [t[0] + w * 0.56, t[1] - 1.1]];
    c.forEach(v => pano('fondo', v[0], v[1], YB + 0.9, YT, t[3] + 0.08, 'vidrio', VID));
    for (let f = 1; f <= t[4]; f++) c.forEach(v => pano('fondo', v[0], v[1], YB + f * H - 0.35, YB + f * H + 0.35, t[3] + 0.14, 'ladrillo', LAD2));
    // cara norte: balcones de lado a lado con antepecho de vidrio
    pano('frente', t[0] + 0.7, t[1] - 0.7, YB + 0.9, YT, t[2] - 0.08, 'vidrio', VID);
    for (let f = 1; f < t[4]; f++) {
      const y = YB + f * H;
      caja(t[0] + 0.7, t[1] - 0.7, y - 0.3, y, t[2] - 1.5, t[2], 'concreto', LOSA);
      pano('frente', t[0] + 0.7, t[1] - 0.7, y, y + 0.95, t[2] - 1.46, 'vidrio', AGUA);
    }
    const m = (t[0] + t[1]) / 2;
    caja(m - 0.5, m + 0.5, YB, YT, t[2] - 1.52, t[2], 'ladrillo', LAD);
  });
  // costado oriental: pantalla casi ciega, una columna de ventanas y balcones en la esquina
  const Y1 = YB + 22 * H;
  pano('izq', 18.4, 19.7, YB + 0.9, Y1, 36.92, 'vidrio', VID);
  for (let f = 1; f <= 22; f++) {
    pano('izq', 18.4, 19.7, YB + f * H - 0.6, YB + f * H + 0.5, 36.86, 'ladrillo', LAD);
    if (f < 22) caja(35.7, 37, YB + f * H - 0.3, YB + f * H + 0.75, 9.2, 12.4, 'concreto', LOSA);
  }
  pano('izq', 9.4, 12.2, YB + 0.9, Y1, 36.92, 'vidrio', VID);
  // costado occidental
  const Y3 = YB + 15 * H;
  [[12, 14.6], [18, 20.6], [24, 26.6]].forEach(v => pano('der', v[0], v[1], YB + 0.9, Y3, 66.08, 'vidrio', VID));
  for (let f = 1; f <= 15; f++) pano('der', 9.2, 30, YB + f * H - 0.45, YB + f * H + 0.6, 66.14, 'ladrillo', LAD);
  // cubiertas
  caja(39, 43.5, Y1 + 2.4, 73, 16, 22, 'concreto', CON);
  caja(48, 53, YB + 20 * H + 2, YB + 20 * H + 3.6, 16, 23, 'concreto', CON);
}

// Torre gemela de los años setenta, Carrera 3 con Calle 22: planta en H, antepechos verdosos corridos.
export const medidas = { ancho: 27.5, fondo: 21.2, alto: 87.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 27.5, FO = 21.2, N = 31, B = 3.4, P = 2.68, H = B + (N - 1) * P + 0.9;
  const CON = 0x958f7c, CON2 = 0x9a9581, JUN = 0x747060, VER = 0x7c9276, VER2 = 0x5d6b58, HUECO = 0x5f594b;
  const MAR = 0xb9bab4, OSC = 0x34383a;
  const VID = [0x55656d, 0xa9b0ae, 0x7d8a8e, 0x3d4a52, 0xbdc0ba, 0x8f9a9b, 0x4a5a63];
  const X0 = 1.5, X1 = W - 1.45, S0 = 8.6, S1 = 12.6, CZ = FO - 4.6;

  // cuerpo: dos barras con hombros y un núcleo hundido entre las dos
  caja(X0, X1, 0, H, 0.35, 4.6, 'concreto', CON);
  caja(0, W, 0, H, 4.6, S0, 'concreto', CON);
  caja(4.5, W - 4.5, 0, H, S0, S1, 'concreto', HUECO);
  caja(0, W, 0, H, S1, CZ, 'concreto', CON);
  caja(X0, X1, 0, H, CZ, FO - 0.35, 'concreto', CON);

  // lados largos: antepecho corrido saliente y ventana corrida detrás
  const lados = [['frente', 0, 1.1, 0.3, 0.26], ['fondo', FO, FO - 1.1, FO - 0.3, FO - 0.26]];
  lados.forEach((L, k) => {
    const [cara, zf, zd, zv, zm] = L, n = 13, paso = (X1 - X0) / n;
    for (let f = 0; f < N; f++) {
      const y = B + f * P;                       // piso de cada planta tipo
      const ya = y - 0.3, yb = f === N - 1 ? H + 0.15 : y + 0.92;
      caja(X0 - 0.1, X1 + 0.1, ya, yb, zf, zd, 'concreto', VER);
      cuad([X0 - 0.1, ya, zf], [X1 + 0.1, ya, zf], [X1 + 0.1, ya, zd], [X0 - 0.1, ya, zd], 'liso', VER2);
      if (f === N - 1) continue;
      const v0 = yb, v1 = y + P - 0.3;
      // vidrio con cortinas: tramos de tono distinto
      let i = 0, t = 0;
      while (i < n) {
        const l = Math.min(n - i, 1 + (f * 5 + t * 3 + k) % 3);
        pano(cara, X0 + i * paso, X0 + (i + l) * paso, v0, v1, zv, 'vidrio', VID[(f * 3 + t * 5 + k * 2 + (f * t) % 4) % 7]);
        i += l; t++;
      }
      for (let j = 1; j < n; j++) pano(cara, X0 + j * paso - 0.04, X0 + j * paso + 0.04, v0, v1, zm, 'metal', MAR);
      // la ventana dobla la esquina
      const a = Math.min(zv, zd), b = Math.max(zv, zd);
      pano('izq', a, b, v0, v1, X0 - 0.05, 'vidrio', VID[(f * 2 + 1) % 7]);
      pano('der', a, b, v0, v1, X1 + 0.05, 'vidrio', VID[(f * 2 + 4) % 7]);
    }
  });

  // lados cortos: paneles de concreto con juntas y ventana en la esquina del hombro
  [['izq', 0, -1, 4.5], ['der', W, 1, W - 4.5]].forEach((L, k) => {
    const [cara, x, s, xn] = L, xj = x + s * 0.04, xv = x + s * 0.06, xh = s < 0 ? X0 : X1;
    [[4.6, S0, 1], [CZ, S1, -1]].forEach((q, m) => {
      const [zc, zi, d] = q, v0 = zc + d * 0.08, v1 = zc + d * 1.3;
      pano(cara, zc + d * 1.4, zi, 0, H, x + s * 0.03, 'concreto', CON2);
      for (let j = 0; j < 4; j++) {
        const z = zc + d * (1.45 + j * 0.64);
        pano(cara, z - 0.035, z + 0.035, B, H, xj + s * 0.02, 'liso', JUN);
      }
      for (let f = 0; f < N; f++) {
        const y = B + f * P;
        pano(cara, zc + d * 1.4, zi, y - 0.05, y + 0.05, xj + s * 0.04, 'liso', JUN);
        if (f === N - 1) continue;
        const c = VID[(f * 5 + k * 3 + m * 2) % 7];
        pano(cara, v0, v1, y + 0.92, y + P - 0.35, xv, 'vidrio', c);
        pano(cara, (v0 + v1) / 2 - 0.04, (v0 + v1) / 2 + 0.04, y + 0.92, y + P - 0.35, xv + s * 0.04, 'metal', MAR);
        pano(d > 0 ? 'frente' : 'fondo', x - s * 0.08, xh + s * 0.08, y + 0.92, y + P - 0.35, zc - d * 0.05, 'vidrio', VID[(f * 3 + k + 2) % 7]);
      }
      // junta por piso en el paño liso junto a la esquina
      const e = m ? FO - 1.15 : 1.15;
      for (let f = 0; f < N; f++) pano(cara, Math.min(e, zc), Math.max(e, zc), B + f * P - 0.03, B + f * P + 0.03, xh + s * 0.04, 'liso', CON2);
    });
    // rendija central: ventanitas de servicio
    for (let f = 0; f < N - 1; f++) pano(cara, 10, 11.2, B + f * P + 1.1, B + f * P + 2.1, xn + s * 0.05, 'vidrio', 0x3a4448);
  });

  // primer piso: vestíbulo entre columnas
  const z1 = FO - 0.35;
  for (let i = 0; i < 6; i++) {
    const a = X0 + 0.5 + i * (X1 - X0 - 0.4) / 6, b = a + (X1 - X0 - 0.4) / 6 - 0.6;
    if (i === 2) {
      ventana('frente', a, b, 0.1, 2.75, 0.35, { vidrio: 0x3d4a52, marco: OSC, nx: 4, ny: 1 });
      caja(a - 0.3, b + 0.3, 2.8, 3.0, -0.9, 0.4, 'concreto', CON2);
    } else ventana('frente', a, b, 0.7, 2.75, 0.35, { vidrio: VID[i % 7], marco: OSC, nx: 3, ny: 1 });
    ventana('fondo', a, b, 0.9, 2.75, z1, { vidrio: VID[(i + 3) % 7], marco: OSC, nx: 3, ny: 1 });
  }
  pano('frente', X0, X1, 0, 0.5, 0.3, 'concreto', JUN);

  // azotea: cuarto de máquinas y tanque sobre el núcleo
  techo(X0, X1, 1.2, 4.6, H + 0.04, 'concreto', 0x7f7c72);
  caja(7.5, W - 7.5, H, H + 1.6, 7.2, 14, 'concreto', CON2);
  caja(10.5, W - 10.5, H + 1.6, H + 2.8, 8.4, 12.8, 'concreto', CON);
}

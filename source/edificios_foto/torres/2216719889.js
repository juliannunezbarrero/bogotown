export const medidas = { ancho: 84.3, fondo: 75.1, alto: 67.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x7c5645, LAD2 = 0x7a5140, OCRE = 0x94784a, CLARO = 0xc6b59c, CREMA = 0xc9bd9f, GRIS = 0xa39a8c;
  const VID = 0x8b9aa3, VID2 = 0x59666e, OSC = 0x2f2d2c, BL = 0xe6e4de, TURQ = 0x12918f, TE = 0x7d7871;
  const HP = 7.6, F = 2.68, N = 21, YT = HP + N * F, SAL = 0.05;

  // dir: hacia dónde sale cada cara
  const sal = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // ventana barata: vidrio y parteluz blanco
  const vent = (cara, a0, a1, y0, y1, p, n, c) => {
    const s = sal[cara];
    pano(cara, a0, a1, y0, y1, p + s * SAL, 'vidrio', c);
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.05, a + 0.05, y0, y1, p + s * 0.09, 'liso', BL);
    }
    pano(cara, a0, a1, y1 - 0.07, y1, p + s * 0.09, 'liso', BL);
  };
  const tono = (f, k) => ((f * 7 + k * 5 + f * k) % 4 === 0 ? VID2 : VID);

  // ---------- plataforma en L ----------
  caja(0.2, 34, 0, HP, 0.8, 32, 'liso', GRIS);
  caja(34, 76, 0, HP, 0.8, 32, 'ladrillo', LAD);
  caja(76, 84.1, 0, 6.4, 1.6, 31.9, 'ladrillo', LAD);
  caja(1.4, 55.3, 0, 6.2, 32, 74.4, 'ladrillo', LAD);

  // locales de la izquierda, con la franja turquesa
  caja(0.2, 29, 4.7, 6.2, 0.55, 0.8, 'liso', TURQ);
  for (let i = 0; i < 6; i++) {
    const a = 0.8 + i * 4.7;
    ventana('frente', a, a + 4.2, 0.35, 4.3, 0.8, { vidrio: 0x9fb3b4, marco: 0x55595a, nx: 3 });
  }
  caja(29.6, 34, 4.2, 7.9, 0.3, 0.8, 'concreto', CREMA);
  ventana('frente', 30, 33.6, 0.2, 3.9, 0.8, { vidrio: VID2, marco: 0x55595a, nx: 2 });

  // base de ladrillo de la torre ancha: vanos oscuros y machones de concreto
  [[35.6, 41.6], [44.4, 51.4], [54, 60.4], [63, 67], [69.2, 72.6]].forEach(v => {
    pano('frente', v[0], v[1], 0, 5.6, 0.75, 'liso', OSC);
    ventana('frente', v[0] + 0.3, v[1] - 0.3, 0.2, 3.4, 0.72, { vidrio: VID2, marco: 0x3b3a39, nx: 3 });
    pano('frente', v[0] + 0.3, v[1] - 0.3, 3.8, 5.3, 0.7, 'vidrio', 0x3e474c);
  });
  [[41.6, 44.4], [60.4, 63], [72.6, 75.6]].forEach(v => caja(v[0], v[1], 0, HP, 0.5, 0.8, 'concreto', 0xa09a90));
  ventana('frente', 77.2, 82.8, 0.3, 3.6, 1.6, { vidrio: VID2, marco: 0x3b3a39, nx: 4 });

  // costados y espalda de la plataforma
  for (let i = 0; i < 6; i++) vent('izq', 3 + i * 4.8, 6 + i * 4.8, 1.2, 3.6, 0.2, 3, VID2);
  for (let i = 0; i < 7; i++) vent('izq', 34.5 + i * 5.6, 37.5 + i * 5.6, 3.4, 5, 1.4, 3, VID2);
  for (let i = 0; i < 7; i++) vent('der', 34.5 + i * 5.6, 37.5 + i * 5.6, 3.4, 5, 55.3, 3, VID2);
  for (let i = 0; i < 9; i++) vent('fondo', 4 + i * 5.6, 7 + i * 5.6, 3.4, 5, 74.4, 3, VID2);
  for (let i = 0; i < 4; i++) vent('der', 5 + i * 6.6, 8.6 + i * 6.6, 3.2, 5, 84.1, 3, VID2);

  // antepechos y cubiertas de la plataforma
  const borde = (x0, x1, z0, z1, y, c) => {
    caja(x0, x1, y, y + 0.8, z0, z0 + 0.25, 'concreto', c);
    caja(x0, x1, y, y + 0.8, z1 - 0.25, z1, 'concreto', c);
    caja(x0, x0 + 0.25, y, y + 0.8, z0 + 0.25, z1 - 0.25, 'concreto', c);
    caja(x1 - 0.25, x1, y, y + 0.8, z0 + 0.25, z1 - 0.25, 'concreto', c);
  };
  borde(1.4, 55.3, 32.05, 74.4, 6.2, GRIS);
  borde(76.05, 84.1, 1.6, 31.9, 6.4, LAD2);
  techo(0.4, 75.8, 1, 31.8, HP + 0.04, 'concreto', TE);
  techo(1.7, 55, 32.4, 74.1, 6.24, 'concreto', TE);
  // jardín sobre el borde de la plataforma
  caja(36, 75, HP, HP + 0.45, 0.82, 1.15, 'liso', 0x55613c);

  // ---------- torre ancha de ladrillo ----------
  const Z0 = 1.2, Z1 = 17.6, T0 = 35.4, B = 17.8, S = 5, T1 = T0 + 2 * B + S;
  const bloques = [T0, T0 + B + S];
  bloques.forEach(x => {
    caja(x, x + B, HP, YT + 1.4, Z0, Z1, 'ladrillo', LAD);
    techo(x + 0.3, x + B - 0.3, Z0 + 0.3, Z1 - 0.3, YT + 1.44, 'concreto', TE);
  });
  // franja clara hundida entre los dos cuerpos
  caja(T0 + B, T0 + B + S, HP, YT + 0.7, Z0 + 1.1, Z1 - 1.1, 'liso', CREMA);
  // aleta clara retrasada, a la izquierda
  caja(32.4, T0, HP, YT + 0.2, Z0 + 2.6, Z1 - 2.6, 'liso', 0x9a8570);

  ['frente', 'fondo'].forEach(cara => {
    const s = sal[cara], p = cara === 'frente' ? Z0 : Z1, ph = p - s * 1.1, pa = p - s * 2.6;
    for (let f = 0; f < N; f++) {
      const y = HP + f * F;
      bloques.forEach((x, k) => {
        vent(cara, x + 1.5, x + 4.3, y + 0.95, y + 2.3, p, 3, tono(f, k));
        vent(cara, x + 14.2, x + 16.7, y + 0.95, y + 2.3, p, 3, tono(f, k + 2));
        // balcón: fondo oscuro, ventanal, losa clara que sale y baranda
        const b0 = x + 5.4, b1 = x + 13.2, m = (b0 + b1) / 2, za = p + s * 1.0;
        pano(cara, b0, b1, y + 0.1, y + F, p + s * 0.03, 'liso', 0x6d5a4e);
        pano(cara, b0 + 0.3, m - 0.25, y + 0.15, y + 2.3, p + s * 0.07, 'vidrio', 0x4a5257);
        pano(cara, m + 0.25, b1 - 0.3, y + 0.15, y + 2.3, p + s * 0.07, 'vidrio', f % 3 === k ? VID : 0x4a5257);
        caja(b0, b1, y - 0.2, y + 0.4, Math.min(p, za), Math.max(p, za), 'concreto', CREMA);
        pano(cara, b0, b1, y + 0.4, y + 1.05, za - s * 0.06, 'vidrio', 0x8f9896);
        pano(cara, b0, b1, y + 1.05, y + 1.14, za - s * 0.06, 'metal', BL);
        // cada cuatro pisos la losa sigue como cinta sobre el ladrillo
        if (f % 4 === 1) {
          pano(cara, x + 1.2, b0, y - 0.12, y + 0.3, p + s * 0.12, 'concreto', CREMA);
          pano(cara, b1, x + B, y - 0.12, y + 0.3, p + s * 0.12, 'concreto', CREMA);
        }
      });
      vent(cara, T0 + B + 0.4, T0 + B + S - 0.4, y + 0.75, y + 2.35, ph, 4, tono(f, 1));
      vent(cara, 33.4, 34.8, y + 0.8, y + 2.35, pa, 2, tono(f, 3));
    }
    // muro divisorio de los balcones y remate
    bloques.forEach(x => {
      const m = x + 9.3, za = p + s * 0.9;
      caja(m - 0.1, m + 0.1, HP, YT, Math.min(p, za), Math.max(p, za), 'liso', 0xb3a68e);
      pano(cara, x, x + B, YT + 1.2, YT + 1.4, p + s * 0.05, 'liso', LAD2);
    });
  });
  // culatas de la torre ancha
  for (let f = 0; f < N; f++) {
    const y = HP + f * F;
    vent('der', 5.2, 6.8, y + 0.95, y + 2.3, T1, 2, tono(f, 2));
    vent('der', 11.6, 13.2, y + 0.95, y + 2.3, T1, 2, tono(f, 0));
  }
  pano('der', 8, 10.4, HP, YT + 1.4, T1 + 0.04, 'liso', CREMA);
  caja(42, 48, YT + 1.4, YT + 3.2, 6, 12.6, 'ladrillo', LAD2);
  caja(65, 71, YT + 1.4, YT + 3.2, 6, 12.6, 'ladrillo', LAD2);

  // ---------- torre angosta, ocre ----------
  const X0 = 8, X1 = 25, V0 = 6, V1 = 36, YA = YT + 0.8;
  caja(X0, X1, HP, YA, V0, 32, 'ladrillo', OCRE);
  caja(X0, X1, 6.2, YA, 32, V1, 'ladrillo', OCRE);
  techo(X0 + 0.3, X1 - 0.3, V0 + 0.3, V1 - 0.3, YA + 0.04, 'concreto', TE);
  ['frente', 'fondo'].forEach(cara => {
    const s = sal[cara], p = cara === 'frente' ? V0 : V1, q = p + s * 0.45;
    // franja central clara, un poco salida, y paño crema a su derecha
    caja(X0 + 4, X0 + 9.4, HP, YA + 0.7, Math.min(p, q), Math.max(p, q), 'liso', CLARO);
    pano(cara, X0 + 11.6, X0 + 14, HP, YA, p + s * 0.04, 'liso', CREMA);
    pano(cara, X0 + 2.7, X0 + 4, HP, YA, p + s * 0.03, 'ladrillo', LAD2);
    pano(cara, X0 + 9.4, X0 + 11.6, HP, YA, p + s * 0.03, 'ladrillo', LAD2);
    pano(cara, X0 + 6.3, X0 + 7, HP, YA, q + s * 0.03, 'ladrillo', LAD2);
    pano(cara, X0, X0 + 0.7, HP, YA, p + s * 0.03, 'ladrillo', LAD2);
    pano(cara, X1 - 0.7, X1, HP, YA, p + s * 0.03, 'ladrillo', LAD2);
    for (let f = 0; f < N; f++) {
      const y = HP + f * F;
      pano(cara, X0 + 2.75, X0 + 3.95, y + 0.65, y + 2.4, p + s * 0.07, 'vidrio', tono(f, 0));
      pano(cara, X0 + 6.33, X0 + 6.97, y + 0.9, y + 2.2, q + s * 0.07, 'vidrio', tono(f, 1));
      vent(cara, X0 + 9.45, X0 + 11.55, y + 0.65, y + 2.35, p + s * 0.03, 3, tono(f, 2));
      vent(cara, X0 + 11.9, X0 + 13.7, y + 0.95, y + 2.3, p + s * 0.04, 2, tono(f, 3));
      vent(cara, X0 + 14.2, X0 + 15.6, y + 0.95, y + 2.3, p, 2, tono(f, 1));
    }
  });
  ['izq', 'der'].forEach(cara => {
    const s = sal[cara], p = cara === 'izq' ? X0 : X1;
    pano(cara, V0, V0 + 0.8, HP, YA, p + s * 0.03, 'ladrillo', LAD2);
    pano(cara, V1 - 0.8, V1, HP, YA, p + s * 0.03, 'ladrillo', LAD2);
    pano(cara, 18.6, 23.4, HP, YA, p + s * 0.04, 'liso', CLARO);
    for (let f = 0; f < N; f++) {
      const y = HP + f * F;
      [[11.4, 13.6], [16, 18], [24, 26], [28.4, 30.6]].forEach((v, k) =>
        vent(cara, v[0], v[1], y + 0.95, y + 2.3, p, 2, tono(f, k)));
      pano(cara, 20.6, 21.4, y + 0.9, y + 2.2, p + s * 0.08, 'vidrio', VID2);
    }
  });
  caja(13, 20, YA, YA + 2.2, 17, 25, 'liso', CLARO);
}

export const medidas = { ancho: 8.4, fondo: 8.6, alto: 3.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdadbd9, PIEDRA = 0x75695a, HIERRO = 0x25272a;
  const piedras = [0x94866f, 0x857762, 0xa08f74, 0x786d5d, 0x8d7b62, 0x9a8b78];
  const tejas = [0x8a5a42, 0x7b4e3a, 0x96674c, 0x6f4a3a, 0x85604c];
  const X0 = 0.2, X1 = 8.2, Z0 = 0.2, Z1 = 8.4, H = 3.2;

  // Arched opening in the front wall
  const A0 = 1.1, A1 = 3.7, YB = 1.0, YS = 1.35, RISE = 1.25;
  const cx = (A0 + A1) / 2, rx = (A1 - A0) / 2;
  const arco = x => {
    const t = (x - cx) / rx;
    return YS + RISE * Math.sqrt(Math.max(0, 1 - t * t));
  };

  // Main volume and perimeter walls rising above the flat roof
  caja(X0, X1, 0, 3.0, 0.55, Z1, 'liso', BLANCO);
  techo(X0 + 0.3, X1 - 0.3, 0.55, Z1 - 0.3, 3.01, 'concreto', 0x8b8780);
  caja(X0, X0 + 0.3, 3.0, H, 0.55, Z1, 'liso', BLANCO);
  caja(X1 - 0.3, X1, 3.0, H, 0.55, Z1, 'liso', BLANCO);
  caja(X0, X1, 3.0, H, Z1 - 0.3, Z1, 'liso', BLANCO);

  // Front wall, built around the arch
  caja(X0, A0, 0, H, Z0, 0.55, 'liso', BLANCO);
  caja(A1, X1, 0, H, Z0, 0.55, 'liso', BLANCO);
  caja(A0, A1, 0, YB, Z0, 0.55, 'liso', BLANCO);
  const N = 24;
  for (let i = 0; i < N; i++) {
    const xa = cx - rx * Math.cos(Math.PI * i / N);
    const xb = cx - rx * Math.cos(Math.PI * (i + 1) / N);
    const ya = arco(xa), yb = arco(xb);
    cuad([xa, ya, Z0], [xb, yb, Z0], [xb, H, Z0], [xa, H, Z0], 'liso', BLANCO);
    cuad([xa, ya, Z0], [xb, yb, Z0], [xb, yb, 0.55], [xa, ya, 0.55], 'liso', 0xc4c5c2);
  }
  caja(A0, A1, 3.0, H, 0.5, 0.55, 'liso', BLANCO);

  // Recessed glass and iron grille
  ventana('frente', A0, A1, YB, 2.62, 0.54, {vidrio: 0x52645a, marco: HIERRO, grosor: 0.05, saliente: 0.04, nx: 4, ny: 1});
  const NB = 17;
  for (let i = 1; i < NB; i++) {
    const x = A0 + (A1 - A0) * i / NB;
    caja(x - 0.012, x + 0.012, YB, arco(x), 0.34, 0.365, 'metal', HIERRO);
  }
  caja(A0, A1, 1.12, 1.16, 0.33, 0.375, 'metal', HIERRO);
  const mitad = rx * Math.sqrt(1 - Math.pow((2.0 - YS) / RISE, 2));
  caja(cx - mitad, cx + mitad, 1.96, 2.0, 0.33, 0.375, 'metal', HIERRO);

  // Stone base with a projecting lower course
  caja(X0 - 0.06, X1 + 0.06, 0, 1.0, Z0 - 0.06, Z0, 'concreto', PIEDRA);
  caja(X0 - 0.06, X1 + 0.06, 0, 1.0, Z1, Z1 + 0.06, 'concreto', PIEDRA);
  caja(X0 - 0.06, X0, 0, 1.0, Z0, Z1, 'concreto', PIEDRA);
  caja(X1, X1 + 0.06, 0, 1.0, Z0, Z1, 'concreto', PIEDRA);
  caja(X0 - 0.12, X1 + 0.12, 0, 0.38, Z0 - 0.14, Z0 - 0.06, 'concreto', 0x7c7060);

  const mamposteria = (cara, s0, s1, y0, y1, filas, p, semilla) => {
    const alto = (y1 - y0) / filas;
    for (let f = 0; f < filas; f++) {
      let s = s0, k = 0;
      while (s < s1 - 0.02) {
        const w = 0.34 + 0.09 * ((k * 5 + f * 3 + semilla) % 5);
        let e = Math.min(s + w, s1);
        if (s1 - e < 0.2) e = s1;
        const c = piedras[(k * 7 + f * 5 + semilla + (k * k) % 4) % piedras.length];
        pano(cara, s + 0.012, e - 0.012, y0 + f * alto + 0.012, y0 + (f + 1) * alto - 0.012, p, 'concreto', c);
        s = e;
        k++;
      }
    }
  };
  mamposteria('frente', X0 - 0.06, X1 + 0.06, 0.38, 1.0, 3, Z0 - 0.07, 1);
  mamposteria('frente', X0 - 0.12, X1 + 0.12, 0, 0.38, 1, Z0 - 0.15, 3);
  mamposteria('der', Z0 - 0.06, Z1 + 0.06, 0, 1.0, 4, X1 + 0.07, 2);
  mamposteria('izq', Z0 - 0.06, Z1 + 0.06, 0, 1.0, 4, X0 - 0.07, 4);

  // Drain outlet in the stone base
  caja(5.55, 5.73, 0.55, 0.73, Z0 - 0.09, Z0 - 0.06, 'concreto', 0x5d554a);
  pano('frente', 5.58, 5.7, 0.58, 0.7, Z0 - 0.095, 'liso', 0x171614);

  // Street sign, stone plaque and small fittings at the right end
  caja(7.35, 7.93, 2.8, 3.05, Z0 - 0.03, Z0, 'metal', 0x202522);
  aviso('frente', 7.37, 7.91, 2.93, 3.03, Z0 - 0.04, 'CALLE', {fondo: 0x17683f, tinta: 0xffffff});
  aviso('frente', 7.37, 7.91, 2.82, 2.92, Z0 - 0.04, 'BOGOTA', {fondo: 0x151917, tinta: 0xe8e8e8});
  caja(7.42, 7.84, 2.2, 2.44, Z0 - 0.025, Z0, 'concreto', 0xb7a184);
  for (let i = 0; i < 3; i++) {
    pano('frente', 7.47, 7.79, 2.25 + i * 0.06, 2.27 + i * 0.06, Z0 - 0.032, 'liso', 0x80705b);
  }
  caja(7.98, 8.08, 2.23, 2.3, Z0 - 0.05, Z0, 'metal', 0x77797a);
  // Weathered patch on the plaster
  pano('frente', 4.72, 4.82, 2.02, 2.27, Z0 - 0.006, 'liso', 0xa7a7a2);

  // Inferred garden elevation: door and two windows
  caja(3.65, 4.75, 0, 2.3, Z1, Z1 + 0.09, 'liso', 0x4b3a2c);
  pano('fondo', 3.75, 4.65, 0.05, 2.2, Z1 + 0.1, 'liso', 0x68503a);
  ventana('fondo', 1.2, 2.7, 1.15, 2.35, Z1, {vidrio: 0x4e5e63, marco: 0x4b3a2c, nx: 3, ny: 2});
  ventana('fondo', 5.7, 7.2, 1.15, 2.35, Z1, {vidrio: 0x4e5e63, marco: 0x4b3a2c, nx: 3, ny: 2});

  // Clay barrel-tile coping on all four sides
  const coronacion = (P, s0, s1, n, semilla) => {
    const DE = 0.17, DM = -0.15, DI = -0.47, YE = 3.22, YM = 3.41;
    cuad(P(s0, YE, DE), P(s1, YE, DE), P(s1, YM, DM), P(s0, YM, DM), 'liso', 0x5d3e30);
    cuad(P(s0, YE, DI), P(s1, YE, DI), P(s1, YM, DM), P(s0, YM, DM), 'liso', 0x5d3e30);
    const paso = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const c = s0 + (i + 0.5) * paso, w = paso * 0.42, h = 0.065;
      const perfil = [[c - w, 0], [c - w * 0.5, h], [c + w * 0.5, h], [c + w, 0]];
      const col = tejas[(i * 3 + semilla + (i * i) % 7) % tejas.length];
      for (let k = 0; k < 3; k++) {
        const a = perfil[k], b = perfil[k + 1];
        cuad(P(a[0], YE + a[1], DE), P(b[0], YE + b[1], DE), P(b[0], YM + b[1], DM), P(a[0], YM + a[1], DM), 'liso', col);
        cuad(P(a[0], YE + a[1], DI), P(b[0], YE + b[1], DI), P(b[0], YM + b[1], DM), P(a[0], YM + a[1], DM), 'liso', col);
      }
      cuad(P(perfil[0][0], YE, DE), P(perfil[3][0], YE, DE), P(perfil[2][0], YE + h, DE), P(perfil[1][0], YE + h, DE), 'liso', 0x4a3026);
    }
  };
  // Mortar bed and eaves under the tiles
  caja(0.03, 8.37, 3.15, 3.22, 0.03, 0.67, 'liso', 0x745746);
  caja(0.03, 8.37, 3.15, 3.22, 7.93, 8.57, 'liso', 0x745746);
  caja(0.03, 0.67, 3.15, 3.22, 0.67, 7.93, 'liso', 0x745746);
  caja(7.73, 8.37, 3.15, 3.22, 0.67, 7.93, 'liso', 0x745746);

  coronacion((s, y, d) => [s, y, Z0 - d], 0.03, 8.37, 38, 0);
  coronacion((s, y, d) => [s, y, Z1 + d], 0.03, 8.37, 38, 2);
  coronacion((s, y, d) => [X0 - d, y, s], 0.35, 8.25, 36, 1);
  coronacion((s, y, d) => [X1 + d, y, s], 0.35, 8.25, 36, 3);

  // Ridge caps
  caja(0.03, 8.37, 3.38, 3.5, 0.28, 0.42, 'liso', 0x80543f);
  caja(0.03, 8.37, 3.38, 3.5, 8.18, 8.32, 'liso', 0x80543f);
  caja(0.28, 0.42, 3.38, 3.5, 0.42, 8.18, 'liso', 0x80543f);
  caja(7.98, 8.12, 3.38, 3.5, 0.42, 8.18, 'liso', 0x80543f);
}

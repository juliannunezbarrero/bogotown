export const medidas = { ancho: 58, fondo: 18.8, alto: 25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd8dae4, AZUL = 0x2c4f96, TRIM = 0xe2e3ea, GRIS = 0x8b8d92;
  const VID = 0x2a3138, OSC = 0x1b1f24, MARCO = 0xb9ad8f, NEGRO = 0x24211f;
  const X0 = 0.15, X1 = 57.85, ZF = 18.65;
  const YB = 6.9, YT = 22.9, YP = 23.4;
  const S0 = 8.3, S1 = 9.7; // vertical slot on the left side

  // ---------- Upper volume (5 hotel floors) ----------
  caja(X0, X1, YB, YT, 0, S0, 'liso', BLANCO);
  caja(1.0, X1, YB, YT, S0, S1, 'liso', BLANCO);
  caja(X0, X1, YB, YT, S1, ZF, 'liso', BLANCO);
  // taller core at the back left
  caja(X0, 9, YT, 25, S1, ZF, 'liso', BLANCO);
  pano('frente', X0, 9, YP, 25, S1 - 0.02, 'liso', AZUL);
  // slot: slabs between the recessed openings
  caja(X0, 1.0, YB, 7.4, S0, S1, 'liso', AZUL);
  for (let j = 0; j < 4; j++) {
    caja(X0, 1.0, 9.6 + 3 * j, 10.4 + 3 * j, S0, S1, 'liso', j === 0 ? AZUL : BLANCO);
  }
  caja(X0, 1.0, 21.6, YT, S0, S1, 'liso', BLANCO);
  for (let j = 0; j < 5; j++) {
    pano('izq', S0, S1, 7.4 + 3 * j, (j === 4 ? 21.6 : 9.6 + 3 * j), 0.97, 'vidrio', OSC);
  }

  // ---------- Parapet and roof ----------
  caja(X0, X1, YT, YP, 0, 0.25, 'liso', BLANCO);
  caja(9, X1, YT, YP, ZF - 0.25, ZF, 'liso', BLANCO);
  caja(X0, X0 + 0.25, YT, YP, 0.25, S1, 'liso', BLANCO);
  caja(X1 - 0.25, X1, YT, YP, 0.25, ZF - 0.25, 'liso', BLANCO);
  techo(X0 + 0.25, X1 - 0.25, 0.25, S1, YT + 0.03, 'concreto', 0x8f8f8c);
  techo(9, X1 - 0.25, S1, ZF - 0.25, YT + 0.03, 'concreto', 0x8f8f8c);
  caja(24, 29, YT, 24.6, 11, 15.5, 'liso', 0xc9cbd2);
  for (let k = 0; k < 5; k++) {
    caja(33 + k * 3.6, 35 + k * 3.6, YT, 24.1, 12, 14, 'metal', 0x9da1a5);
  }

  // ---------- Pixel mosaic ----------
  const hash = (a, b, c) => {
    const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const filas = [[6.9, 7.6, false], [7.6, 8.3, false]];
  for (let j = 0; j < 5; j++) {
    filas.push([8.3 + 3 * j, 9.5 + 3 * j, true]);
    filas.push([9.5 + 3 * j, 10.4 + 3 * j, false]);
    filas.push([10.4 + 3 * j, j === 4 ? 23.4 : 11.3 + 3 * j, false]);
  }
  function mosaico(cara, cols, B, p, dir, semilla, densidad) {
    cols.forEach((c, i) => {
      const cx = (c[0] + c[1]) / 2, b = B(cx);
      let tope = YB;
      filas.forEach(f => { if ((f[0] + f[1]) / 2 < b) tope = f[1]; });
      if (tope > YB) pano(cara, c[0], c[1], YB, tope, p + dir * 0.02, 'liso', AZUL);
      filas.forEach((f, j) => {
        if (c[2] && f[2]) return; // window here
        const cy = (f[0] + f[1]) / 2, ad = Math.abs(cy - b);
        const h = hash(i, j, semilla), h2 = hash(i, j, semilla + 5);
        let s = 0;
        if (ad < 1.7) {
          if ((i + j) % 2 === 0 || h < 0.15) s = 1;
        } else if (ad < 7.5 && h < densidad) {
          s = (1 - (ad - 1.7) / 7.5) * (0.55 + 0.45 * h2);
        }
        if (s < 0.2) return;
        const w = (c[1] - c[0]) * s / 2, t = (f[1] - f[0]) * s / 2;
        const mx = cx + (h2 - 0.5) * ((c[1] - c[0]) - 2 * w) * 0.8;
        pano(cara, mx - w, mx + w, cy - t, cy + t, p + dir * 0.04, 'liso', cy < b ? BLANCO : AZUL);
      });
    });
  }
  const colsF = [];
  for (let k = 0; k < 16; k++) {
    const o = 0.2 + 3.6 * k;
    colsF.push([k === 0 ? X0 : o, o + 0.95, false]);
    colsF.push([o + 0.95, o + 2.65, true]);
    colsF.push([o + 2.65, k === 15 ? X1 : o + 3.6, false]);
  }
  const bFrente = x => x < 7.4 ? 14.6 + 0.36 * x : 10.4 + 5.8 * (((x - 7.4) % 10.8) / 10.8);
  mosaico('frente', colsF, bFrente, 0, -1, 1, 0.6);
  mosaico('fondo', colsF, x => bFrente(58 - x), ZF, 1, 2, 0.35);

  const tramo = (a, b, n) => {
    const r = [];
    for (let i = 0; i < n; i++) r.push([a + (b - a) * i / n, a + (b - a) * (i + 1) / n, false]);
    return r;
  };
  mosaico('izq', tramo(0, S0, 7), z => 17.2 - 0.85 * z, X0, -1, 3, 0.6);
  mosaico('izq', tramo(S1, ZF, 8), z => 11.8 - 0.28 * (z - S1), X0, -1, 4, 0.55);
  mosaico('der', tramo(0, ZF, 16), z => 15.5 - 0.35 * z, X1, 1, 6, 0.5);

  // ---------- Hotel windows: 16 columns x 5 floors ----------
  for (let k = 0; k < 16; k++) {
    const a = 0.2 + 3.6 * k + 0.98;
    for (let j = 0; j < 5; j++) {
      const y = 8.32 + 3 * j;
      ventana('frente', a, a + 1.64, y, y + 1.16, -0.05,
        { vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.14, nx: 2, ny: 1 });
      if (k > 1) ventana('fondo', a, a + 1.64, y, y + 1.16, ZF + 0.04,
        { vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.08 });
    }
  }
  for (let j = 0; j < 5; j++) {
    ventana('der', 8.5, 9.9, 7.5 + 3 * j, 9.6 + 3 * j, X1 + 0.05,
      { vidrio: OSC, marco: MARCO, grosor: 0.08, saliente: 0.05 });
  }

  // ---------- NOVOTEL rooftop lettering ----------
  const O = [[0.28, 0], [0.72, 0], [1, 0.3], [1, 0.7], [0.72, 1], [0.28, 1], [0, 0.7], [0, 0.3], [0.28, 0]];
  const letras = [
    [[[0, 0], [0, 1], [1, 0], [1, 1]]],
    [O],
    [[[0, 1], [0.5, 0], [1, 1]]],
    [O],
    [[[0, 1], [1, 1]], [[0.5, 0], [0.5, 1]]],
    [[[1, 0], [0, 0], [0, 1], [1, 1]], [[0, 0.5], [0.85, 0.5]]],
    [[[0, 1], [0, 0], [1, 0]]]
  ];
  function rotulo(P, largo, y0, alto) {
    const paso = largo / 7, an = paso * 0.68, g = 0.1;
    letras.forEach((trazos, n) => trazos.forEach(t => {
      for (let i = 0; i < t.length - 1; i++) {
        const ax = n * paso + t[i][0] * an, ay = y0 + t[i][1] * alto;
        const bx = n * paso + t[i + 1][0] * an, by = y0 + t[i + 1][1] * alto;
        const L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
        const ux = (bx - ax) / L * g, uy = (by - ay) / L * g;
        cuad(P(ax - ux - uy, ay - uy + ux), P(bx + ux - uy, by + uy + ux),
          P(bx + ux + uy, by + uy - ux), P(ax - ux + uy, ay - uy - ux), 'metal', GRIS);
      }
    }));
  }
  rotulo((s, y) => [0.05, y, 11.0 - s], 10.6, 21.9, 1.1);
  rotulo((s, y) => [47.2 + s, y, -0.09], 10.4, 21.9, 1.1);

  // ---------- Base: recessed ground floor and mezzanine ----------
  caja(X0, X1, 6.35, YB, 0, ZF, 'liso', TRIM);
  caja(X0, X1, 2.9, 6.35, 2.0, ZF, 'liso', TRIM);
  caja(X0, X1, 0, 2.9, 3.2, ZF, 'liso', 0xc9cad0);
  caja(X0, X1, 2.9, 3.9, 1.3, 2.0, 'liso', TRIM);
  // soffits
  cuad([X0, 6.34, 0], [X1, 6.34, 0], [X1, 6.34, 2.0], [X0, 6.34, 2.0], 'liso', 0xd2d3d8);
  cuad([X0, 2.89, 1.3], [X1, 2.89, 1.3], [X1, 2.89, 3.2], [X0, 2.89, 3.2], 'liso', 0xc4c5ca);

  // columns every two windows
  for (let k = 1; k < 8; k++) {
    const x = 0.2 + 7.2 * k;
    caja(x - 0.47, x + 0.47, 0, 6.35, 0.6, 2.0, 'liso', TRIM);
    caja(x - 0.4, x + 0.4, 0, 2.9, 2.0, 3.2, 'liso', TRIM);
  }
  caja(X0, 0.75, 0, 6.35, 0.6, 3.2, 'liso', TRIM);
  caja(57.25, X1, 0, 6.35, 0.6, 3.2, 'liso', TRIM);

  // glazing per bay
  for (let k = 0; k < 8; k++) {
    const a = k === 0 ? 0.75 : 0.2 + 7.2 * k + 0.47;
    const b = k === 7 ? 57.25 : 0.2 + 7.2 * (k + 1) - 0.47;
    ventana('frente', a, b, 3.9, 6.33, 1.97,
      { vidrio: OSC, marco: NEGRO, grosor: 0.09, saliente: 0.05, nx: 4, ny: 1 });
    ventana('frente', a, b, 0.05, 2.85, 3.17,
      { vidrio: OSC, marco: NEGRO, grosor: 0.08, saliente: 0.05, nx: k === 3 ? 4 : 5, ny: 1 });
  }

  // entrance bay with the blue sign
  const e0 = 22.27, e1 = 28.53;
  caja(e0, e1, 2.85, 3.95, 0.95, 1.3, 'liso', 0x223f7c);
  aviso('frente', e0 + 1.4, e1 - 1.4, 3.22, 3.82, 0.93, 'NOVOTEL', { fondo: 0x223f7c, tinta: 0xffffff });
  aviso('frente', e0 + 1.9, e1 - 1.9, 2.95, 3.2, 0.93, 'HOTELS & RESORTS', { fondo: 0x223f7c, tinta: 0xffffff });
  ventana('frente', 24.2, 26.6, 0.03, 2.4, 3.09,
    { vidrio: 0x39434b, marco: 0x8d9094, grosor: 0.08, saliente: 0.06, nx: 2, ny: 1 });

  // glass balustrade of the restaurant terrace
  baranda('frente', 7.87, 14.13, 0, 0.9, { alto: 1.05, color: 0x8d9094, vidrio: 0x9fb0b5 });
  baranda('frente', 15.07, 21.33, 0, 0.9, { alto: 1.05, color: 0x8d9094, vidrio: 0x9fb0b5 });

  // ---------- Base side walls ----------
  pano('izq', 3.2, ZF, 1.3, 2.9, X0 - 0.02, 'liso', AZUL);
  pano('izq', 2.0, ZF, 2.9, YB, X0 - 0.02, 'liso', AZUL);
  ventana('izq', 3.4, 8.6, 4.0, 6.2, X0 - 0.04,
    { vidrio: OSC, marco: TRIM, grosor: 0.12, saliente: 0.06, nx: 6, ny: 1 });
  pano('der', 2.0, ZF, 2.9, YB, X1 + 0.02, 'liso', AZUL);
  ventana('der', 3.4, 8.6, 4.0, 6.2, X1 + 0.04,
    { vidrio: OSC, marco: TRIM, grosor: 0.12, saliente: 0.06, nx: 4, ny: 1 });

  // ---------- Base, back side ----------
  for (let k = 0; k < 8; k++) {
    const a = 1.6 + 7.2 * k;
    ventana('fondo', a, a + 4.4, 4.0, 6.0, ZF + 0.02,
      { vidrio: OSC, marco: NEGRO, grosor: 0.08, saliente: 0.05, nx: 3, ny: 1 });
    if (k % 3 === 1) {
      pano('fondo', a, a + 3.2, 0, 2.6, ZF + 0.03, 'metal', 0x74787d);
    }
  }
}

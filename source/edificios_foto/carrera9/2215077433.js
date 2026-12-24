export const medidas = { ancho: 6.8, fondo: 32, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xd9632b, PLATA = 0xd3d5d6, BLANCO = 0xe9e9e6, GRIS = 0x8d9092;
  const SOFITO = 0xc9cac6, OSCURO = 0x2b2e31, AMAR = 0xd9a52a;
  const X0 = 0.05, X1 = 6.75, Z0 = 0.05, Z1 = 31.95;
  const YB = 4.6, YF = 4.82, YT = 5.6;

  // ---------- Canopy: deck, light lower band, orange fascia ----------
  caja(X0 + 0.2, X1 - 0.2, YB, 5.3, Z0 + 0.2, Z1 - 0.2, 'liso', GRIS);
  const anillo = (y0, y1, e, col) => {
    caja(X0 + e, X1 - e, y0, y1, Z0 + e, Z0 + 0.25, 'liso', col);
    caja(X0 + e, X1 - e, y0, y1, Z1 - 0.25, Z1 - e, 'liso', col);
    caja(X0 + e, X0 + 0.25, y0, y1, Z0 + 0.25, Z1 - 0.25, 'liso', col);
    caja(X1 - 0.25, X1 - e, y0, y1, Z0 + 0.25, Z1 - 0.25, 'liso', col);
  };
  anillo(YB, YF, 0.03, PLATA);
  anillo(YF, YT, 0, NAR);

  // Roof sheet seams
  techo(X0 + 0.25, X1 - 0.25, Z0 + 0.25, Z1 - 0.25, 5.31, 'metal', 0xa3a6a7);
  for (let i = 1; i < 21; i++) {
    const z = i * 1.5;
    caja(X0 + 0.25, X1 - 0.25, 5.3, 5.35, z, z + 0.06, 'metal', 0x8f9294);
  }

  // Soffit with panel joints and recessed lights
  const sof = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);
  sof(X0 + 0.03, X1 - 0.03, Z0 + 0.03, Z1 - 0.03, YB - 0.005, 'liso', SOFITO);
  for (let i = 1; i < 16; i++) {
    sof(X0 + 0.1, X1 - 0.1, i * 2, i * 2 + 0.03, YB - 0.015, 'liso', 0xa9aba8);
  }
  for (let i = 0; i < 8; i++) {
    const z = 2.7 + i * 3.75;
    sof(1.3, 1.9, z, z + 0.6, YB - 0.02, 'liso', 0xfafaf2);
    sof(4.9, 5.5, z, z + 0.6, YB - 0.02, 'liso', 0xfafaf2);
  }

  // ---------- Curved silver swoosh at the front corners ----------
  const curva = t => YF + (YT - YF) * Math.sqrt(t);
  const N = 10;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    // front face, rising towards the right corner
    const a = 4.35 + 2.4 * t0, b = 4.35 + 2.4 * t1;
    cuad([a, YF, 0.03], [b, YF, 0.03], [b, curva(t1), 0.03], [a, curva(t0), 0.03], 'liso', PLATA);
    // long sides, falling away from the front corner
    const za = 0.05 + 1.5 * t0, zb = 0.05 + 1.5 * t1;
    const ya = curva(1 - t0), yb = curva(1 - t1);
    for (const x of [0.03, 6.77]) {
      cuad([x, YF, za], [x, YF, zb], [x, yb, zb], [x, ya, za], 'liso', PLATA);
    }
  }

  // Brand emblem: white disc with orange swoosh, then lettering
  const emblema = (x, xs) => {
    const cy = 5.21, cz = 2.1, r = 0.34, n = 12;
    for (let i = 0; i < n; i += 2) {
      const p = k => {
        const g = 2 * Math.PI * k / n;
        return [x, cy + r * Math.sin(g), cz + r * 1.25 * Math.cos(g)];
      };
      cuad([x, cy, cz], p(i), p(i + 1), p(i + 2), 'liso', BLANCO);
    }
    cuad([xs, 4.98, 1.86], [xs, 5.06, 2.02], [xs, 5.42, 2.36], [xs, 5.3, 2.12], 'liso', NAR);
    cuad([xs, 4.96, 2.1], [xs, 5.02, 2.24], [xs, 5.26, 2.44], [xs, 5.16, 2.28], 'liso', 0xb8322a);
  };
  emblema(6.775, 6.79);
  emblema(0.025, 0.01);
  aviso('der', 2.7, 6.1, 4.9, 5.52, 6.78, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
  aviso('izq', 2.7, 6.1, 4.9, 5.52, 0.02, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});

  // ---------- Pump islands ----------
  const surtidor = z => {
    const a = 2.85, b = 3.95, d = 0.36;
    caja(a, b, 0.15, 0.55, z - d, z + d, 'liso', NAR);
    caja(a, b, 0.55, 1.75, z - d, z + d, 'metal', 0xc4c7c7);
    caja(a - 0.04, b + 0.04, 1.75, 2.25, z - d - 0.04, z + d + 0.04, 'liso', BLANCO);
    // displays
    ventana('frente', a + 0.12, b - 0.12, 0.85, 1.65, z - d, {vidrio: 0x34434c, marco: 0x55595c, grosor: 0.05, saliente: 0.03, ny: 2});
    ventana('fondo', a + 0.12, b - 0.12, 0.85, 1.65, z + d, {vidrio: 0x34434c, marco: 0x55595c, grosor: 0.05, saliente: 0.03, ny: 2});
    ventana('der', z - 0.27, z + 0.27, 1.15, 1.65, b, {vidrio: 0x34434c, marco: 0x55595c, grosor: 0.04, saliente: 0.03});
    ventana('izq', z - 0.27, z + 0.27, 1.15, 1.65, a, {vidrio: 0x34434c, marco: 0x55595c, grosor: 0.04, saliente: 0.03});
    pano('frente', a + 0.05, b - 0.05, 1.86, 2.14, z - d - 0.05, 'liso', NAR);
    pano('fondo', a + 0.05, b - 0.05, 1.86, 2.14, z + d + 0.05, 'liso', NAR);
    // nozzles and hoses on both service sides
    for (const s of [-1, 1]) {
      const x = s < 0 ? a : b;
      const x0 = s < 0 ? x - 0.1 : x, x1 = s < 0 ? x : x + 0.1;
      for (const o of [-0.2, 0.08]) {
        caja(x0, x1, 0.72, 1.05, z + o, z + o + 0.12, 'liso', OSCURO);
        caja(s < 0 ? x - 0.05 : x, s < 0 ? x : x + 0.05, 0.3, 0.72, z + o + 0.04, z + o + 0.08, 'liso', OSCURO);
      }
    }
  };

  const defensa = z => {
    caja(2.72, 2.8, 0.15, 0.95, z, z + 0.08, 'metal', AMAR);
    caja(4.0, 4.08, 0.15, 0.95, z, z + 0.08, 'metal', AMAR);
    caja(2.72, 4.08, 0.87, 0.95, z, z + 0.08, 'metal', AMAR);
  };

  for (const c of [5, 16, 27]) {
    // kerbed island
    caja(2.55, 4.25, 0, 0.13, c - 2.7, c + 2.7, 'concreto', AMAR);
    caja(2.65, 4.15, 0, 0.15, c - 2.6, c + 2.6, 'concreto', 0xa7a59e);

    // column with base and capital
    caja(3.05, 3.75, 0.1, YB + 0.05, c - 0.35, c + 0.35, 'liso', NAR);
    caja(2.98, 3.82, 0.1, 0.45, c - 0.42, c + 0.42, 'concreto', 0x77797a);
    caja(2.95, 3.85, 4.42, YB + 0.02, c - 0.45, c + 0.45, 'liso', PLATA);

    // glazed sign case fixed to the front and back of the column
    caja(2.9, 3.9, 2.65, 4.3, c - 0.5, c - 0.35, 'liso', BLANCO);
    ventana('frente', 2.93, 3.87, 2.68, 4.27, c - 0.5, {vidrio: 0x3b4a52, marco: BLANCO, grosor: 0.07, saliente: 0.04, ny: 3});
    caja(2.9, 3.9, 2.65, 4.3, c + 0.35, c + 0.5, 'liso', BLANCO);
    ventana('fondo', 2.93, 3.87, 2.68, 4.27, c + 0.5, {vidrio: 0x3b4a52, marco: BLANCO, grosor: 0.07, saliente: 0.04, ny: 3});

    // extinguisher box on the column side
    caja(3.75, 3.9, 1.1, 1.75, c - 0.17, c + 0.17, 'liso', 0xb32620);

    surtidor(c - 1.5);
    surtidor(c + 1.5);
    defensa(c - 2.5);
    defensa(c + 2.42);
  }
}

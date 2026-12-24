export const medidas = { ancho: 13, fondo: 20, alto: 4.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MALLA = 0x24272a, MALLA2 = 0x2d3134, NEGRO = 0x15181a, PALO = 0x33291f;
  const LONA = 0xb9b8ae, LONA2 = 0xa5a59c, GRIS = 0x5d6366, COSTURA = 0xd2d1c8;
  const E = 3.0;

  // ---------- Shade-net roof: tensioned surface with pointed peaks ----------
  const picos = [
    [8.5, 8.5, 2.5, 4.5, 1.15],
    [2.66, 5.06, 8.0, 3.85, 1.2],
    [5.06, 5.06, 8.0, 4.15, 0.8],
    [8.5, 8.5, 8.0, 4.1, 1.1],
    [11.5, 11.5, 7.0, 3.9, 1.1]
  ];
  const h = (x, z) => {
    let m = 0;
    for (const [xa, xb, zp, H, L] of picos) {
      const dx = x < xa ? xa - x : (x > xb ? x - xb : 0);
      const dz = z - zp;
      m = Math.max(m, (H - E) * Math.exp(-Math.sqrt(dx * dx + dz * dz) / L));
    }
    return E + m;
  };
  const red = (x0, x1, nx, z0, z1, nz) => {
    const sx = (x1 - x0) / nx, sz = (z1 - z0) / nz;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const a = x0 + i * sx, b = x0 + (i + 1) * sx;
      const c = z0 + j * sz, d = z0 + (j + 1) * sz;
      cuad([a, h(a, c), c], [b, h(b, c), c], [b, h(b, d), d], [a, h(a, d), d],
        'liso', (i % 4 === 3) ? MALLA2 : MALLA);
    }
  };
  red(6.5, 13, 13, 0, 11, 22);
  red(1.7, 6.5, 10, 6, 11, 10);

  // ---------- Dark volumes below the net ----------
  caja(6.9, 12.7, 0, E, 1.6, 11, 'liso', NEGRO);
  caja(1.7, 6.9, 0, E, 6.15, 11, 'liso', NEGRO);

  // Sagging valances along the net's edges
  const faldonX = (x0, x1, n, z, caida) => {
    const s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * s, b = a + s;
      const ca = caida + 0.2 * Math.sin(Math.PI * i / n) + 0.05 * (i % 2);
      const cb = caida + 0.2 * Math.sin(Math.PI * (i + 1) / n) + 0.05 * ((i + 1) % 2);
      cuad([a, h(a, z) - ca, z], [b, h(b, z) - cb, z], [b, h(b, z), z], [a, h(a, z), z], 'liso', MALLA2);
    }
  };
  const faldonZ = (z0, z1, n, x, caida) => {
    const s = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * s, b = a + s;
      const ca = caida + 0.06 * (i % 2), cb = caida + 0.06 * ((i + 1) % 2);
      cuad([x, h(x, a) - ca, a], [x, h(x, b) - cb, b], [x, h(x, b), b], [x, h(x, a), a], 'liso', MALLA2);
    }
  };
  faldonX(6.5, 13, 13, 0, 0.25);
  faldonX(1.7, 6.5, 10, 6, 0.3);
  faldonZ(0, 11, 22, 13, 0.3);
  faldonZ(0, 6, 12, 6.5, 0.3);

  // Timber posts and beams
  for (const x of [6.52, 8.4, 9.9, 11.3, 12.84]) caja(x, x + 0.14, 0, E, 0.02, 0.16, 'liso', PALO);
  for (const z of [2.6, 5.2, 7.8, 10.6]) caja(12.84, 12.98, 0, E, z, z + 0.14, 'liso', PALO);
  for (const z of [2.0, 4.0, 5.86]) caja(6.52, 6.66, 0, E, z, z + 0.14, 'liso', PALO);
  for (const x of [3.2, 4.9]) caja(x, x + 0.12, 0, E, 6.02, 6.15, 'liso', PALO);
  caja(6.52, 12.98, 2.88, 2.97, 0.04, 0.13, 'liso', PALO);
  caja(12.87, 12.96, 2.88, 2.97, 0.1, 11, 'liso', PALO);
  caja(6.54, 6.63, 2.88, 2.97, 0.1, 6.15, 'liso', PALO);
  caja(1.45, 6.6, 2.9, 3.0, 6.01, 6.15, 'liso', PALO);

  // Tall pole at the junction of tarp and net
  caja(1.9, 2.0, 0, 4.9, 6.02, 6.13, 'liso', PALO);

  // Peak poles, with the leaning tip of the front one
  caja(8.45, 8.55, 2.9, 4.52, 2.45, 2.55, 'liso', PALO);
  cuad([8.44, 4.4, 2.5], [8.56, 4.4, 2.5], [8.76, 4.84, 2.5], [8.67, 4.87, 2.5], 'liso', PALO);
  caja(5.0, 5.12, 2.9, 4.36, 7.94, 8.06, 'liso', PALO);
  caja(4.86, 5.22, 4.1, 4.2, 7.95, 8.05, 'liso', PALO);
  caja(8.45, 8.55, 2.9, 4.25, 7.95, 8.05, 'liso', PALO);
  caja(11.45, 11.55, 2.9, 4.05, 6.95, 7.05, 'liso', PALO);

  // Dark see-through openings in the net
  const osc = { vidrio: 0x2b3432, marco: 0x1d2022, grosor: 0.05, saliente: 0.04 };
  ventana('frente', 7.05, 8.3, 0.9, 2.5, 1.6, { ...osc, nx: 2, ny: 1 });
  ventana('frente', 8.6, 9.8, 0.9, 2.5, 1.6, { ...osc, nx: 2, ny: 1 });
  ventana('frente', 10.05, 11.2, 0.9, 2.5, 1.6, { ...osc, nx: 2, ny: 1 });
  ventana('frente', 11.45, 12.6, 0.9, 2.5, 1.6, { ...osc, nx: 2, ny: 1 });
  ventana('frente', 5.15, 6.4, 0.9, 2.4, 6.15, { ...osc, nx: 2, ny: 1 });
  for (const z of [2.9, 5.5, 8.1]) ventana('der', z, z + 2.2, 0.9, 2.5, 12.7, { ...osc, nx: 2, ny: 1 });

  // Folds of the hanging net curtain
  for (let i = 0; i < 9; i++) {
    const x = 2.1 + i * 0.33;
    pano('frente', x, x + 0.12, 0.05, 2.85, 6.13, 'liso', i % 2 ? 0x1e2224 : 0x24292b);
  }

  // ---------- Grey tarpaulin bay on the left ----------
  caja(0.1, 1.7, 0, 2.95, 6.05, 11, 'liso', GRIS);
  inclinado(0.1, 1.7, 2.95, 6.02, 3.7, 8.5, 'liso', LONA);
  inclinado(0.1, 1.7, 3.7, 8.5, 2.95, 11, 'liso', LONA2);
  for (const x of [0.1, 1.7])
    cuad([x, 2.95, 6.05], [x, 3.7, 8.5], [x, 2.95, 11], [x, 2.95, 8.5], 'liso', LONA2);
  caja(0.1, 1.72, 2.86, 2.96, 6.01, 6.06, 'liso', 0x3a3530);
  caja(0.1, 1.7, 0, 0.1, 6.02, 6.06, 'liso', 0x44484a);

  // Yellow and blue graffiti on the tarp
  pano('frente', 1.05, 1.5, 0.85, 1.75, 6.04, 'liso', 0x3b5877);
  const aro = (cx, cy, rx, ry, n, g, col) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const p = (t, k) => [cx + (rx - k) * Math.cos(t), cy + (ry - k) * Math.sin(t), 6.025];
      cuad(p(a, 0), p(b, 0), p(b, g), p(a, g), 'liso', col);
    }
  };
  aro(0.5, 1.45, 0.34, 0.5, 14, 0.06, 0xc79a35);
  aro(1.08, 1.55, 0.36, 0.4, 14, 0.06, 0xc79a35);
  aro(0.78, 1.95, 0.3, 0.24, 12, 0.05, 0xc79a35);

  // ---------- Pale tarpaulin greenhouse at the back ----------
  caja(0.1, 13, 0, E, 11, 20, 'liso', 0x8d908b);
  inclinado(0.1, 13, E, 11, 4.4, 15.5, 'liso', LONA);
  inclinado(0.1, 13, 4.4, 15.5, E, 20, 'liso', LONA2);
  for (const x of [0.1, 13])
    cuad([x, E, 11], [x, 4.4, 15.5], [x, E, 20], [x, E, 15.5], 'liso', LONA);
  for (let i = 0; i <= 6; i++) {
    const x = 0.1 + i * 2.13;
    inclinado(x, x + 0.1, E + 0.02, 11, 4.42, 15.5, 'liso', COSTURA);
    inclinado(x, x + 0.1, 4.42, 15.5, E + 0.02, 20, 'liso', COSTURA);
  }
  caja(0.1, 13, 4.36, 4.45, 15.45, 15.55, 'liso', LONA2);

  // Tarp seams and lower bands on side and rear walls
  for (let i = 0; i < 7; i++) {
    const x = 0.2 + i * 2.1;
    pano('fondo', x, x + 0.08, 0, E, 19.995 + 0.005, 'liso', 0x6c706d);
  }
  for (let i = 0; i < 5; i++) {
    const z = 11.1 + i * 2.15;
    caja(12.92, 13, 0, E, z, z + 0.08, 'liso', 0x6c706d);
    caja(0.1, 0.16, 0, E, z, z + 0.08, 'liso', 0x6c706d);
  }
}

export const medidas = { ancho: 11.5, fondo: 136.4, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.5, C = W / 2, L = 136.1;
  const blanco = 0xebe8e0, crema = 0xdcd7cb, sucio = 0xb9b2a4, sombra = 0x4a453e, hueco = 0x2b2927;
  const tejas = [0xa9785c, 0x9c6d54, 0xb08367, 0x93674f, 0xa67a62];
  const yAlero = 3.74, yCumbre = 6.0;
  const pend = (yCumbre - yAlero) / C;

  // Plinth
  caja(0.1, W - 0.1, 0, 0.15, 0, L, 'concreto', 0xa39c8e);

  // Central block of burial niches, set back behind the gallery
  const nx0 = 2.95, nx1 = 8.55, nz0 = 2.7, nz1 = L - 2.7;
  caja(nx0, nx1, 0.15, 3.6, nz0, nz1, 'concreto', sombra);

  // Side niche grids: horizontal shelves and vertical dividers
  const filas = 6, y0N = 0.3, altoN = 0.49;
  for (let s = 0; s < 2; s++) {
    const a = s === 0 ? nx0 - 0.14 : nx1;
    const b = a + 0.14;
    caja(a, b, 0.15, y0N + 0.06, nz0, nz1, 'concreto', crema);
    for (let i = 1; i < filas; i++) {
      const y = y0N + i * altoN;
      caja(a, b, y - 0.06, y + 0.06, nz0, nz1, 'liso', crema);
    }
    caja(a, b, y0N + filas * altoN - 0.06, 3.6, nz0, nz1, 'liso', blanco);
    const n = 150, paso = (nz1 - nz0 - 0.16) / n;
    for (let i = 0; i <= n; i++) {
      const z = nz0 + i * paso;
      caja(a, b, 0.15, 3.6, z, z + 0.16, 'liso', crema);
    }
    // some niches sealed with pale slabs
    const cara = s === 0 ? 'izq' : 'der';
    const p = s === 0 ? nx0 - 0.05 : nx1 + 0.05;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < filas; j++) {
        if ((i * 7 + j * 5 + s * 3) % 11 < 3) {
          const z = nz0 + i * paso;
          pano(cara, z + 0.15, z + paso + 0.01, y0N + j * altoN + 0.05,
            y0N + (j + 1) * altoN - 0.05, p, 'liso', (i + j) % 2 ? 0xd3cdc0 : 0xc4bcae);
        }
      }
    }
  }

  // End walls of the niche block
  for (let e = 0; e < 2; e++) {
    const cara = e === 0 ? 'frente' : 'fondo';
    const za = e === 0 ? nz0 - 0.14 : nz1;
    const zb = za + 0.14;
    const p = e === 0 ? nz0 - 0.02 : nz1 + 0.02;
    caja(nx0 - 0.14, nx0 + 0.3, 0.15, 3.6, za, zb, 'liso', blanco);
    caja(nx1 - 0.3, nx1 + 0.14, 0.15, 3.6, za, zb, 'liso', blanco);
    caja(nx0 + 0.3, nx1 - 0.3, 3.2, 3.6, za, zb, 'liso', crema);
    const x0 = nx0 + 0.3, x1 = nx1 - 0.3, cols = 8, dx = (x1 - x0) / cols;
    const dy = (3.2 - 0.15) / 6;
    for (let j = 0; j < 6; j++) {
      const y = 0.15 + j * dy;
      caja(x0, x1, y, y + 0.12, za, zb, 'liso', crema);
    }
    for (let i = 1; i < cols; i++) {
      caja(x0 + i * dx - 0.07, x0 + i * dx + 0.07, 0.15, 3.2, za, zb, 'liso', crema);
    }
    rejilla(x0, x1, 0.15, 3.2, cols, 6, (a0, a1, y0, y1, i, j) => {
      const cerrado = (i * 5 + j * 3) % 7 < 2;
      if (cerrado) pano(cara, a0, a1, y0, y1, p, 'liso', 0xcfc8ba);
      else pano(cara, a0, a1, y0, y1, p, 'vidrio', hueco);
    });
  }

  // Square columns with base and capital
  const columna = (x, z) => {
    const h = 0.23;
    caja(x - h, x + h, 0.15, 3.2, z - h, z + h, 'liso', blanco);
    caja(x - h - 0.05, x + h + 0.05, 0.15, 0.42, z - h - 0.05, z + h + 0.05, 'concreto', sucio);
    caja(x - h - 0.06, x + h + 0.06, 3.0, 3.16, z - h - 0.06, z + h + 0.06, 'liso', crema);
  };
  const xs = [0.5, 3.3, 8.2, 11.0];
  const zF = 0.3, zB = L - 0.3;
  for (const x of xs) {
    columna(x, zF);
    columna(x, zB);
  }
  const tramos = 46;
  for (let i = 1; i < tramos; i++) {
    const z = zF + (zB - zF) * i / tramos;
    columna(xs[0], z);
    columna(xs[3], z);
  }

  // Perimeter entablature
  caja(0.22, W - 0.22, 3.15, 3.6, 0.02, 0.58, 'liso', blanco);
  caja(0.22, W - 0.22, 3.15, 3.6, L - 0.58, L - 0.02, 'liso', blanco);
  caja(0.22, 0.78, 3.15, 3.6, 0.58, L - 0.58, 'liso', blanco);
  caja(W - 0.78, W - 0.22, 3.15, 3.6, 0.58, L - 0.58, 'liso', blanco);
  // Ceiling slab and projecting cornice
  caja(0.05, W - 0.05, 3.56, 3.74, -0.12, L + 0.1, 'liso', crema);

  // Pediments, front and back
  const timpano = (z) => cuad([C, 3.7, z], [W - 0.1, 3.7, z], [C, yCumbre - 0.03, z], [0.1, 3.7, z], 'liso', blanco);
  timpano(0);
  timpano(L);

  // Round oculus with moulded ring
  const oculo = (z, d) => {
    const cy = 4.9, r = 0.46, R = 0.58, n = 16;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      cuad([C + r * Math.cos(a), cy + r * Math.sin(a), z + d],
        [C + R * Math.cos(a), cy + R * Math.sin(a), z + d],
        [C + R * Math.cos(b), cy + R * Math.sin(b), z + d],
        [C + r * Math.cos(b), cy + r * Math.sin(b), z + d], 'liso', crema);
    }
    for (let i = 0; i < n; i += 2) {
      const a = 2 * Math.PI * i / n, m = 2 * Math.PI * (i + 1) / n, b = 2 * Math.PI * (i + 2) / n;
      cuad([C, cy, z + d * 0.7],
        [C + r * Math.cos(a), cy + r * Math.sin(a), z + d * 0.7],
        [C + r * Math.cos(m), cy + r * Math.sin(m), z + d * 0.7],
        [C + r * Math.cos(b), cy + r * Math.sin(b), z + d * 0.7], 'vidrio', hueco);
    }
  };
  oculo(0, -0.04);
  oculo(L, 0.04);

  // Dark triangular opening on the left of the front pediment
  cuad([3.1, 4.42, -0.02], [3.75, 4.42, -0.02], [3.75, 4.85, -0.02], [2.45, 4.42, -0.02], 'liso', hueco);

  // Lettering across the base of the pediment
  aviso('frente', 2.5, 9.0, 3.84, 4.24, -0.03, 'LA VIDA ES SAGRADA', { fondo: blanco, tinta: 0x55504a });

  // Gabled clay-tile roof in strips of varied weathering
  const z0T = -0.16, z1T = L + 0.14, nT = 124, dT = (z1T - z0T) / nT;
  for (let i = 0; i < nT; i++) {
    const a = z0T + i * dT, b = a + dT;
    cuad([0, yAlero, a], [C, yCumbre, a], [C, yCumbre, b], [0, yAlero, b], 'concreto', tejas[(i * 3 + (i >> 2)) % 5]);
    cuad([W, yAlero, a], [C, yCumbre, a], [C, yCumbre, b], [W, yAlero, b], 'concreto', tejas[(i * 2 + (i >> 3) + 1) % 5]);
  }
  // Eave edges
  caja(0, 0.12, 3.64, 3.76, z0T, z1T, 'concreto', 0x8d6551);
  caja(W - 0.12, W, 3.64, 3.76, z0T, z1T, 'concreto', 0x8d6551);
  // Ridge tiles
  caja(C - 0.14, C + 0.14, 5.92, 6.08, z0T, z1T, 'concreto', 0x966b55);

  // Raking cornices on both gables
  for (const [z, pared] of [[z0T, 0], [z1T, L]]) {
    for (let s = 0; s < 2; s++) {
      const xe = s === 0 ? 0 : W;
      cuad([xe, yAlero - 0.16, z], [C, yCumbre - 0.16, z], [C, yCumbre, z], [xe, yAlero, z], 'liso', crema);
      cuad([xe, yAlero - 0.16, z], [C, yCumbre - 0.16, z], [C, yCumbre - 0.16, pared], [xe, yAlero - 0.16, pared], 'liso', sucio);
      // terracotta line of the verge tiles
      const zv = z + (pared === 0 ? -0.01 : 0.01);
      const xi = s === 0 ? 0.12 : W - 0.12;
      const yi = yAlero + 0.12 * pend;
      cuad([xi, yi - 0.05, zv], [C, yCumbre - 0.05, zv], [C, yCumbre + 0.02, zv], [xi, yi + 0.02, zv], 'concreto', 0x8d6551);
    }
  }
}

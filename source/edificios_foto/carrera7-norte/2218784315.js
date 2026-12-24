export const medidas = { ancho: 42.1, fondo: 13.7, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MORTERO = 0x94835f, REJA = 0x1b211f, TERRAZA = 3.9;
  const CREMA = 0xd8cfba, LADR = 0xa85a38, COPE = 0xb9a987, MARCO = 0x2c2c2a, VID = 0x4d5f68;
  const tonos = [0xc9ae7c, 0xbfa272, 0xd0b888, 0xb89a68, 0xd3bf94, 0xc4a77a, 0xccb27f, 0xb08c5a, 0xc7ab74, 0xd8c8a4];
  const h01 = (a, b, c) => {
    const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };

  // irregular flagstone cladding over a wall segment a -> b; n is the outward normal
  function piedra(ax, az, bx, bz, h, nc, nr, nx, nz, seed) {
    const V = (i, j) => {
      const ju = (i === 0 || i === nc) ? 0 : (h01(i, j, seed) - 0.5) * 0.62;
      const jv = (j === 0 || j === nr) ? 0 : (h01(i, j, seed + 9) - 0.5) * 0.66;
      return [(i + ju) / nc, (j + jv) / nr * h];
    };
    for (let j = 0; j < nr; j++) {
      for (let i = 0; i < nc; i++) {
        const i0 = i;
        let i1 = i + 1;
        if (i + 2 <= nc && h01(i, j, seed + 21) < 0.2) { i1 = i + 2; i++; }
        const q = [V(i0, j), V(i1, j), V(i1, j + 1), V(i0, j + 1)];
        const cu = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4;
        const cv = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
        const d = 0.015 + 0.03 * h01(i0, j, seed + 33);
        const p = q.map(([u, v]) => {
          const uu = cu + (u - cu) * 0.93, vv = cv + (v - cv) * 0.93;
          return [ax + (bx - ax) * uu + nx * d, vv, az + (bz - az) * uu + nz * d];
        });
        const r = h01(i0, j, seed + 47);
        let c = tonos[Math.floor(h01(i0, j, seed + 55) * tonos.length)];
        if (r < 0.03) c = 0xdedad0;
        else if (r < 0.08) c = 0x9a6a40;
        cuad(p[0], p[1], p[2], p[3], 'concreto', c);
      }
    }
  }

  // ---------- retaining base and garden terrace ----------
  caja(0.75, 28, 0, 3.85, 0.3, 12.5, 'concreto', MORTERO);
  caja(28, 41.15, 0, 3.85, 1.25, 12.5, 'concreto', MORTERO);
  cuad([0.75, TERRAZA, 0.05], [28.3, TERRAZA, 0.05], [27.6, TERRAZA, 12.65], [0.05, TERRAZA, 12.65], 'liso', 0x5c6b3c);
  cuad([28.3, TERRAZA, 0.05], [42.0, TERRAZA, 1.15], [41.15, TERRAZA, 13.6], [27.6, TERRAZA, 12.65], 'liso', 0x5c6b3c);

  // ---------- stone street wall, stepped top ----------
  const zf = x => 0.05 + (x <= 28.3 ? 0 : (x - 28.3) * 1.1 / 13.8);
  const tramos = [
    [0.75, 7.8, 4.95], [7.8, 14.9, 4.75], [14.9, 21.9, 4.65],
    [21.9, 28.3, 4.35], [28.3, 35.2, 4.3], [35.2, 42.0, 4.1]
  ];
  const G = 0.38;
  tramos.forEach(([a, b, h], k) => {
    const za = zf(a), zb = zf(b);
    cuad([a, 0, za], [b, 0, zb], [b, h, zb], [a, h, za], 'concreto', MORTERO);
    cuad([a, TERRAZA, za + G], [b, TERRAZA, zb + G], [b, h, zb + G], [a, h, za + G], 'concreto', COPE);
    cuad([a, h, za], [b, h, zb], [b, h, zb + G], [a, h, za + G], 'concreto', COPE);
    cuad([a, TERRAZA, za], [a, TERRAZA, za + G], [a, h, za + G], [a, h, za], 'concreto', COPE);
    cuad([b, TERRAZA, zb], [b, TERRAZA, zb + G], [b, h, zb + G], [b, h, zb], 'concreto', COPE);
    piedra(a, za, b, zb, h, Math.round((b - a) / 0.5), 11, 0, -1, k * 13 + 3);

    // dark steel fence standing on the wall
    const n = Math.round((b - a) / 0.19), alto = 1.65;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(b - 0.06, Math.max(a + 0.06, a + (b - a) * i / n));
      const z = zf(x) + 0.2;
      const w = (i === 0 || i === n) ? 0.045 : 0.024;
      caja(x - w, x + w, h - 0.02, h + alto, z - w, z + w, 'metal', REJA);
    }
    [0.12, 1.4].forEach(y => {
      cuad([a, h + y, za + 0.2], [b, h + y, zb + 0.2], [b, h + y + 0.06, zb + 0.2], [a, h + y + 0.06, za + 0.2], 'metal', REJA);
    });
  });

  // pair of vertical joints defining the stone pilaster
  caja(27.48, 27.53, 0, 4.35, -0.005, 0.06, 'liso', 0x2b2419);
  caja(27.95, 28.0, 0, 4.35, -0.005, 0.06, 'liso', 0x2b2419);

  // ---------- side and back boundary walls ----------
  const HL = 4.95, HR = 4.1, HB = 4.6;
  cuad([0.75, 0, 0.05], [0.06, 0, 12.65], [0.06, HL, 12.65], [0.75, HL, 0.05], 'concreto', MORTERO);
  cuad([1.0, TERRAZA, 0.05], [0.31, TERRAZA, 12.65], [0.31, HL, 12.65], [1.0, HL, 0.05], 'concreto', COPE);
  cuad([0.75, HL, 0.05], [0.06, HL, 12.65], [0.31, HL, 12.65], [1.0, HL, 0.05], 'concreto', COPE);
  piedra(0.75, 0.05, 0.06, 12.65, HL, 18, 8, -1, 0, 101);

  cuad([42.0, 0, 1.15], [41.13, 0, 13.6], [41.13, HR, 13.6], [42.0, HR, 1.15], 'concreto', MORTERO);
  cuad([41.75, TERRAZA, 1.15], [40.88, TERRAZA, 13.6], [40.88, HR, 13.6], [41.75, HR, 1.15], 'concreto', COPE);
  cuad([42.0, HR, 1.15], [41.13, HR, 13.6], [40.88, HR, 13.6], [41.75, HR, 1.15], 'concreto', COPE);
  piedra(42.0, 1.15, 41.13, 13.6, HR, 18, 7, 1, 0, 131);

  [[0.06, 12.65, 27.6, 12.65], [27.6, 12.65, 41.13, 13.6]].forEach(([a, za, b, zb]) => {
    cuad([a, 0, za], [b, 0, zb], [b, HB, zb], [a, HB, za], 'concreto', 0xb5a888);
    cuad([a, TERRAZA, za - 0.2], [b, TERRAZA, zb - 0.2], [b, HB, zb - 0.2], [a, HB, za - 0.2], 'concreto', 0xb5a888);
    cuad([a, HB, za], [b, HB, zb], [b, HB, zb - 0.2], [a, HB, za - 0.2], 'concreto', COPE);
  });

  // ---------- house set back on the terrace ----------
  function volumen(x0, x1, z0, z1, y1, mat, col) {
    caja(x0, x1, 3.8, y1, z0, z1, mat, col);
    techo(x0, x1, z0, z1, y1 + 0.02, 'concreto', 0x8c8880);
    const t = 0.22, e = 0.08, ya = y1 - 0.12, yb = y1 + 0.35;
    caja(x0 - e, x1 + e, ya, yb, z0 - e, z0 + t, 'concreto', COPE);
    caja(x0 - e, x1 + e, ya, yb, z1 - t, z1 + e, 'concreto', COPE);
    caja(x0 - e, x0 + t, ya, yb, z0 + t, z1 - t, 'concreto', COPE);
    caja(x1 - t, x1 + e, ya, yb, z0 + t, z1 - t, 'concreto', COPE);
  }
  volumen(4, 17, 5.6, 11.8, 9.3, 'liso', CREMA);
  volumen(17, 25, 4.6, 11.8, 9.9, 'ladrillo', LADR);
  volumen(25, 38, 6.0, 11.8, 9.3, 'liso', CREMA);

  const op = { vidrio: VID, marco: MARCO, nx: 2 };
  const fila = (cara, a0, a1, n, p, m) => {
    rejilla(a0, a1, 4.05, 6.35, n, 1, (a, b, c, d) => ventana(cara, a, b, c, d, p, op), { margenX: m, margenY: 0.06 });
    rejilla(a0, a1, 7.15, 8.75, n, 1, (a, b, c, d) => ventana(cara, a, b, c, d, p, op), { margenX: m, margenY: 0.06 });
  };
  fila('frente', 4.4, 16.6, 4, 5.6, 0.45);
  fila('frente', 17.4, 24.6, 3, 4.6, 0.35);
  fila('frente', 25.4, 37.6, 4, 6.0, 0.45);
  fila('fondo', 4.4, 16.6, 4, 11.8, 0.7);
  fila('fondo', 17.4, 24.6, 2, 11.8, 0.9);
  fila('fondo', 25.4, 37.6, 4, 11.8, 0.7);
  fila('izq', 6.2, 11.2, 2, 4, 0.6);
  fila('der', 6.6, 11.2, 2, 38, 0.6);

  // floor bands and chimney
  caja(4, 17, 6.62, 6.84, 5.52, 5.7, 'concreto', COPE);
  caja(17, 25, 6.62, 6.84, 4.52, 4.7, 'concreto', COPE);
  caja(25, 38, 6.62, 6.84, 5.92, 6.1, 'concreto', COPE);
  caja(22.6, 23.6, 9.8, 10.7, 9.2, 10.1, 'ladrillo', LADR);
  caja(22.5, 23.7, 10.68, 10.8, 9.1, 10.2, 'concreto', COPE);
}

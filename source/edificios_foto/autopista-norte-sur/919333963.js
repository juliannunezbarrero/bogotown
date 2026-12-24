export const medidas = { ancho: 7.2, fondo: 15.9, alto: 5.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.2, D = 15.9;
  const ROJO = 0xc9303a, ROJO2 = 0xd3202a, GRIS = 0x6d6e6c, GRISOSC = 0x595b5b;
  const COL = 0xa3a6a8, CLARO = 0xb9bcbd, NEGRO = 0x202225, AMAR = 0xf2c230, BLANCO = 0xf0f0ec;
  const ySof = 4.6, yBand = 5.1, B = 0.62;

  // ---------- helpers ----------
  const disco = (cx, cy, z, r, color) => {
    const n = 16;
    const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', color);
  };
  const logo = (cx, cy, z, r, s) => {
    disco(cx, cy, z, r, ROJO2);
    disco(cx + r * 0.12, cy - r * 0.05, z + s * 0.008, r * 0.62, AMAR);
    disco(cx + r * 0.2, cy - r * 0.08, z + s * 0.016, r * 0.34, BLANCO);
  };
  const anillo = (d, r, y) => {
    const pts = [], n = 5;
    const cs = [
      [d + r, d + r, Math.PI],
      [W - d - r, d + r, 1.5 * Math.PI],
      [W - d - r, D - d - r, 0],
      [d + r, D - d - r, 0.5 * Math.PI]
    ];
    for (const [cx, cz, a] of cs)
      for (let k = 0; k <= n; k++) {
        const t = a + (k / n) * Math.PI / 2;
        pts.push([cx + r * Math.cos(t), y, cz + r * Math.sin(t)]);
      }
    return pts;
  };

  // ---------- canopy: red band ----------
  caja(B, W - B, ySof, yBand, B, D - B, 'liso', ROJO);

  // ---------- canopy: flared grey crown with rounded corners ----------
  const perfil = [
    [0.62, 0.02, 5.10, GRIS],
    [0.40, 0.18, 5.30, GRIS],
    [0.18, 0.38, 5.53, GRIS],
    [0.00, 0.55, 5.78, 0x737472],
    [0.03, 0.52, 5.87, 0x858683],
    [0.16, 0.42, 5.90, 0x7b7c7a],
    [0.90, 0.02, 5.72, 0x6a6b6a]
  ];
  for (let i = 0; i < perfil.length - 1; i++) {
    const a = anillo(perfil[i][0], perfil[i][1], perfil[i][2]);
    const b = anillo(perfil[i + 1][0], perfil[i + 1][1], perfil[i + 1][2]);
    for (let k = 0; k < a.length; k++) {
      const m = (k + 1) % a.length;
      cuad(a[k], a[m], b[m], b[k], 'liso', perfil[i + 1][3]);
    }
  }
  // roof deck with standing seams
  techo(0.9, W - 0.9, 0.9, D - 0.9, 5.72, 'metal', 0x7d7f7e);
  for (let z = 1.7; z < D - 1; z += 0.9) caja(0.9, W - 0.9, 5.70, 5.76, z, z + 0.05, 'metal', 0x6c6e6d);

  // ---------- soffit: metal planks ----------
  const nS = 48, dz = (D - 2 * B) / nS;
  for (let i = 0; i < nS; i++) {
    const z0 = B + i * dz, z1 = z0 + dz;
    cuad([B, ySof, z0], [W - B, ySof, z0], [W - B, ySof, z1], [B, ySof, z1], 'liso', i % 2 ? 0x646666 : 0x5b5d5d);
  }
  // recessed lights and hanging floodlights
  for (const z of [2.1, 6.0, 9.9, 13.8])
    for (const x of [1.7, 5.5]) {
      caja(x - 0.2, x + 0.2, ySof - 0.04, ySof + 0.02, z - 0.2, z + 0.2, 'metal', 0x8b8d8d);
      cuad([x - 0.15, ySof - 0.045, z - 0.15], [x + 0.15, ySof - 0.045, z - 0.15],
           [x + 0.15, ySof - 0.045, z + 0.15], [x - 0.15, ySof - 0.045, z + 0.15], 'liso', 0xdedfd8);
    }
  for (const z of [3.0, 8.0, 13.0]) {
    caja(3.57, 3.63, ySof - 0.15, ySof + 0.02, z - 0.03, z + 0.03, 'metal', NEGRO);
    caja(3.45, 3.75, ySof - 0.22, ySof - 0.14, z - 0.12, z + 0.12, 'metal', NEGRO);
    cuad([3.47, ySof - 0.222, z - 0.1], [3.73, ySof - 0.222, z - 0.1],
         [3.73, ySof - 0.222, z + 0.1], [3.47, ySof - 0.222, z + 0.1], 'liso', 0xe8e8e0);
  }
  // long service duct under the soffit
  caja(4.3, 4.42, ySof - 0.1, ySof + 0.02, 3.6, 12.4, 'metal', 0x3f4142);

  // ---------- TERPEL sign on the front crown ----------
  const sx = 3.6, sy = 5.46, sa = 1.5, sh = 0.3, zs = -0.05, nn = 20;
  const alt = u => sh * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.8)), 0.6);
  for (let i = 0; i < nn; i++) {
    const u0 = -1 + 2 * i / nn, u1 = -1 + 2 * (i + 1) / nn;
    const x0 = sx + sa * u0, x1 = sx + sa * u1, h0 = alt(u0), h1 = alt(u1);
    cuad([x0, sy - h0, zs], [x1, sy - h1, zs], [x1, sy + h1, zs], [x0, sy + h0, zs], 'liso', ROJO2);
    cuad([x0, sy - h0, zs], [x1, sy - h1, zs], [x1, sy - h1, 0.55], [x0, sy - h0, 0.55], 'liso', 0xa81c25);
    cuad([x0, sy + h0, zs], [x1, sy + h1, zs], [x1, sy + h1, 0.25], [x0, sy + h0, 0.25], 'liso', 0xb8232c);
  }
  logo(2.85, 5.45, zs - 0.01, 0.17, -1);
  aviso('frente', 3.1, 4.6, 5.25, 5.68, zs - 0.012, 'terpel', { fondo: ROJO2, tinta: 0xffffff });

  // ---------- pump ----------
  const surtidor = (x0, zc) => {
    const x1 = x0 + 1.1, z0 = zc - 0.32, z1 = zc + 0.32;
    caja(x0, x1, 0.14, 1.02, z0, z1, 'metal', CLARO);
    caja(x0 + 0.1, x1 - 0.1, 1.0, 2.08, z0 + 0.05, z1 - 0.05, 'liso', NEGRO);
    caja(x0, x0 + 0.12, 1.0, 2.1, z0, z1, 'metal', COL);
    caja(x1 - 0.12, x1, 1.0, 2.1, z0, z1, 'metal', COL);
    caja(x0 - 0.04, x1 + 0.04, 2.06, 2.36, z0 - 0.04, z1 + 0.04, 'metal', 0xc5c8c8);
    for (const [cara, p, s] of [['frente', z0, -1], ['fondo', z1, 1]]) {
      const q = p - s * 0.05;
      ventana(cara, x0 + 0.16, x1 - 0.16, 1.55, 2.02, q, { vidrio: 0x2c3a44, marco: 0x3a3d40, grosor: 0.04, saliente: 0.04, nx: 2 });
      // grade buttons and nozzles
      for (let k = 0; k < 3; k++) {
        const a = x0 + 0.22 + k * 0.25;
        pano(cara, a, a + 0.16, 1.36, 1.5, q + s * 0.012, 'liso', [0xd23a2e, AMAR, 0x2f62b5][k]);
        caja(a + 0.03, a + 0.12, 1.06, 1.32, Math.min(q, q + s * 0.1), Math.max(q, q + s * 0.1), 'liso', [0x9c2620, 0x33363a, 0x24478a][k]);
      }
      logo(x0 + 0.55, 0.74, p + s * 0.012, 0.18, s);
      aviso(cara, x0 + 0.25, x1 - 0.25, 0.28, 0.5, p + s * 0.012, 'terpel', { fondo: CLARO, tinta: ROJO2 });
      aviso(cara, x0 + 0.12, x1 - 0.12, 2.11, 2.31, p + s * 0.055, 'gasolina', { fondo: 0xe4e8e4, tinta: 0x3b7a48 });
      // drooping hoses
      for (const side of [0, 1]) {
        const hx = side ? x1 - 0.06 : x0 + 0.06, dir = side ? 1 : -1;
        let prev = null;
        for (let k = 0; k <= 8; k++) {
          const t = k / 8;
          const pt = [hx - dir * 0.22 * t + dir * 0.28 * Math.sin(Math.PI * t),
                      2.0 - 0.85 * t - 1.35 * Math.sin(Math.PI * t) * (0.65 + 0.35 * t),
                      p + s * (0.01 + 0.16 * Math.sin(Math.PI * t))];
          pt[1] = Math.max(0.2, pt[1]);
          if (prev) cuad([prev[0] - 0.02, prev[1], prev[2]], [prev[0] + 0.02, prev[1] + 0.01, prev[2]],
                         [pt[0] + 0.02, pt[1] + 0.01, pt[2]], [pt[0] - 0.02, pt[1], pt[2]], 'liso', 0x17181a);
          prev = pt;
        }
      }
    }
  };

  const bolardo = (x, z) => {
    caja(x - 0.08, x + 0.08, 0, 1.1, z - 0.08, z + 0.08, 'metal', 0xb5b19a);
    caja(x - 0.085, x + 0.085, 0.65, 0.8, z - 0.085, z + 0.085, 'liso', AMAR);
    caja(x - 0.085, x + 0.085, 0.92, 1.12, z - 0.085, z + 0.085, 'liso', AMAR);
  };

  // ---------- two islands, each with its column ----------
  for (const zc of [4.0, 11.9]) {
    caja(0.45, 6.75, 0, 0.15, zc - 0.65, zc + 0.65, 'concreto', 0xb4b2aa);
    pano('frente', 0.45, 6.75, 0.02, 0.13, zc - 0.655, 'liso', 0xc9c6b8);
    pano('fondo', 0.45, 6.75, 0.02, 0.13, zc + 0.655, 'liso', 0xc9c6b8);

    // column
    caja(3.0, 3.56, 0.1, ySof + 0.05, zc - 0.32, zc + 0.32, 'liso', COL);
    caja(2.96, 3.6, 0.1, 0.3, zc - 0.36, zc + 0.36, 'liso', 0x8f9294);
    for (const [cara, s] of [['frente', -1], ['fondo', 1]]) {
      const p = zc + s * 0.33;
      pano(cara, 3.12, 3.32, 1.95, 2.25, p, 'liso', BLANCO);
      pano(cara, 3.14, 3.3, 1.6, 1.8, p, 'liso', AMAR);
      pano(cara, 3.36, 3.5, 1.65, 1.95, p, 'liso', 0xe6e6e0);
    }

    // pumps
    surtidor(1.4, zc);
    surtidor(5.05, zc);

    // price / information board at the left end
    caja(0.55, 1.15, 0.12, 1.75, zc - 0.22, zc + 0.22, 'metal', 0x35393b);
    for (const [cara, s] of [['frente', -1], ['fondo', 1]]) {
      const p = zc + s * 0.23;
      aviso(cara, 0.6, 1.1, 1.48, 1.7, p, 'PRECIOS', { fondo: 0xdfe5e8, tinta: 0x24344a });
      rejilla(0.6, 1.1, 0.75, 1.42, 2, 3, (a0, a1, y0, y1) => {
        pano(cara, a0 + 0.02, a1 - 0.02, y0 + 0.03, y1 - 0.03, p, 'liso', 0x8f9a9d);
      });
      pano(cara, 0.62, 1.08, 0.25, 0.65, p, 'liso', 0x4d5356);
    }

    // litter bin and payment / service cabinet
    caja(3.68, 4.02, 0.12, 0.88, zc - 0.4, zc - 0.05, 'liso', 0x2b2d30);
    caja(3.65, 4.05, 0.86, 0.94, zc - 0.43, zc - 0.02, 'liso', 0x1d1f21);
    caja(4.12, 4.8, 0.12, 1.85, zc - 0.28, zc + 0.28, 'metal', 0xc0c3c3);
    caja(4.08, 4.84, 1.83, 1.92, zc - 0.32, zc + 0.32, 'metal', 0x85898b);
    for (const [cara, s] of [['frente', -1], ['fondo', 1]]) {
      const p = zc + s * 0.28;
      ventana(cara, 4.2, 4.72, 1.15, 1.72, p, { vidrio: 0x34444e, marco: 0x55595c, grosor: 0.04, saliente: 0.03 });
      pano(cara, 4.22, 4.7, 0.3, 1.0, p + s * 0.01, 'liso', 0xa9adae);
      pano(cara, 4.32, 4.6, 0.72, 0.9, p + s * 0.018, 'liso', 0x2f5fa0);
    }

    // end panel at the right
    caja(6.42, 6.54, 0.12, 2.15, zc - 0.32, zc + 0.32, 'metal', 0x9da1a3);
    pano('der', zc - 0.25, zc + 0.25, 1.2, 2.0, 6.55, 'liso', 0xd9dcda);
    pano('der', zc - 0.25, zc + 0.25, 1.75, 2.0, 6.56, 'liso', ROJO2);

    // protective bollards
    bolardo(0.95, zc - 0.52);
    bolardo(6.6, zc - 0.52);
    bolardo(0.95, zc + 0.52);
    bolardo(6.6, zc + 0.52);
  }
}

export const medidas = { ancho: 12.5, fondo: 11.1, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3202c, ROJO2 = 0xc92f3a, OSC = 0x3a3436, VID = 0x2b3338;
  const BLANCO = 0xdcd8d0, GRIS = 0x8f8d8a, BANDERA = 0xc9202f;
  const X0 = 0.12, X1 = 12.38, Z0 = 2.0, Z1 = 10.98;

  // ---------- Front yard slab and main single-storey volume ----------
  caja(0, 12.5, 0, 0.1, 0, 11.1, 'concreto', 0x9a958c);
  caja(X0, X1, 0, 5.2, Z0, Z1, 'liso', 0x6b2a2f);
  techo(X0, X1, Z0, Z1, 5.21, 'concreto', 0x8b8883);

  // Red fascia / parapet all around
  caja(0, 12.5, 4.1, 5.65, 1.7, 2.02, 'liso', ROJO);
  caja(0, 12.5, 4.1, 5.65, 10.85, 11.1, 'liso', ROJO);
  caja(0, 0.25, 4.1, 5.65, 2.02, 10.85, 'liso', ROJO);
  caja(12.25, 12.5, 4.1, 5.65, 2.02, 10.85, 'liso', ROJO);
  // Panel joints and capping
  for (let i = 1; i < 6; i++) {
    const x = i * 12.5 / 6;
    pano('frente', x - 0.02, x + 0.02, 4.12, 5.58, 1.69, 'liso', 0x8c1822);
  }
  caja(0, 12.5, 5.65, 5.71, 1.7, 2.02, 'metal', ROJO2);

  // Glazed front under the fascia
  pano('frente', X0, X1, 0.1, 4.1, 1.99, 'liso', OSC);
  rejilla(0.25, 12.25, 0.3, 4.05, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.98, {vidrio: VID, marco: 0x2a2829, nx: 2, ny: i === 3 ? 1 : 2});
  }, {margenX: 0.06, margenY: 0});

  // Side facades
  for (let i = 0; i < 4; i++) {
    const a = 2.5 + i * 2.1;
    ventana('der', a, a + 1.7, 1.1, 3.8, X1, {vidrio: VID, marco: 0x2a2829, nx: 2});
    ventana('izq', a, a + 1.7, 2.2, 3.8, X0, {vidrio: VID, marco: 0x2a2829, nx: 2});
  }
  // Back facade
  for (let i = 0; i < 4; i++) {
    const a = 0.9 + i * 2.9;
    if (i === 2) {
      pano('fondo', a, a + 1.2, 0.1, 2.4, Z1 + 0.02, 'metal', 0x55565a);
    } else {
      ventana('fondo', a, a + 1.9, 2.2, 3.7, Z1, {vidrio: VID, marco: 0x2a2829, nx: 2});
    }
  }

  // ---------- Perimeter wall with the painted skyline mural ----------
  const H = 2.6;
  caja(0, 12.5, 0, H, 0, 0.18, 'concreto', BLANCO);
  caja(0, 0.12, 0, H, 0.18, 2.0, 'concreto', BLANCO);
  caja(12.38, 12.5, 0, H, 0.18, 2.0, 'concreto', BLANCO);
  caja(0, 12.5, H, H + 0.06, 0, 0.2, 'concreto', 0xb9b3aa);
  const mural = [[0.1, 2.9, 0xc8503f], [3.0, 6.1, 0xd9674c], [8.0, 12.4, 0xc9523f]];
  const alturas = [0.55, 0.9, 0.7, 1.15, 0.8, 1.3, 0.6, 1.0, 0.75, 1.2, 0.5, 0.95];
  mural.forEach((m, k) => {
    pano('frente', m[0], m[1], 0.7, 2.55, -0.012, 'liso', m[2]);
    pano('frente', m[0], m[1], 0.35, 0.7, -0.012, 'liso', 0xe0a088);
    const n = Math.floor((m[1] - m[0]) / 0.34);
    const w = (m[1] - m[0]) / n;
    for (let i = 0; i < n; i++) {
      const h = alturas[(i * 5 + k * 3) % alturas.length];
      pano('frente', m[0] + i * w, m[0] + (i + 0.88) * w, 0.7, 0.7 + h, -0.022, 'liso', i % 2 ? 0xe9b69c : 0xe3a184);
    }
  });
  // White painted trees
  const arbol = (x, col) => {
    const z = -0.034;
    pano('frente', x - 0.05, x + 0.05, 0.3, 1.5, z, 'liso', col);
    for (let i = 0; i < 5; i++) {
      const s = (i - 2) * 0.27, t = 1.95 - Math.abs(i - 2) * 0.17;
      cuad([x - 0.03, 1.0, z], [x + 0.03, 1.0, z], [x + s + 0.03, t, z], [x + s - 0.03, t, z], 'liso', col);
      cuad([x + s - 0.15, t, z], [x + s, t - 0.13, z], [x + s + 0.15, t, z], [x + s, t + 0.13, z], 'liso', col);
    }
  };
  arbol(1.5, 0xf1ece4);
  arbol(4.6, 0xf1ece4);
  arbol(7.05, 0xc9b9ac);
  arbol(10.3, 0xf1ece4);

  // ---------- Red COLPATRIA sphere on the roof ----------
  const cx = 5.0, cy = 6.95, cz = 5.0, R = 1.75;
  caja(cx - 0.8, cx + 0.8, 5.2, 5.6, cz - 0.8, cz + 0.8, 'liso', 0x8c1822);
  const NU = 24, NV = 14;
  const pt = (i, j) => {
    const u = i / NU * Math.PI * 2, v = -Math.PI / 2 + j / NV * Math.PI;
    return [cx + R * Math.cos(v) * Math.cos(u), cy + R * Math.sin(v), cz + R * Math.cos(v) * Math.sin(u)];
  };
  for (let j = 0; j < NV; j++) {
    for (let i = 0; i < NU; i++) {
      cuad(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), 'liso', 0xd03a42);
    }
  }
  // Logo: oval swirl following the sphere, with the name below
  const sup = (dx, dy) => [cx + dx, cy + dy, cz - Math.sqrt((R + 0.035) * (R + 0.035) - dx * dx - dy * dy)];
  const anillo = (ox, oy, a, b, g, desde, hasta, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = desde + (hasta - desde) * i / n, t1 = desde + (hasta - desde) * (i + 1) / n;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      cuad(sup(ox + a * c0, oy + b * s0), sup(ox + a * c1, oy + b * s1),
        sup(ox + (a - g) * c1, oy + (b - g * 0.7) * s1), sup(ox + (a - g) * c0, oy + (b - g * 0.7) * s0), 'liso', 0xf4eeee);
    }
  };
  anillo(0, 0.55, 0.62, 0.34, 0.15, 0.35, 5.9, 18);
  anillo(0.05, 0.55, 0.3, 0.17, 0.13, 0, Math.PI * 2, 12);
  aviso('frente', cx - 0.95, cx + 0.95, cy - 0.32, cy + 0.12, cz - R - 0.03, 'COLPATRIA', {fondo: 0xd03a42, tinta: 0xffffff});

  // ---------- Rooftop equipment ----------
  caja(8.0, 9.0, 5.2, 6.1, 6.2, 7.1, 'metal', 0xa7a8a6);
  caja(9.5, 10.4, 5.2, 6.0, 6.2, 7.1, 'metal', 0x94969a);
  caja(10.9, 11.7, 5.2, 6.15, 6.0, 7.0, 'metal', 0xb0aea8);
  caja(1.2, 2.1, 5.2, 5.95, 7.5, 8.4, 'metal', 0x9c9d9c);
  techo(8.1, 8.9, 6.3, 7.0, 6.11, 'metal', 0x4c4e50);
  techo(9.6, 10.3, 6.3, 7.0, 6.01, 'metal', 0x4c4e50);

  // ---------- Flags ----------
  const bandera = (x, z, base, top, alto, ancho, r) => {
    caja(x - r, x + r, base, top, z - r, z + r, 'metal', 0x3d3d40);
    const y = top - 0.08, w = ancho, h = alto;
    const A = [x, y, z], B = [x, y - h * 0.5, z], C = [x, y - h, z];
    const m1 = [x - w * 0.32, y - h * 0.34, z - w * 0.13];
    const m2 = [x - w * 0.5, y - h * 0.72, z + w * 0.12];
    const m3 = [x - w * 0.45, y - h * 1.03, z - w * 0.1];
    const e1 = [x - w * 0.68, y - h * 0.5, z + w * 0.06];
    const e2 = [x - w, y - h * 0.98, z - w * 0.06];
    cuad(A, m1, m2, B, 'liso', BANDERA);
    cuad(B, m2, m3, C, 'liso', 0xb91b2a);
    cuad(m1, e1, e2, m2, 'liso', 0xd42a38);
    cuad(m2, e2, e2, m3, 'liso', 0xc4222f);
  };
  // Tall one in front of the facade
  bandera(11.6, 1.0, 0.1, 14.5, 4.3, 2.0, 0.06);
  // Row of four behind the sphere
  bandera(7.1, 9.6, 5.2, 9.9, 2.4, 1.15, 0.035);
  bandera(8.4, 9.3, 5.2, 10.1, 2.5, 1.2, 0.035);
  bandera(9.8, 9.0, 5.2, 10.4, 2.6, 1.25, 0.035);
  bandera(11.2, 8.7, 5.2, 10.7, 2.7, 1.3, 0.035);
}

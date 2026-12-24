export const medidas = { ancho: 5.5, fondo: 10.3, alto: 3.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLOQUE = 0xa39a87, BLANCO = 0xe4e2da, MADERA = 0x5a4230, NEGRO = 0x24262a;
  const LADR = 0xa8623f, AZUL = 0x3f62a8, CLARO = 0xd3dbe4;
  const rnd = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
  const zr = 4.0, yr = 3.2;
  const yFront = (z) => 2.35 + (z + 0.35) * (yr - 2.35) / (zr + 0.35);
  const yBack = (z) => yr - (z - zr) * (yr - 2.65) / 2.72;

  // ---------- Main volumes ----------
  caja(0.08, 3.6, 0, 2.45, 0.5, 3.6, 'concreto', BLOQUE);
  caja(0.08, 5.42, 0, 2.6, 3.6, 6.6, 'concreto', BLOQUE);
  caja(0.08, 0.26, 0, 2.38, 0.06, 0.5, 'concreto', BLOQUE);
  caja(0.08, 1.78, 0, 2.2, 6.6, 10.15, 'concreto', 0x958c7c);

  // gables, up to the roof
  cuad([0.08, 2.38, 0.06], [0.08, yFront(0.06), 0.06], [0.08, yr - 0.01, zr], [0.08, 2.38, zr], 'concreto', BLOQUE);
  cuad([0.08, 2.38, zr], [0.08, yr - 0.01, zr], [0.08, yBack(6.6), 6.6], [0.08, 2.38, 6.6], 'concreto', BLOQUE);
  cuad([3.6, 2.4, 0.5], [3.6, yFront(0.5), 0.5], [3.6, yFront(3.6), 3.6], [3.6, 2.4, 3.6], 'liso', BLANCO);
  cuad([5.42, 2.58, 3.6], [5.42, yFront(3.6), 3.6], [5.42, yr - 0.01, zr], [5.42, 2.58, zr], 'liso', BLANCO);
  cuad([5.42, 2.58, zr], [5.42, yr - 0.01, zr], [5.42, yBack(6.6), 6.6], [5.42, 2.58, 6.6], 'liso', BLANCO);
  pano('frente', 0.26, 3.6, 2.44, yFront(0.5), 0.5, 'liso', 0x4a4036);
  pano('fondo', 0.08, 5.42, 2.58, yBack(6.6), 6.6, 'concreto', BLOQUE);

  // whitewashed walls facing the yard and the right side
  pano('der', 0.5, 3.6, 0, 2.45, 3.61, 'liso', BLANCO);
  pano('frente', 3.6, 5.42, 0, yFront(3.59), 3.59, 'liso', BLANCO);
  pano('der', 3.6, 6.6, 0, 2.6, 5.43, 'liso', BLANCO);
  pano('der', 3.6, 6.6, 0, 0.35, 5.436, 'liso', 0xa9a598);
  ventana('frente', 4.15, 5.05, 1.05, 2.0, 3.58, {vidrio: 0x4d5a60, marco: 0x6b4a35, nx: 2, ny: 2});
  ventana('der', 1.6, 2.5, 1.05, 1.95, 3.615, {vidrio: 0x4d5a60, marco: 0x6b4a35, nx: 2, ny: 2});

  // ---------- Rubble stone wall along the street ----------
  caja(0.26, 3.45, 0, 1.3, 0.22, 0.5, 'concreto', 0x5e574a);
  const piedras = [0x7a705f, 0x686052, 0x8a7f6c, 0x5d5748, 0x746c57];
  for (let j = 0; j < 7; j++) {
    let x = 0.1, k = 0;
    while (x < 3.4) {
      const w = 0.24 + rnd(j * 31 + k) * 0.24;
      const x1 = Math.min(3.42, x + w);
      const z0 = 0.05 + 0.03 * x + rnd(j * 17 + k * 5) * 0.08;
      const y0 = j * 0.185;
      if (x1 - x > 0.05) {
        caja(x, x1 - 0.015, y0, y0 + 0.17 + rnd(j + k * 9) * 0.015, z0, 0.3,
          'concreto', piedras[Math.floor(rnd(j * 7 + k * 3) * 5)]);
      }
      x = x1; k++;
    }
  }
  // dry grass and creepers hanging over the wall
  const hierba = [0x5d5a30, 0x6f6838, 0x4b5229, 0x7b7044];
  caja(0.26, 3.42, 1.27, 1.38, 0.1, 0.5, 'liso', 0x5a5630);
  for (let i = 0; i < 64; i++) {
    const x = 0.12 + i * 0.05;
    const largo = 0.25 + rnd(i * 3) * 0.6;
    const alto = 1.38 + rnd(i * 5) * 0.2;
    const w = 0.06 + rnd(i) * 0.05;
    const c = hierba[i % 4];
    cuad([x, 1.32, 0.14], [x + w, 1.32, 0.14], [x + w * 0.6, alto, 0.06], [x + w * 0.4, alto, 0.06], 'liso', c);
    cuad([x, 1.36, 0.12], [x + w, 1.36, 0.12], [x + w * 0.7, 1.36 - largo, 0.01], [x + w * 0.3, 1.36 - largo, 0.01], 'liso', c);
  }
  // grass at the foot of the wall
  for (let i = 0; i < 32; i++) {
    const x = 0.1 + i * 0.1;
    cuad([x, 0, 0.0], [x + 0.12, 0, 0.0], [x + 0.08, 0.14 + rnd(i * 11) * 0.2, 0.08], [x + 0.03, 0.14 + rnd(i * 11) * 0.2, 0.08], 'liso', 0x667a35);
  }
  // reddish pallet leaning on the wall at the left
  for (let i = 0; i < 8; i++) {
    const x = 0.14 + i * 0.13;
    caja(x, x + 0.09, 0.45, 1.25 + rnd(i) * 0.1, -0.03, 0.02, 'liso', i % 2 ? 0x7b4b38 : 0x6b4132);
  }
  caja(0.12, 1.16, 0.6, 0.68, 0.0, 0.15, 'liso', 0x5e3a2c);
  caja(0.12, 1.16, 1.05, 1.13, 0.0, 0.15, 'liso', 0x5e3a2c);

  // ---------- Open upper strip: posts, boards and dark glass ----------
  caja(0.02, 3.9, 2.28, 2.4, 0.1, 0.22, 'liso', MADERA);
  const postes = [0.28, 0.9, 1.52, 2.14, 2.76, 3.3];
  for (const x of postes) caja(x, x + 0.09, 1.25, 2.3, 0.11, 0.21, 'liso', MADERA);
  const relleno = [0xb9b3a6, 0, 0x8a4a34, 0, 0x6d5745];
  for (let i = 0; i < 5; i++) {
    const a = postes[i] + 0.09, b = postes[i + 1];
    if (relleno[i] === 0) {
      ventana('frente', a, b, 1.38, 2.26, 0.5, {vidrio: 0x2e3638, marco: 0x4f3a2b, nx: 2, ny: 1});
    } else {
      caja(a, b, 1.35, 2.2, 0.38, 0.5, 'liso', relleno[i]);
      for (let k = 1; k < 4; k++) {
        const x = a + (b - a) * k / 4;
        pano('frente', x - 0.01, x + 0.01, 1.35, 2.2, 0.375, 'liso', 0x3d3027);
      }
    }
  }
  // stored timber and boxes above the wall
  caja(0.42, 0.84, 1.36, 1.72, 0.22, 0.4, 'liso', 0xd6d3c8);
  caja(1.65, 2.05, 1.36, 1.6, 0.22, 0.4, 'liso', 0x9b6a45);
  caja(2.9, 3.2, 1.36, 1.9, 0.24, 0.4, 'liso', 0x7a4a36);

  // ---------- Flaking white pillar ----------
  caja(3.42, 3.86, 0, 2.4, 0.13, 0.6, 'concreto', 0xd2cfc5);
  const manchas = [[3.46, 3.6, 0.1, 0.5], [3.66, 3.83, 0.35, 0.62], [3.5, 3.68, 1.15, 1.4], [3.7, 3.84, 1.65, 2.0], [3.44, 3.56, 1.9, 2.25]];
  for (const m of manchas) pano('frente', m[0], m[1], m[2], m[3], 0.124, 'concreto', 0x8f897c);
  pano('der', 0.16, 0.4, 0.2, 0.7, 3.866, 'concreto', 0x918b7f);
  pano('frente', 3.6, 3.63, 0.75, 1.05, 0.122, 'liso', NEGRO);
  pano('frente', 3.6, 3.74, 0.9, 0.93, 0.122, 'liso', NEGRO);

  // ---------- Barred gate ----------
  caja(3.8, 5.42, 0, 0.04, 0.3, 3.6, 'concreto', 0x8b877e);
  for (const x of [3.86, 4.48, 4.53, 5.12]) caja(x, x + 0.045, 0, 2.36, 0.27, 0.32, 'metal', NEGRO);
  const hojas = [[3.905, 4.48], [4.575, 5.12]];
  for (const h of hojas) {
    caja(h[0], h[1], 0.06, 0.8, 0.285, 0.31, 'metal', 0x1f2124);
    for (const y of [0.8, 1.55, 2.26]) caja(h[0], h[1], y, y + 0.04, 0.28, 0.315, 'metal', NEGRO);
    for (let i = 1; i < 7; i++) {
      const x = h[0] + (h[1] - h[0]) * i / 7;
      caja(x - 0.01, x + 0.01, 0.8, 2.36, 0.288, 0.308, 'metal', NEGRO);
    }
  }
  caja(4.45, 4.58, 1.0, 1.1, 0.25, 0.3, 'metal', 0x55585a);
  // white tag on the lower sheet of the gate
  const trazo = (pts, col, g, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g, ny = dx / l * g;
      cuad([a[0] - nx, a[1] - ny, z], [b[0] - nx, b[1] - ny, z], [b[0] + nx, b[1] + ny, z], [a[0] + nx, a[1] + ny, z], 'liso', col);
    }
  };
  trazo([[3.96, 0.68], [4.12, 0.72], [4.05, 0.45], [4.0, 0.2]], 0xe6e6e2, 0.014, 0.279);
  trazo([[4.15, 0.6], [4.3, 0.72], [4.38, 0.58], [4.2, 0.45], [4.38, 0.36], [4.3, 0.16], [4.14, 0.26]], 0xe6e6e2, 0.016, 0.279);
  trazo([[4.02, 0.4], [4.2, 0.45], [4.42, 0.5]], 0xe6e6e2, 0.012, 0.279);
  // address sign
  caja(4.36, 5.06, 1.2, 1.84, 0.255, 0.29, 'liso', 0xe9e8e2);
  aviso('frente', 4.38, 5.04, 1.52, 1.82, 0.25, 'AK 7', {fondo: 0xe9e8e2, tinta: 0x33363a});
  aviso('frente', 4.38, 5.04, 1.22, 1.51, 0.25, 'Nº 180-92', {fondo: 0xe9e8e2, tinta: 0x33363a});

  // ---------- Brick pier and yard wall ----------
  caja(5.165, 5.5, 0, 2.05, 0.31, 0.6, 'ladrillo', LADR);
  caja(5.165, 5.24, 0, 2.15, 0.305, 0.6, 'concreto', 0x938c80);
  caja(5.38, 5.5, 0, 1.95, 0.6, 3.6, 'ladrillo', LADR);
  caja(5.27, 5.43, 0.95, 1.25, 0.24, 0.32, 'metal', 0x8b8e8c);
  pano('frente', 5.3, 5.4, 1.08, 1.2, 0.235, 'vidrio', 0x39444a);
  for (const x of [5.2, 5.33, 5.45]) caja(x, x + 0.018, 2.0, 2.4, 0.42, 0.438, 'metal', 0x5b4a40);

  // ---------- Left wall: block joints, vents, graffiti ----------
  for (let j = 1; j < 11; j++) pano('izq', 0.08, 6.58, j * 0.22, j * 0.22 + 0.012, 0.075, 'liso', 0x847c6c);
  for (let j = 0; j < 10; j++) {
    for (let i = 0; i < 15; i++) {
      const z = 0.3 + i * 0.42 + (j % 2) * 0.21;
      if (z < 6.5) pano('izq', z, z + 0.012, j * 0.22, j * 0.22 + 0.22, 0.075, 'liso', 0x847c6c);
    }
  }
  for (const z of [1.1, 2.9, 4.7]) {
    pano('izq', z - 0.04, z + 0.26, 1.96, 2.24, 0.07, 'liso', 0x7d7566);
    pano('izq', z, z + 0.22, 2.0, 2.2, 0.065, 'liso', 0x1d1b19);
  }
  const oct = (zc, yc, rz, ry, x, col) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI / 8 + i * Math.PI / 4;
      p.push([x, yc + Math.sin(t) * ry, zc + Math.cos(t) * rz]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', col);
    cuad(p[0], p[3], p[4], p[7], 'liso', col);
    cuad(p[4], p[5], p[6], p[7], 'liso', col);
  };
  for (let i = 0; i < 8; i++) {
    const z = 0.85 + i * 0.6, y = 1.2 + (i % 2 ? 0.08 : -0.05), ry = 0.5 + rnd(i * 4) * 0.1;
    oct(z, y, 0.38, ry, 0.06, AZUL);
    oct(z, y, 0.31, ry - 0.07, 0.05, CLARO);
    if (i % 3 === 0) {
      oct(z, y, 0.13, 0.22, 0.04, AZUL);
      oct(z, y, 0.07, 0.14, 0.03, BLOQUE);
    } else if (i % 3 === 1) {
      pano('izq', z - 0.03, z + 0.03, y - 0.35, y + 0.15, 0.04, 'liso', AZUL);
      pano('izq', z - 0.2, z + 0.12, y + 0.12, y + 0.18, 0.04, 'liso', AZUL);
    } else {
      pano('izq', z - 0.25, z + 0.08, y + 0.1, y + 0.16, 0.04, 'liso', AZUL);
      pano('izq', z - 0.08, z + 0.25, y - 0.16, y - 0.1, 0.04, 'liso', AZUL);
    }
  }

  // ---------- Corrugated roof ----------
  const tonos = [0x8c857a, 0x776f65, 0x9a948a, 0x6b645b, 0x857b6d];
  const lamina = (x0, x1, z0, y0, z1, y1, fila, claros) => {
    const n = Math.round((x1 - x0) / 0.11), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w;
      const ha = i % 2 ? 0.045 : 0, hb = i % 2 ? 0 : 0.045;
      const hoja = Math.floor(i / 7);
      const col = claros ? (hoja % 2 ? 0xb9bab6 : 0xa3a5a2) : tonos[(hoja * 2 + fila) % 5];
      cuad([a, y0 + ha, z0], [b, y0 + hb, z0], [b, y1 + hb, z1], [a, y1 + ha, z1], 'metal', col);
    }
  };
  lamina(0, 3.9, -0.35, yFront(-0.35) + 0.02, 1.2, yFront(1.2), 0, false);
  lamina(0, 3.9, 1.05, yFront(1.05) + 0.02, 2.7, yFront(2.7), 1, false);
  lamina(0, 3.9, 2.55, yFront(2.55) + 0.02, zr, yr, 3, false);
  lamina(3.9, 5.5, 3.3, yFront(3.3), zr, yr, 2, true);
  lamina(0, 3.3, zr, yr, 6.72, yBack(6.72), 4, false);
  lamina(3.3, 5.5, zr, yr, 6.72, yBack(6.72), 0, true);
  // ridge cap
  cuad([0, yr + 0.03, zr - 0.18], [5.5, yr + 0.03, zr - 0.18], [5.5, yr + 0.08, zr], [0, yr + 0.08, zr], 'metal', 0x7d6a5b);
  cuad([0, yr + 0.08, zr], [5.5, yr + 0.08, zr], [5.5, yr + 0.02, zr + 0.18], [0, yr + 0.02, zr + 0.18], 'metal', 0x7d6a5b);
  // weights holding the sheets down
  for (const q of [[0.7, 0.4], [1.9, 1.5], [2.9, 0.7], [1.2, 2.8], [3.2, 2.4]]) {
    const y = yFront(q[1]);
    caja(q[0], q[0] + 0.24, y - 0.02, y + 0.12, q[1], q[1] + 0.12, 'ladrillo', 0x94593f);
  }
  caja(0.5, 2.3, yFront(2.1) - 0.02, yFront(2.1) + 0.09, 2.05, 2.15, 'liso', 0x6a5441);

  // ---------- Rear wing ----------
  cuad([0.08, 2.18, 6.6], [0.08, 2.5, 6.6], [0.08, 2.24, 10.15], [0.08, 2.18, 10.15], 'concreto', 0x958c7c);
  cuad([1.78, 2.18, 6.6], [1.78, 2.5, 6.6], [1.78, 2.24, 10.15], [1.78, 2.18, 10.15], 'concreto', 0x958c7c);
  pano('fondo', 0.08, 1.78, 2.18, 2.24, 10.15, 'concreto', 0x958c7c);
  lamina(0, 1.8, 6.6, 2.5, 10.2, 2.23, 1, false);
  ventana('fondo', 0.5, 1.3, 1.0, 1.8, 10.15, {vidrio: 0x46545a, marco: 0x5f4633, nx: 2});

  // ---------- Rear of the main volume ----------
  ventana('fondo', 3.9, 4.8, 1.0, 1.9, 6.6, {vidrio: 0x46545a, marco: 0x5f4633, nx: 2});
  caja(2.3, 3.15, 0, 2.05, 6.55, 6.64, 'liso', 0x5f4633);
  pano('fondo', 2.38, 3.07, 0.05, 1.97, 6.645, 'liso', 0x76573f);
}

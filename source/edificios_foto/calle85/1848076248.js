export const medidas = { ancho: 10, fondo: 32, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa7a39a, CON2 = 0x8b8881, CON3 = 0x706e6a, NEGRO = 0x24262a;
  const BLANCO = 0xdcdddd, NARANJA = 0xb9703f, OXIDO = 0x7a4a35;

  // Solid box including its underside (seen from the street)
  const bloque = (x0, x1, y0, y1, z0, z1, m, c, cb) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, cb === undefined ? c : cb);
  };

  // ---------- Ground ----------
  caja(0, 10, 0, 0.06, 0, 32, 'concreto', 0x77746e);

  // ---------- Concrete frame: three ribbed slabs ----------
  const X0 = 0.1, X1 = 9.95, Z0 = 0.8, Z1 = 31.8;
  const tops = [6.9, 10.1, 13.3];
  const colZ = [4, 11, 18, 25, 30];
  const colX = [[2.7, 4.1], [8.3, 9.4]];

  for (let s = 0; s < 3; s++) {
    const t = tops[s], b = t - 0.62;
    bloque(X0, X1, t - 0.16, t, Z0, Z1, 'concreto', CON, CON3);
    // perimeter beams
    bloque(X0, X1, b, t - 0.01, Z0 - 0.02, Z0 + 0.25, 'concreto', CON);
    bloque(X0, X1, b, t - 0.01, Z1 - 0.25, Z1 + 0.02, 'concreto', CON);
    bloque(X0 - 0.02, X0 + 0.25, b, t - 0.01, Z0, Z1, 'concreto', CON);
    bloque(X1 - 0.25, X1 + 0.02, b, t - 0.01, Z0, Z1, 'concreto', CON);
    // ribs perpendicular to the street
    for (let i = 1; i < 8; i++) {
      const x = X0 + i * (X1 - X0) / 8;
      bloque(x - 0.07, x + 0.07, b + 0.08, t - 0.14, Z0 + 0.2, Z1 - 0.2, 'concreto', CON2);
    }
    // main cross beams over the columns, with one intermediate beam
    for (const z of colZ) {
      bloque(X0 + 0.2, X1 - 0.2, b, t - 0.14, z + 0.2, z + 0.6, 'concreto', CON2);
    }
    for (const z of [7.8, 14.8, 21.8]) {
      bloque(X0 + 0.2, X1 - 0.2, b + 0.05, t - 0.14, z, z + 0.18, 'concreto', CON2);
    }
  }

  // ---------- Columns ----------
  for (const z of colZ) {
    for (const c of colX) {
      caja(c[0], c[1], 0, 6.75, z, z + 0.8, 'concreto', CON2);
      caja(c[0] + 0.2, c[1] - 0.2, 6.8, 9.95, z, z + 0.8, 'concreto', CON2);
      caja(c[0] + 0.2, c[1] - 0.2, 10, 13.15, z, z + 0.8, 'concreto', CON2);
    }
  }

  // ---------- Stair and lift core, deep inside ----------
  caja(4.4, 8.1, 0, 13.25, 12.5, 17.5, 'concreto', CON3);
  ventana('frente', 5.0, 7.5, 7.0, 9.2, 12.5, {vidrio: 0x23272b, marco: 0x55534f, nx: 2, ny: 1});
  ventana('frente', 5.0, 7.5, 10.2, 12.4, 12.5, {vidrio: 0x23272b, marco: 0x55534f, nx: 2, ny: 1});

  // ---------- Orange safety mesh and steel props on open floors ----------
  for (let s = 0; s < 2; s++) {
    const y = tops[s], yb = tops[s + 1] - 0.6;
    baranda('frente', X0 + 0.1, X1 - 0.1, y, Z0 + 0.15, {alto: 1.0, color: NARANJA, cada: 0.16});
    baranda('izq', Z0 + 0.15, Z1 - 0.15, y, X0 + 0.15, {alto: 1.0, color: NARANJA, cada: 0.4});
    baranda('der', Z0 + 0.15, Z1 - 0.15, y, X1 - 0.15, {alto: 1.0, color: NARANJA, cada: 0.6});
    baranda('fondo', X0 + 0.1, X1 - 0.1, y, Z1 - 0.15, {alto: 1.0, color: NARANJA, cada: 0.4});
    for (const h of [0.25, 0.5, 0.75]) {
      caja(X0 + 0.1, X1 - 0.1, y + h, y + h + 0.025, Z0 + 0.13, Z0 + 0.16, 'liso', NARANJA);
      caja(X0 + 0.13, X0 + 0.16, y + h, y + h + 0.025, Z0 + 0.13, Z1 - 0.15, 'liso', NARANJA);
    }
    for (let i = 0; i < 5; i++) {
      const x = 0.4 + i * 2.25;
      caja(x, x + 0.07, y - 0.02, yb + 0.03, Z0 + 0.08, Z0 + 0.15, 'metal', 0xb9b2a4);
    }
    for (let i = 1; i < 11; i++) {
      const z = Z0 + i * 2.8;
      caja(X0 + 0.08, X0 + 0.15, y - 0.02, yb + 0.03, z, z + 0.07, 'metal', 0xb9b2a4);
      caja(X1 - 0.15, X1 - 0.08, y - 0.02, yb + 0.03, z, z + 0.07, 'metal', 0xb9b2a4);
    }
  }

  // ---------- Unfinished roof: column starters with exposed rebar ----------
  for (const z of colZ) {
    for (const c of colX) {
      caja(c[0] + 0.2, c[1] - 0.2, 13.25, 13.5, z, z + 0.8, 'concreto', CON2);
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 2; j++) {
          const x = c[0] + 0.26 + i * (c[1] - c[0] - 0.56) / 3;
          const h = 14.9 - ((i * 2 + j) % 3) * 0.18;
          caja(x, x + 0.035, 13.45, h, z + 0.1 + j * 0.55, z + 0.135 + j * 0.55, 'metal', OXIDO);
        }
      }
    }
  }
  caja(4.4, 8.1, 13.25, 13.75, 12.5, 17.5, 'concreto', CON2);

  // ---------- White enclosure wall ----------
  const H = 2.75;
  caja(0, 10, 0, H, 0, 0.2, 'liso', BLANCO);
  caja(0, 0.18, 0, H, 0.2, 31.85, 'liso', 0xcfcfcb);
  caja(9.82, 10, 0, H, 0.2, 31.85, 'ladrillo', 0x9a6850);
  caja(0, 10, 0, H, 31.8, 32, 'ladrillo', 0x9a6850);
  pano('frente', 0, 10, 0, 0.14, -0.012, 'liso', 0xa4a29d);
  // block joints
  for (const y of [0.95, 1.85]) pano('frente', 0, 10, y, y + 0.018, -0.008, 'liso', 0xb9bbbc);
  for (const x of [0.45, 3.65, 7.45]) pano('frente', x, x + 0.02, 0.14, H, -0.009, 'liso', 0xb4b6b8);
  // corrugated dark coping
  for (let i = 0; i < 40; i++) {
    caja(i * 0.25, i * 0.25 + 0.25, H - 0.02, H + (i % 2 ? 0.08 : 0.045), 0, 0.26, 'metal', i % 2 ? 0x55504c : 0x3d3a38);
  }

  // ---------- Framed landscape murals ----------
  const mural = (a0, a1, cielo) => {
    ventana('frente', a0, a1, 0.5, 2.4, 0, {vidrio: cielo, marco: 0xf0f0ee, grosor: 0.1, saliente: 0.06});
    pano('frente', a0 + 0.16, a0 + 0.95, 2.13, 2.25, -0.045, 'liso', 0xd6b43c);
  };
  // the bottom band of a mural: [y0, y1, colour]
  const franja = (a0, a1, y0, y1, c) => pano('frente', a0 + 0.1, a1 - 0.1, y0, y1, -0.035, 'liso', c);
  const cerro = (xa, xm, xb, y0, y1, c) =>
    cuad([xa, y0, -0.038], [xm - 0.15, y1, -0.038], [xm + 0.2, y1 - 0.04, -0.038], [xb, y0, -0.038], 'liso', c);

  // beach
  mural(0.95, 3.05, 0x3f8fd0);
  franja(0.95, 3.05, 0.6, 0.88, 0xd9cfa6);
  franja(0.95, 3.05, 0.88, 1.25, 0x49b7b4);
  cuad([1.7, 1.55, -0.04], [2.5, 1.62, -0.04], [2.75, 1.78, -0.04], [1.9, 1.74, -0.04], 'liso', 0xe6eef2);

  // moorland lake with frailejon
  mural(4.1, 6.95, 0xaebccb);
  franja(4.1, 6.95, 0.6, 0.95, 0x75583a);
  franja(4.1, 6.95, 0.95, 1.3, 0x7c8b91);
  cerro(4.2, 4.95, 6.0, 1.3, 1.78, 0x74482f);
  cerro(5.3, 6.2, 6.85, 1.3, 1.62, 0x5f4a35);
  for (let i = 0; i < 11; i++) {
    const a = Math.PI * (0.06 + 0.88 * i / 10), L = 0.62;
    const cx = 6.15, cy = 0.78, dx = Math.cos(a), dy = Math.sin(a);
    cuad([cx - dy * 0.045, cy + dx * 0.045, -0.044], [cx + dy * 0.045, cy - dx * 0.045, -0.044],
         [cx + dx * L + dy * 0.012, cy + dy * L, -0.044], [cx + dx * L - dy * 0.012, cy + dy * L + 0.01, -0.044],
         'liso', i % 2 ? 0xb9a758 : 0x92883f);
  }

  // blue lagoon with a boat
  mural(8.15, 9.8, 0x4d83bd);
  franja(8.15, 9.8, 0.6, 1.25, 0x233f70);
  cerro(8.25, 8.8, 9.7, 1.25, 1.68, 0x8a6a35);
  cuad([8.6, 0.86, -0.04], [9.15, 0.86, -0.04], [9.3, 0.98, -0.04], [8.5, 0.98, -0.04], 'liso', 0xc79a3a);

  // blue graffiti between the murals
  const g = [[7.1,1.5],[7.2,1.85],[7.28,1.55],[7.37,1.85],[7.43,1.5],[7.53,1.8],[7.6,1.5],[7.68,1.82],[7.78,1.6],[7.86,1.9],[7.92,1.5],[8.02,1.78]];
  for (let i = 0; i < g.length - 1; i++) {
    const a = g[i], b = g[i + 1];
    cuad([a[0], a[1], -0.015], [a[0] + 0.03, a[1], -0.015], [b[0] + 0.03, b[1], -0.015], [b[0], b[1], -0.015], 'liso', 0x3f78ae);
  }
  pano('frente', 7.12, 8.0, 1.42, 1.445, -0.015, 'liso', 0x3f78ae);

  // ---------- Corrugated metal canopy above the wall ----------
  const CZ0 = 0.02, CZ1 = 4.0, CY0 = 4.65, CY1 = 3.75;
  const cy = z => CY0 + (CY1 - CY0) * (z - CZ0) / (CZ1 - CZ0);
  const N = 80, paso = 10 / N;
  for (let i = 0; i < N; i++) {
    const xa = i * paso, xb = (i + 1) * paso;
    const ha = i % 2 ? 0.06 : 0, hb = i % 2 ? 0 : 0.06;
    cuad([xa, CY0 + ha, CZ0], [xb, CY0 + hb, CZ0], [xb, CY1 + hb, CZ1], [xa, CY1 + ha, CZ1],
         'metal', i % 2 ? 0xa3a8ab : 0x858b8f);
  }
  // black purlins
  for (const z of [0.04, 1.35, 2.65, 3.86]) {
    const y = cy(z);
    bloque(0, 10, y - 0.15, y + 0.01, z, z + 0.1, 'metal', NEGRO);
  }
  // sloping rafters, posts and diagonal braces
  for (const x of [0.2, 3.35, 6.55, 9.7]) {
    for (const d of [0, 0.09]) {
      cuad([x + d, CY0 - 0.2, CZ0 + 0.02], [x + d, CY0, CZ0 + 0.02], [x + d, CY1, CZ1 - 0.02], [x + d, CY1 - 0.2, CZ1 - 0.02], 'metal', NEGRO);
    }
    cuad([x, CY0 - 0.2, CZ0 + 0.02], [x + 0.09, CY0 - 0.2, CZ0 + 0.02], [x + 0.09, CY1 - 0.2, CZ1 - 0.02], [x, CY1 - 0.2, CZ1 - 0.02], 'metal', NEGRO);
    caja(x, x + 0.1, 0, cy(2.7) - 0.02, 2.65, 2.75, 'metal', NEGRO);
    caja(x, x + 0.1, 0, cy(0.3) - 0.02, 0.24, 0.34, 'metal', NEGRO);
    cuad([x + 0.05, 2.75, 2.68], [x + 0.05, 2.9, 2.68], [x + 0.05, cy(1.4) - 0.08, 1.4], [x + 0.05, cy(1.4) - 0.2, 1.4], 'metal', NEGRO);
    if (x < 9) {
      cuad([x + 0.1, 2.8, 2.7], [x + 0.1, 2.92, 2.7], [x + 0.95, cy(2.7) - 0.05, 2.7], [x + 0.85, cy(2.7) - 0.05, 2.7], 'metal', NEGRO);
    }
  }

  // ---------- Weathered maroon sheeting behind the wall ----------
  caja(4.1, 9.85, 0, 3.7, 4.3, 4.4, 'metal', 0x6b2f2d);
  for (let i = 0; i < 14; i++) {
    const x = 4.25 + i * 0.4;
    pano('frente', x, x + 0.05, 0, 3.7, 4.285, 'metal', 0x552423);
  }
  for (let i = 0; i < 9; i++) {
    const x = 5.0 + (i % 3) * 0.24, y = 2.75 + Math.floor(i / 3) * 0.27;
    pano('frente', x, x + 0.15, y, y + 0.17, 4.275, 'liso', 0xc9c2b8);
  }
}

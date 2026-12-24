export const medidas = { ancho: 32.2, fondo: 25.8, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcd8, MURO = 0xcfcfcb, REM = 0x3f4743, MARCO = 0x4b3d36;
  const VID = 0x39454c, TECHO = 0x8b8c88, NEGRO = 0x2b2a2a, ZOC = 0x96938b;

  // parapet band with dark coping
  const banda = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'concreto', BL);
    caja(x0 - 0.04, x1 + 0.04, y1, y1 + 0.09, z0 - 0.04, z1 + 0.04, 'liso', REM);
  };
  // vertical prism (approximate cylinder)
  const tubo = (cx, cz, r, y0, y1, color) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'metal', color);
      cuad([cx, y1, cz], [xa, y1, za], [xb, y1, zb], [cx, y1, cz], 'metal', color);
    }
  };

  // ---------- ground floor volumes ----------
  caja(0.3, 25.6, 0, 4.1, 0.35, 7.6, 'concreto', MURO);
  caja(0.3, 17.8, 0, 4.1, 7.6, 24.1, 'concreto', MURO);
  techo(0.3, 25.6, 0.35, 7.6, 4.12, 'concreto', TECHO);
  techo(0.3, 4.6, 7.6, 24.1, 4.12, 'concreto', TECHO);
  // low white band
  banda(0.05, 25.85, 0.05, 0.35, 3.3, 4.5);
  banda(0.05, 0.3, 0.35, 24.1, 3.3, 4.5);
  banda(25.6, 25.85, 0.35, 7.6, 3.3, 4.5);
  banda(17.8, 25.85, 7.6, 7.85, 3.3, 4.5);
  banda(0.05, 4.6, 24.1, 24.35, 3.3, 4.5);
  // plinths
  caja(0.25, 25.65, 0, 0.35, 0.28, 0.4, 'concreto', ZOC);
  caja(0.22, 0.32, 0, 0.35, 0.35, 24.1, 'concreto', ZOC);
  caja(25.55, 25.68, 0, 0.35, 0.35, 7.6, 'concreto', ZOC);

  // ---------- upper main block ----------
  caja(4.6, 17.8, 4.0, 7.6, 8.3, 24.1, 'concreto', MURO);
  caja(3.8, 4.7, 6.8, 7.6, 8.3, 24.1, 'concreto', BL);
  techo(3.95, 17.8, 8.3, 24.1, 7.63, 'concreto', TECHO);
  caja(3.7, 18.05, 6.8, 8.0, 8.05, 8.35, 'concreto', BL);
  banda(3.7, 3.95, 8.35, 24.1, 6.8, 8.0);
  banda(17.8, 18.05, 8.35, 18.5, 6.8, 8.0);
  banda(3.7, 17.8, 24.1, 24.35, 6.8, 8.0);

  // stepped sloping gable of the front
  const g = [[3.7, 8.0], [6.1, 8.0], [7.3, 8.75], [8.6, 9.3], [12.8, 9.3], [14.2, 8.65], [15.4, 8.05], [18.05, 8.0]];
  for (let i = 0; i < g.length - 1; i++) {
    const [a, ya] = g[i], [b, yb] = g[i + 1];
    cuad([a, 7.98, 8.05], [b, 7.98, 8.05], [b, yb, 8.05], [a, ya, 8.05], 'concreto', BL);
    cuad([a, 7.98, 8.35], [b, 7.98, 8.35], [b, yb, 8.35], [a, ya, 8.35], 'concreto', BL);
    cuad([a, ya, 8.02], [b, yb, 8.02], [b, yb + 0.1, 8.02], [a, ya + 0.1, 8.02], 'liso', REM);
    cuad([a, ya, 8.38], [b, yb, 8.38], [b, yb + 0.1, 8.38], [a, ya + 0.1, 8.38], 'liso', REM);
    cuad([a, ya + 0.1, 8.02], [b, yb + 0.1, 8.02], [b, yb + 0.1, 8.38], [a, ya + 0.1, 8.38], 'liso', REM);
  }

  // ---------- rear wing to the right ----------
  caja(17.7, 26.1, 0, 7.6, 18.75, 25.5, 'concreto', MURO);
  caja(11.3, 17.8, 0, 4.1, 24.0, 25.5, 'concreto', MURO);
  techo(11.3, 17.7, 24.35, 25.5, 4.13, 'concreto', TECHO);
  techo(17.8, 26.1, 18.75, 25.5, 7.64, 'concreto', TECHO);
  banda(17.8, 26.4, 18.5, 18.75, 6.8, 8.0);
  banda(17.8, 26.4, 25.5, 25.74, 6.8, 8.0);
  banda(17.7, 17.95, 24.35, 25.5, 6.8, 8.0);
  caja(26.1, 26.4, 6.8, 8.0, 18.75, 25.5, 'concreto', BL);
  // curved gable at the right end
  const c = [[18.5, 8.0], [19.4, 8.05], [19.8, 8.4], [20.5, 8.7], [21.4, 8.85], [22.8, 8.85], [23.7, 8.7], [24.4, 8.4], [24.8, 8.05], [25.74, 8.0]];
  for (let i = 0; i < c.length - 1; i++) {
    const [a, ya] = c[i], [b, yb] = c[i + 1];
    for (const x of [26.1, 26.4]) {
      const xo = x > 26.2 ? x + 0.03 : x - 0.03;
      cuad([x, 7.98, a], [x, 7.98, b], [x, yb, b], [x, ya, a], 'concreto', BL);
      cuad([xo, ya, a], [xo, yb, b], [xo, yb + 0.1, b], [xo, ya + 0.1, a], 'liso', REM);
    }
    cuad([26.07, ya + 0.1, a], [26.07, yb + 0.1, b], [26.43, yb + 0.1, b], [26.43, ya + 0.1, a], 'liso', REM);
  }

  // low extension at the far right
  caja(26.0, 31.85, 0, 4.0, 18.9, 25.5, 'concreto', MURO);
  techo(26.1, 31.85, 18.9, 25.5, 4.03, 'concreto', TECHO);
  banda(26.1, 32.1, 18.6, 18.9, 3.3, 4.4);
  banda(31.85, 32.1, 18.9, 25.5, 3.3, 4.4);
  banda(26.1, 32.1, 25.5, 25.74, 3.3, 4.4);

  // ---------- upper windows visible from the street ----------
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, nx: nx, ny: ny || 1 });
  ventana('der', 8.9, 11.2, 5.5, 6.65, 17.8, op(3, 1));
  ventana('der', 13.9, 16.7, 5.5, 6.65, 17.8, op(3, 1));
  ventana('frente', 18.35, 20.0, 5.2, 6.65, 18.75, op(2));
  ventana('frente', 21.7, 22.75, 5.2, 6.65, 18.75, op(1, 2));
  ventana('frente', 23.6, 25.6, 5.2, 6.65, 18.75, op(3));
  for (const [a, b] of [[18.25, 20.1], [21.6, 22.85], [23.5, 25.7]])
    caja(a, b, 5.05, 5.14, 18.64, 18.8, 'concreto', ZOC);

  // ---------- ground floor openings ----------
  const vanos = [[1.2, 3.8], [4.9, 7.5], [8.6, 11.2], [12.3, 14.9], [18.4, 21.0], [22.1, 24.7]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 1.0, 2.9, 0.35, op(4));
    caja(a - 0.1, b + 0.1, 0.86, 0.95, 0.24, 0.4, 'concreto', ZOC);
  }
  // entrance
  ventana('frente', 15.8, 17.5, 0.36, 2.9, 0.35, { vidrio: VID, marco: NEGRO, nx: 2 });
  caja(15.6, 17.7, 0, 0.18, 0.02, 0.36, 'concreto', ZOC);

  ventana('der', 1.2, 3.4, 1.0, 2.9, 25.6, op(3));
  ventana('der', 4.4, 6.8, 1.0, 2.9, 25.6, op(3));
  ventana('der', 9.0, 11.6, 1.0, 2.9, 17.8, op(3));
  ventana('der', 13.6, 16.6, 1.0, 2.9, 17.8, op(3));
  ventana('frente', 18.6, 20.6, 0.9, 2.9, 18.75, op(2));
  ventana('frente', 21.7, 22.8, 0.05, 2.7, 18.75, { vidrio: VID, marco: NEGRO });
  ventana('frente', 23.6, 25.6, 0.9, 2.9, 18.75, op(3));
  ventana('frente', 27.2, 28.9, 0.9, 2.8, 18.9, op(2));
  ventana('frente', 29.8, 31.3, 0.9, 2.8, 18.9, op(2));

  // left side
  for (let i = 0; i < 5; i++) {
    const z = 2.0 + i * 4.5;
    ventana('izq', z, z + 2.0, 1.2, 2.8, 0.3, op(2));
  }
  for (let i = 0; i < 3; i++) {
    const z = 10 + i * 4.8;
    ventana('izq', z, z + 2.2, 5.4, 6.6, 4.6, op(3));
  }
  // back
  ventana('fondo', 2, 4.2, 1.2, 2.8, 24.1, op(2));
  ventana('fondo', 7, 9.2, 1.2, 2.8, 24.1, op(2));
  ventana('fondo', 13, 15.5, 1.2, 2.8, 25.5, op(2));
  for (let i = 0; i < 3; i++) {
    const x = 5.8 + i * 4;
    ventana('fondo', x, x + 2.2, 5.4, 6.6, 24.1, op(3));
  }
  for (let i = 0; i < 2; i++) {
    const x = 19 + i * 3.8;
    ventana('fondo', x, x + 2.2, 5.4, 6.6, 25.5, op(3));
    ventana('fondo', x, x + 2.2, 1.2, 2.8, 25.5, op(3));
  }
  ventana('fondo', 28, 30.2, 1.2, 2.8, 25.5, op(2));

  // ---------- small floodlights and vents on the bands ----------
  for (const x of [20.4, 22.6, 24.9])
    caja(x - 0.11, x + 0.11, 6.95, 7.15, 18.43, 18.52, 'metal', NEGRO);
  for (const z of [11.2, 16.0])
    caja(18.03, 18.14, 6.95, 7.15, z - 0.11, z + 0.11, 'metal', NEGRO);
  for (const x of [3.6, 7.7]) {
    caja(x - 0.13, x + 0.13, 3.68, 3.94, -0.25, 0.08, 'metal', NEGRO);
    pano('frente', x - 0.08, x + 0.08, 3.73, 3.89, -0.26, 'liso', 0x111111);
  }
  caja(24.6, 24.95, 4.55, 4.78, 0.08, 0.3, 'metal', NEGRO);

  // rain staining under the copings
  for (let i = 0; i < 12; i++) {
    const x = 0.8 + i * 2.05;
    pano('frente', x, x + 0.18 + (i % 3) * 0.12, 4.12 - (i % 4) * 0.12, 4.49, 0.04, 'concreto', 0xc3c3be);
  }
  for (let i = 0; i < 6; i++) {
    const x = 4.4 + i * 2.2;
    pano('frente', x, x + 0.25, 7.3 - (i % 3) * 0.12, 7.98, 8.04, 'concreto', 0xc6c6c1);
  }

  // ---------- tall black chimney ----------
  const cx = 6.4, cz = 7.2;
  tubo(cx, cz, 0.19, 4.1, 16.95, NEGRO);
  for (const y of [6.4, 8.7, 11.0, 13.2]) tubo(cx, cz, 0.24, y, y + 0.1, NEGRO);
  tubo(cx, cz, 0.36, 16.92, 17.12, NEGRO);
  caja(cx - 0.35, cx + 0.35, 4.1, 4.35, cz - 0.35, cz + 0.35, 'metal', NEGRO);
  // inclined duct at the base
  for (const dz of [-0.14, 0.14])
    cuad([cx + 0.1, 5.0, cz + dz], [cx + 0.1, 5.4, cz + dz], [cx + 1.0, 4.5, cz + dz], [cx + 1.0, 4.1, cz + dz], 'metal', NEGRO);
  cuad([cx + 0.1, 5.4, cz - 0.14], [cx + 0.1, 5.4, cz + 0.14], [cx + 1.0, 4.5, cz + 0.14], [cx + 1.0, 4.5, cz - 0.14], 'metal', NEGRO);
  // guy ring brackets
  caja(cx - 0.6, cx + 0.6, 14.9, 14.96, cz - 0.03, cz + 0.03, 'metal', NEGRO);
  for (const s of [-1, 1])
    cuad([cx + s * 0.15, 14.35, cz], [cx + s * 0.15, 14.45, cz], [cx + s * 0.6, 14.96, cz], [cx + s * 0.6, 14.88, cz], 'metal', NEGRO);
  // guy wires
  cuad([cx + 0.58, 14.9, cz], [cx + 0.58, 14.94, cz], [17.6, 8.08, 8.2], [17.6, 8.04, 8.2], 'metal', 0x55585a);
  cuad([cx - 0.58, 14.9, cz], [cx - 0.58, 14.94, cz], [0.2, 4.59, 1.5], [0.2, 4.55, 1.5], 'metal', 0x55585a);

  // ---------- rooftop lamp and antennas ----------
  caja(17.55, 17.62, 7.9, 9.5, 8.16, 8.23, 'metal', 0x8a7f70);
  caja(16.95, 17.62, 9.44, 9.51, 8.16, 8.23, 'metal', 0x8a7f70);
  caja(16.75, 17.1, 9.36, 9.48, 8.1, 8.29, 'metal', 0xb0aca2);
  caja(12.5, 12.54, 9.2, 10.2, 8.18, 8.22, 'metal', 0x6a6c6c);
  caja(25.6, 25.65, 7.9, 10.3, 18.6, 18.65, 'metal', 0x55585a);
}

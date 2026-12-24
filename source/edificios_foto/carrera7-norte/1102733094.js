export const medidas = { ancho: 18.4, fondo: 23.5, alto: 23.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18.4;
  const BR = 0xa9643f, BR2 = 0x8a4d31, BRD = 0x5e3524, CAP = 0x7d4630;
  const BEI = 0xb08e5e, CRE = 0xd9d3c2, FR = 0x1f2022, GL = 0x3d4a54, GL2 = 0x6f838c, MET = 0x3a3d40;
  const H = 2.7, Y0 = 4.0, ROOF = 20.2, PAR = 21.0;
  const Y = f => Y0 + H * f;
  const vop = (nx, ny) => ({ vidrio: GL, marco: FR, nx: nx, ny: ny });

  // Mirrored helpers: s = 0 left half, s = 1 right half
  const mx = (s, x) => s ? W - x : x;
  const box = (s, x0, x1, y0, y1, z0, z1, m, c) =>
    s ? caja(W - x1, W - x0, y0, y1, z0, z1, m, c) : caja(x0, x1, y0, y1, z0, z1, m, c);
  const side = s => s ? 'der' : 'izq';
  const vfront = (s, x0, x1, y0, y1, z, o) =>
    s ? ventana('frente', W - x1, W - x0, y0, y1, z, o) : ventana('frente', x0, x1, y0, y1, z, o);
  const under = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- GROUND FLOOR (set back 1 m, raised entrance) ----------
  caja(0.7, 6.9, 0, Y0, 1.0, 5, 'ladrillo', BR);
  caja(11.5, 17.7, 0, Y0, 1.0, 5, 'ladrillo', BR);
  caja(6.9, 11.5, 0, Y0, 2.8, 5, 'ladrillo', BR2);
  caja(6.9, 11.5, 0, 1.28, 1.0, 2.8, 'concreto', 0x8f7a6a);
  caja(0.6, 17.8, 0, Y0, 5, 23.4, 'ladrillo', BR);
  for (const x of [7.55, 10.45]) caja(x, x + 0.4, 1.28, Y0, 1.0, 1.45, 'ladrillo', BR);

  // Doors and entrance glazing
  ventana('frente', 8.4, 10.0, 1.28, 3.7, 2.8, { vidrio: 0x20262a, marco: FR, nx: 2, ny: 1 });
  ventana('frente', 7.05, 8.1, 1.9, 3.6, 2.8, vop(1, 1));
  ventana('frente', 10.3, 11.35, 1.9, 3.6, 2.8, vop(1, 1));
  caja(6.15, 6.75, 2.1, 2.8, 0.95, 1.0, 'liso', 0xc9b48e);

  // Entrance stair with brick side walls
  for (let i = 0; i < 8; i++)
    caja(7.7, 10.7, 0, 0.16 * (i + 1), -1.5 + i * 0.31, 1.0, 'ladrillo', i % 2 ? 0x95593d : 0xa06445);
  for (const x of [7.4, 10.7]) {
    const a = x, b = x + 0.3, h0 = 0.65, h1 = 2.05;
    cuad([a, 0, -1.5], [a, 0, 1], [a, h1, 1], [a, h0, -1.5], 'ladrillo', BR);
    cuad([b, 0, -1.5], [b, 0, 1], [b, h1, 1], [b, h0, -1.5], 'ladrillo', BR);
    cuad([a, 0, -1.5], [b, 0, -1.5], [b, h0, -1.5], [a, h0, -1.5], 'ladrillo', BR);
    inclinado(a, b, h0, -1.5, h1, 1, 'ladrillo', 0xb87352);
    cuad([a, 0, 1], [b, 0, 1], [b, h1, 1], [a, h1, 1], 'ladrillo', BR);
  }

  // Ground windows, flower boxes, semi-basement openings, wall lamps
  for (let s = 0; s < 2; s++) {
    for (const g of [[1.4, 2.6], [3.4, 4.5], [5.1, 5.95]]) {
      vfront(s, g[0], g[1], 1.65, 3.5, 1.0, vop(1, 2));
      box(s, g[0] - 0.05, g[1] + 0.05, 1.38, 1.65, 0.72, 1.0, 'liso', 0x3f5a2c);
      for (let k = 0; k < 4; k++) {
        const fx = g[0] + 0.08 + k * (g[1] - g[0] - 0.25) / 3;
        box(s, fx, fx + 0.14, 1.6, 1.75, 0.68, 0.85, 'liso', k % 2 ? 0xb5304a : 0x54733a);
      }
    }
    box(s, 0.95, 1.12, 3.2, 3.4, 0.85, 1.0, 'metal', 0x222222);
  }
  for (const g of [[0.95, 2.8], [5.0, 6.4]])
    ventana('frente', g[0], g[1], 0.3, 1.05, 1.0, { vidrio: 0x1b1d1f, marco: FR, nx: 8, ny: 1 });

  // ---------- UPPER VOLUMES ----------
  caja(3.2, 15.2, Y0, ROOF, 0, 4.2, 'ladrillo', BR);
  caja(0.6, 17.8, Y0, ROOF, 4.2, 13.5, 'ladrillo', BR);
  caja(0.15, 18.25, 0, ROOF, 13.5, 19, 'ladrillo', BR);
  caja(0.6, 17.8, Y0, ROOF, 19, 23.4, 'ladrillo', BR);
  // Pale slab edge and soffit above the recessed ground floor
  caja(3.2, 15.2, 3.86, 4.04, -0.05, 1.0, 'liso', CRE);
  under(3.2, 15.2, -0.05, 2.8, 3.86, CRE);
  // Low brick volume on the left flank
  caja(0.15, 0.6, 0, 6.85, 7.6, 12.9, 'ladrillo', BR);
  caja(0.12, 0.6, 6.85, 6.95, 7.55, 12.95, 'ladrillo', CAP);

  // ---------- FRONT WINDOWS ----------
  for (let f = 0; f < 6; f++) {
    const y = Y(f);
    ventana('frente', 4.95, 7.0, y + 0.7, y + 2.35, 0, vop(3, 1));
    ventana('frente', 11.4, 13.45, y + 0.7, y + 2.35, 0, vop(3, 1));
    ventana('frente', 7.75, 10.65, y + 1.0, y + 2.25, 0, vop(5, 1));
    caja(7.7, 10.7, y + 0.92, y + 1.0, -0.07, 0, 'ladrillo', CAP);
    caja(8.3, 8.55, y + 0.35, y + 0.55, -0.03, 0, 'metal', 0x8d7a6c);
  }
  // Dark vertical grooves with toothed brickwork
  for (const x of [7.22, 10.98]) {
    pano('frente', x, x + 0.2, Y0 + 0.05, PAR, -0.012, 'ladrillo', BRD);
    for (let y = Y0 + 0.2; y < PAR - 0.2; y += 0.4)
      caja(x - 0.1, x + 0.1, y, y + 0.2, -0.08, 0, 'ladrillo', BR2);
  }

  // ---------- CORNERS: balconies, top overhang, chimneys ----------
  for (let s = 0; s < 2; s++) {
    const A = [mx(s, 3.2), 0.1], B = [mx(s, 0.6), 0.1], C = [mx(s, 1.3), 4.2], D = [mx(s, 3.2), 4.2];
    const at = (p, y) => [p[0], y, p[1]];
    const wall = (p, q, y0, y1, m, c) => cuad(at(p, y0), at(q, y0), at(q, y1), at(p, y1), m, c);
    const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const glazed = s ? [1, 0, 0, 0, 0] : [0, 1, 0, 1, 1];
    for (let f = 0; f < 5; f++) {
      const y = Y(f), b = y - 0.15, t = y + 0.98, n = y + H - 0.15;
      wall(A, B, b, t, 'liso', BEI);
      wall(B, C, b, t, 'liso', BEI);
      cuad(at(A, b), at(B, b), at(C, b), at(D, b), 'liso', CRE);
      cuad(at(A, y + 0.02), at(B, y + 0.02), at(C, y + 0.02), at(D, y + 0.02), 'concreto', 0x8c8378);
      // brick coping
      const Ai = [A[0], 0.28], Bi = [mx(s, 0.82), 0.28], Ci = [mx(s, 1.5), 4.2];
      cuad(at(A, t), at(B, t), at(Bi, t), at(Ai, t), 'ladrillo', BR2);
      cuad(at(B, t), at(C, t), at(Ci, t), at(Bi, t), 'ladrillo', BR2);
      wall(Ai, Bi, y, t, 'liso', BEI);
      wall(Bi, Ci, y, t, 'liso', BEI);
      // openings in the recess behind
      vfront(s, 1.65, 3.0, y + 0.1, y + 2.3, 4.2, vop(2, 1));
      vfront(s, 0.7, 1.25, y + 0.95, y + 2.3, 4.2, vop(1, 1));
      ventana(side(s), 1.0, 3.6, y + 0.1, y + 2.3, mx(s, 3.2), vop(3, 1));
      if (glazed[f]) {
        wall(A, B, t, n, 'vidrio', GL2);
        wall(B, C, t, n, 'vidrio', GL2);
        const bar = (p) => caja(p[0] - 0.035, p[0] + 0.035, t, n, p[1] - 0.035, p[1] + 0.035, 'metal', FR);
        bar(mix(A, B, 0.02)); bar(mix(A, B, 0.5)); bar(B); bar(mix(B, C, 0.5)); bar(mix(B, C, 0.98));
        const Ao = [A[0], 0.07], Bo = [mx(s, 0.57), 0.07], Co = [mx(s, 1.27), 4.2];
        for (const yy of [t, t + 0.22, n - 0.08]) {
          wall(Ao, Bo, yy, yy + 0.06, 'metal', FR);
          wall(Bo, Co, yy, yy + 0.06, 'metal', FR);
        }
      } else {
        const r = t + 0.18;
        wall(A, B, r, r + 0.05, 'metal', FR);
        wall(B, C, r, r + 0.05, 'metal', FR);
        for (const p of [mix(A, B, 0.05), mix(A, B, 0.5), B, mix(B, C, 0.5), mix(B, C, 0.95)])
          caja(p[0] - 0.02, p[0] + 0.02, t - 0.03, r + 0.05, p[1] - 0.02, p[1] + 0.02, 'metal', FR);
      }
    }
    // Seventh storey: brick box hanging over the balcony corner
    const yt = Y(5) - 0.15;
    box(s, 0.1, 3.2, yt, ROOF, 0, 4.9, 'ladrillo', BR);
    under(s ? W - 3.2 : 0.1, s ? W - 0.1 : 3.2, 0, 4.2, yt - 0.01, CRE);
    under(s ? W - 0.6 : 0.1, s ? W - 0.1 : 0.6, 4.2, 4.9, yt - 0.01, CRE);
    ventana(side(s), 1.2, 4.1, Y(5) + 0.75, Y(5) + 2.35, mx(s, 0.1), vop(3, 1));

    // Chimney pier: corbelled outwards as it rises
    box(s, 3.2, 4.8, Y0, 10.0, -0.1, 0, 'ladrillo', BR);
    for (let k = 0; k < 3; k++) {
      const p = -0.1 - 0.06 * (k + 1), q = -0.28 - 0.05 * (k + 1);
      box(s, 3.2, 4.8, 10.0 + k * 0.15, 10.15 + k * 0.15, p, 0, 'ladrillo', BR2);
      box(s, 3.2, 4.8, 15.4 + k * 0.15, 15.55 + k * 0.15, q, 0, 'ladrillo', BR2);
    }
    under(s ? W - 4.8 : 3.2, s ? W - 3.2 : 4.8, -0.28, 0, 10.0, BRD);
    box(s, 3.2, 4.8, 10.45, 15.4, -0.28, 0, 'ladrillo', BR);
    box(s, 3.2, 4.8, 15.85, ROOF, -0.43, 0, 'ladrillo', BR);
    box(s, 3.2, 4.8, ROOF, 22.75, -0.43, 1.7, 'ladrillo', BR);
    box(s, 3.1, 4.9, 22.75, 23.0, -0.53, 1.8, 'ladrillo', CAP);
    // chimney vent slots
    for (let k = 0; k < 7; k++) {
      const a = 3.4 + k * 0.18;
      pano('frente', mx(s, s ? a + 0.08 : a), mx(s, s ? a : a + 0.08), 22.0, 22.6, -0.445, 'liso', 0x2c1a14);
      const z = -0.15 + k * 0.24;
      pano(side(s), z, z + 0.1, 22.0, 22.6, mx(s, 3.185), 'liso', 0x2c1a14);
    }

    // ---------- SIDE FACADES ----------
    for (let f = 0; f < 6; f++) {
      const y = Y(f);
      if (!s) {
        ventana('izq', 6.1, 6.7, y + 1.2, y + 1.85, 0.6, vop(1, 1));
        const p = f === 0 ? 0.15 : 0.6;
        ventana('izq', 8.6, 10.0, y + 0.75, y + 2.3, p, vop(2, 1));
        ventana('izq', 10.7, 12.1, y + 0.75, y + 2.3, p, vop(2, 1));
        ventana('izq', 15.4, 17.1, y + 0.8, y + 2.25, 0.15, vop(2, 1));
      } else {
        ventana('der', 8.2, 11.6, y + 1.0, y + 2.25, 17.8, vop(4, 1));
        ventana('der', 14.1, 15.8, y + 0.8, y + 2.25, 18.25, vop(2, 1));
        ventana('der', 16.6, 18.3, y + 0.8, y + 2.25, 18.25, vop(2, 1));
      }
      ventana(side(s), 20.1, 22.4, y + 0.4, y + 2.3, mx(s, 0.6), vop(3, 1));
      if (f < 5) {
        box(s, 0.08, 0.6, y - 0.12, y + 0.95, 19.6, 22.9, 'liso', BEI);
        under(s ? W - 0.6 : 0.08, s ? W - 0.08 : 0.6, 19.6, 22.9, y - 0.12, CRE);
      }
    }
    for (const z of [6.5, 10.5, 15.8])
      ventana(side(s), z, z + 1.4, 1.7, 3.0,
        z > 13 ? mx(s, 0.15) : (!s && z > 7.6 ? 0.15 : mx(s, 0.6)), vop(2, 1));
    // toothed brick edges on the flank
    for (let y = Y0 + 0.2; y < ROOF; y += 0.4) {
      box(s, 0.09, 0.15, y, y + 0.2, 13.5, 13.75, 'ladrillo', BR2);
      if (y < 17.0) box(s, 0.54, 0.6, y, y + 0.2, 7.1, 7.3, 'ladrillo', BR2);
    }

    // ---------- PARAPETS (sides) ----------
    const par = (x0, x1, z0, z1) => {
      box(s, x0, x1, ROOF, PAR, z0, z1, 'ladrillo', BR);
      box(s, x0 - 0.03, x1 + 0.03, PAR, PAR + 0.08, z0, z1, 'ladrillo', CAP);
    };
    par(0.1, 3.2, 0, 0.22);
    par(0.1, 0.32, 0.22, 4.9);
    par(0.32, 0.82, 4.68, 4.9);
    par(0.6, 0.82, 4.9, 13.5);
    par(0.15, 0.82, 13.5, 13.72);
    par(0.15, 0.37, 13.72, 19);
    par(0.37, 0.82, 18.78, 19);
    par(0.6, 0.82, 19, 23.4);
  }

  // Front and back parapets
  caja(4.8, 13.6, ROOF, PAR, 0, 0.22, 'ladrillo', BR);
  caja(4.8, 13.6, PAR, PAR + 0.08, -0.04, 0.26, 'ladrillo', CAP);
  caja(0.82, 17.58, ROOF, PAR, 23.18, 23.4, 'ladrillo', BR);
  caja(0.6, 17.8, PAR, PAR + 0.08, 23.15, 23.43, 'ladrillo', CAP);

  // ---------- REAR FACADE ----------
  for (let f = 0; f < 6; f++) {
    const y = Y(f);
    for (const g of [[1.6, 3.8, 3], [4.9, 6.9, 2], [11.5, 13.5, 2], [14.6, 16.8, 3]])
      ventana('fondo', g[0], g[1], y + 0.75, y + 2.3, 23.4, vop(g[2], 1));
    ventana('fondo', 8.2, 10.2, y + 1.1, y + 2.2, 23.4, vop(3, 1));
  }
  for (const x of [2, 5.2, 11.8, 15])
    ventana('fondo', x, x + 1.4, 1.5, 3.0, 23.4, vop(2, 1));
  ventana('fondo', 8.5, 9.9, 0, 2.4, 23.4, { vidrio: 0x23282b, marco: FR, nx: 2, ny: 1 });

  // ---------- ROOF ----------
  techo(3.2, 15.2, 0.22, 4.2, ROOF + 0.02, 'concreto', 0x8f8a82);
  techo(0.82, 17.58, 4.9, 23.18, ROOF + 0.02, 'concreto', 0x8f8a82);
  // Sloping steel pergola between the chimneys
  for (let i = 0; i <= 8; i++) {
    const x = 4.85 + i * 1.08;
    inclinado(x, x + 0.08, 21.08, 0.1, 22.15, 2.8, 'metal', MET);
    cuad([x, 20.98, 0.1], [x, 22.05, 2.8], [x, 22.15, 2.8], [x, 21.08, 0.1], 'metal', MET);
    caja(x, x + 0.08, ROOF, 22.15, 2.76, 2.84, 'metal', MET);
  }
  for (let k = 0; k < 4; k++) {
    const z = 0.12 + k * 0.88, y = 21.08 + (z - 0.1) * 1.07 / 2.7;
    caja(4.8, 13.6, y - 0.06, y + 0.04, z, z + 0.08, 'metal', MET);
  }
  inclinado(4.85, 9.2, 21.1, 0.15, 22.13, 2.75, 'vidrio', 0x8fa3ab);

  // Stair and lift core
  caja(7.0, 11.4, ROOF, 22.5, 9, 13.5, 'ladrillo', BR);
  caja(6.9, 11.5, 22.5, 22.65, 8.9, 13.6, 'concreto', 0x9a9185);
  ventana('frente', 7.5, 8.4, ROOF + 0.05, 22.2, 9, vop(1, 1));
  ventana('frente', 9.2, 10.9, 21.1, 22.1, 9, vop(2, 1));
  caja(13.5, 14.5, ROOF, 21.3, 15, 16, 'metal', 0x9a9c9c);
  caja(4.0, 5.0, ROOF, 21.3, 16, 17, 'metal', 0x9a9c9c);
}

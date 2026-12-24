export const medidas = { ancho: 9.5, fondo: 15.6, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6449, CLARO = 0xba866b, OSC = 0x87523c, ROJO = 0x84323a;
  const TEJA = 0xa0604a, TEJA2 = 0x834a39, MARCO = 0x4b4238, VID = 0x5a6670, CORT = 0xaeb4b4;
  const NEGRO = 0x25262a, CX = 4.25, RY = 10.6, K = 0.45;
  const h = x => RY - K * Math.abs(x - CX);

  // ---------- main volumes ----------
  caja(0, 8.5, 0, h(8.5), 0, 9, 'ladrillo', BR);
  caja(8.5, 9.25, 0, h(9.25), 6, 8.2, 'ladrillo', BR);
  caja(0, 5.6, 0, h(0), 9, 12, 'ladrillo', BR);
  caja(0, 5.5, 0, h(0), 12, 15.6, 'ladrillo', BR);
  // chimney pier and stack
  caja(8.4, 9.5, 0, 10.2, 8.2, 9, 'ladrillo', BR);
  caja(7.7, 9.5, 8.2, 10.8, 8.0, 9, 'ladrillo', BR);
  caja(7.7, 8.5, 10.8, 11.1, 8.0, 9, 'ladrillo', OSC);
  // stair tower
  caja(5.6, 8.0, 0, 10.4, 9, 12, 'ladrillo', BR);
  caja(5.55, 8.06, 10.4, 10.5, 9, 12.05, 'ladrillo', OSC);
  // balcony box beside the tower
  caja(8.0, 8.5, 0, 4.25, 9.4, 12, 'ladrillo', OSC);
  caja(7.98, 8.5, 4.25, 4.33, 9.4, 12, 'ladrillo', BR);

  // ---------- pale front gable ----------
  pano('frente', 0, 8.5, 0, h(0), -0.02, 'ladrillo', CLARO);
  cuad([0, h(0), -0.02], [8.5, h(8.5), -0.02], [CX, RY, -0.02], [CX / 2, h(CX / 2), -0.02], 'ladrillo', CLARO);
  // rear gable, cut at x = 5.5
  cuad([0, h(0), 15.6], [5.5, h(0), 15.6], [5.5, h(5.5), 15.6], [CX, RY, 15.6], 'ladrillo', BR);
  // wall above the eave line, on the rear wing
  pano('der', 12, 15.6, h(0), h(5.5), 5.5, 'ladrillo', BR);
  // closing wedges of the projecting bay
  for (const z of [5.99, 8.19]) {
    cuad([8.5, h(9.25), z], [9.25, h(9.25), z], [8.9, h(8.9), z], [8.5, h(8.5), z], 'ladrillo', BR);
  }

  // ---------- tiled roof ----------
  function falda(xa, xb, z0, z1) {
    const e = 0.05;
    cuad([xa, h(xa) + e, z0], [xb, h(xb) + e, z0], [xb, h(xb) + e, z1], [xa, h(xa) + e, z1], 'liso', TEJA);
    const n = Math.floor((z1 - z0) / 0.36), d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + (i + 0.08) * d, b = a + d * 0.42;
      cuad([xa, h(xa) + 0.1, a], [xb, h(xb) + 0.1, a], [xb, h(xb) + 0.1, b], [xa, h(xa) + 0.1, b], 'liso', TEJA2);
    }
  }
  falda(CX, 0, -0.08, 15.6);
  falda(CX, 8.6, -0.08, 6);
  falda(CX, 9.35, 6, 8.2);
  falda(CX, 7.7, 8.2, 9);
  falda(CX, 5.6, 9, 15.6);
  caja(CX - 0.13, CX + 0.13, RY - 0.03, RY + 0.16, -0.08, 15.6, 'liso', TEJA2);
  // tile edge along the gables
  for (const x of [0, 8.5]) {
    cuad([x, h(x) - 0.12, -0.08], [CX, RY - 0.12, -0.08], [CX, RY + 0.1, -0.08], [x, h(x) + 0.1, -0.08], 'liso', TEJA);
    cuad([x, h(x) - 0.12, -0.08], [CX, RY - 0.12, -0.08], [CX, RY - 0.12, 0], [x, h(x) - 0.12, 0], 'liso', TEJA2);
  }

  // ---------- red gutters and downpipes ----------
  caja(8.5, 8.64, h(8.5) - 0.2, h(8.5) + 0.02, -0.08, 6, 'metal', ROJO);
  caja(9.25, 9.4, h(9.25) - 0.2, h(9.25) + 0.02, 5.95, 8.2, 'metal', ROJO);
  caja(0, 0.06, h(0) - 0.2, h(0) + 0.03, 0, 15.6, 'metal', ROJO);
  caja(8.5, 8.63, 0, h(8.5) - 0.1, 5.62, 5.75, 'metal', ROJO);
  caja(8.5, 8.63, 0, 7.0, 5.83, 5.96, 'metal', ROJO);
  // diagonal branch coming from the bay gutter
  caja(9.25, 9.36, 7.5, h(9.25) - 0.1, 6.08, 6.2, 'metal', ROJO);
  cuad([9.3, 7.5, 6.08], [9.3, 7.66, 6.2], [8.6, 7.0, 5.9], [8.6, 6.84, 5.9], 'metal', ROJO);
  cuad([9.36, 7.55, 6.02], [9.24, 7.55, 6.14], [8.5, 6.9, 5.86], [8.62, 6.9, 5.86], 'metal', ROJO);

  // ---------- round windows ----------
  function redonda(cara, a, y, p, r, s) {
    const pt = (q, t, o) => cara === 'frente'
      ? [a + q * Math.cos(t), y + q * Math.sin(t), p + s * o]
      : [p + s * o, y + q * Math.sin(t), a + q * Math.cos(t)];
    const n = 6;
    for (let i = 0; i < n; i++) {
      const u0 = -r + 2 * r * i / n, u1 = u0 + 2 * r / n;
      const m = Math.min(Math.abs(u0 + u1) / 2, r);
      const v = Math.sqrt(r * r - m * m);
      pano(cara, a + u0, a + u1, y - v, y + v, p + s * 0.02, 'vidrio', 0x34424f);
    }
    for (let i = 0; i < 16; i++) {
      const t = i * Math.PI / 8, w = t + Math.PI / 8;
      cuad(pt(r * 0.86, t, 0.04), pt(r * 1.14, t, 0.04), pt(r * 1.14, w, 0.04), pt(r * 0.86, w, 0.04), 'ladrillo', OSC);
    }
  }
  redonda('frente', 4.6, 9.2, -0.02, 0.46, -1);
  redonda('der', 10.7, 8.0, 8.0, 0.42, 1);

  // ---------- windowed right side, three storeys ----------
  const pisos = [[1.1, 2.25], [3.55, 4.75], [6.05, 7.2]];
  function vent(cara, a0, a1, y0, y1, p, vidrio, nx, ny) {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vidrio, marco: MARCO, nx: nx, ny: ny, grosor: 0.06 });
  }
  pisos.forEach((f, i) => {
    vent('der', 2.25, 3.25, f[0], f[1], 8.5, i === 1 ? 0x89949b : CORT, 2, 1);
    vent('der', 4.3, 5.2, f[0], f[1], 8.5, i === 2 ? 0x35404c : 0x7d878c, 2, 1);
    for (const z of [2.25, 4.3]) {
      caja(8.5, 8.56, f[0] - 0.09, f[0], z - 0.05, z + 1.03, 'ladrillo', OSC);
    }
    // blinds on the middle floor
    if (i === 1) {
      for (let j = 1; j < 6; j++) {
        const y = f[0] + j * 0.19;
        pano('der', 2.33, 3.17, y, y + 0.06, 8.535, 'liso', 0xc9cbc5);
        pano('der', 4.38, 5.12, y, y + 0.06, 8.535, 'liso', 0xc9cbc5);
      }
    }
  });

  // ---------- street gable, ground floor glazing ----------
  // Inferred: the photos show the upper gable as blank brick, so the glass the
  // main facade needs is kept low, where the wall is mostly hidden from view.
  for (const x of [0.9, 3.35, 5.8]) {
    vent('frente', x, x + 1.8, 0.9, 2.6, -0.02, VID, 2, 1);
    caja(x - 0.05, x + 1.85, 0.8, 0.9, -0.1, 0, 'ladrillo', OSC);
  }

  // projecting bay
  vent('der', 6.85, 8.1, 6.1, 7.6, 9.25, 0x414a50, 2, 1);
  vent('der', 6.85, 8.1, 3.65, 5.2, 9.25, VID, 2, 1);
  for (let j = 0; j < 3; j++) {
    pano('der', 6.93, 8.02, 4.68 + j * 0.15, 4.76 + j * 0.15, 9.285, 'liso', 0xc9cbc5);
  }
  vent('der', 6.85, 8.1, 0.95, 2.8, 9.25, CORT, 4, 1);
  caja(9.25, 9.32, 6.0, 6.1, 6.8, 8.15, 'ladrillo', OSC);
  caja(9.25, 9.32, 3.55, 3.65, 6.8, 8.15, 'ladrillo', OSC);

  // tower: half-round opening and blinds window above the balcony
  for (let i = 0; i < 8; i++) {
    const t = i * Math.PI / 8, w = t + Math.PI / 8;
    cuad([8.03, 6.2, 10.7], [8.03, 6.2 + 0.42 * Math.sin(t), 10.7 + 0.5 * Math.cos(t)],
      [8.03, 6.2 + 0.42 * Math.sin(w), 10.7 + 0.5 * Math.cos(w)], [8.03, 6.2, 10.7], 'vidrio', NEGRO);
  }
  vent('der', 9.7, 11.5, 4.35, 5.4, 8.0, 0x8b949a, 3, 1);
  for (let j = 0; j < 4; j++) {
    pano('der', 9.78, 11.42, 4.55 + j * 0.2, 4.62 + j * 0.2, 8.035, 'liso', 0xc9cbc5);
  }

  // ---------- inferred left side, rear wing and back ----------
  pisos.forEach(f => {
    for (const z of [2.4, 5.4, 9.2, 12.8]) {
      vent('izq', z, z + 1.0, f[0], f[1], 0, 0x7d878c, 2, 1);
    }
    vent('der', 13.2, 14.5, f[0], f[1], 5.5, VID, 2, 1);
    vent('fondo', 0.9, 2.1, f[0], f[1], 15.6, VID, 2, 1);
    vent('fondo', 3.4, 4.6, f[0], f[1], 15.6, VID, 2, 1);
  });
  // rear entrance at the foot of the tower
  ventana('fondo', 6.3, 7.4, 0.05, 2.2, 12, { vidrio: VID, marco: ROJO, nx: 2, ny: 1 });

  // ---------- chimney pots ----------
  function tubo(x, z, y0, y1, r, col) {
    for (let i = 0; i < 8; i++) {
      const t = i * Math.PI / 4, w = t + Math.PI / 4;
      const a = [x + r * Math.cos(t), z + r * Math.sin(t)], b = [x + r * Math.cos(w), z + r * Math.sin(w)];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', col);
      cuad([x, y1, z], [a[0], y1, a[1]], [b[0], y1, b[1]], [x, y1, z], 'liso', col);
    }
  }
  const potes = [[7.95, 8.25, 12.45], [7.95, 8.72, 12.55], [8.4, 8.25, 12.2], [8.75, 8.72, 12.4], [8.85, 8.25, 12.1]];
  for (const q of potes) {
    tubo(q[0], q[1], 10.75, q[2] - 0.12, 0.13, 0xb4545c);
    tubo(q[0], q[1], q[2] - 0.14, q[2], 0.17, NEGRO);
  }
  caja(9.1, 9.5, 10.8, 11.05, 8.0, 9, 'ladrillo', OSC);

  // ---------- satellite dish and aerial on the roof ----------
  caja(8.28, 8.34, 8.6, 9.6, 7.3, 7.36, 'metal', 0x6a6a6a);
  for (let i = 0; i < 8; i++) {
    const t = i * Math.PI / 4, w = t + Math.PI / 4;
    cuad([8.34, 9.55, 7.33], [8.45, 9.55 + 0.36 * Math.sin(t), 7.33 + 0.36 * Math.cos(t)],
      [8.45, 9.55 + 0.36 * Math.sin(w), 7.33 + 0.36 * Math.cos(w)], [8.34, 9.55, 7.33], 'metal', 0x77797b);
  }
  caja(7.5, 7.54, 9.0, 10.9, 6.8, 6.84, 'metal', 0x6a6a6a);
  caja(7.5, 7.54, 10.7, 10.74, 6.2, 7.5, 'metal', 0x6a6a6a);
  for (let i = 0; i < 5; i++) {
    caja(7.27, 7.77, 10.7, 10.73, 6.25 + i * 0.28, 6.28 + i * 0.28, 'metal', 0x6a6a6a);
  }
}

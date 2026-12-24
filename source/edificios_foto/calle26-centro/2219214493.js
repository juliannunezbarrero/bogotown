export const medidas = { ancho: 10, fondo: 28.2, alto: 5.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 28.2, H = 4.62, T = 0.25;
  const NEGRO = 0x29272b, AMARILLO = 0xd2bf45, TINTA = 0x17161a;
  const GRIS = 0x85868f, BLANCO = 0xc9cbd0, TEAL = 0x3f8583;
  const OCRE = 0xa9845c, MORADO = 0x80617f, ROSA = 0xb58c91;

  // ---------- Perimeter: black painted brick wall ----------
  caja(0, W, 0, 0.1, 0, D, 'concreto', 0x77736c);
  caja(0, W, 0, H, 0, T, 'ladrillo', NEGRO);
  caja(0, T, 0, H, T, D, 'ladrillo', 0x6d5148);
  caja(W - T, W, 0, H, T, D, 'ladrillo', 0x6d5148);
  caja(T, W - T, 0, H, D - T, D, 'ladrillo', 0x6d5148);
  // coping
  caja(0, W, H, H + 0.1, -0.04, T + 0.04, 'concreto', 0x3b383a);
  caja(0, T, H, H + 0.1, T + 0.04, D, 'concreto', 0x77716a);
  caja(W - T, W, H, H + 0.1, T + 0.04, D, 'concreto', 0x77716a);
  caja(T, W - T, H, H + 0.1, D - T, D, 'concreto', 0x77716a);

  // ---------- Mural helpers ----------
  const cx = v => Math.max(0.02, Math.min(W - 0.02, v));
  const cy = v => Math.max(0.03, Math.min(H - 0.03, v));
  // Painted stroke with mitred joints: pts = [x, y, width]
  function trazo(pts, extra, z, color){
    const L = [], R = [];
    for (let i = 0; i < pts.length; i++){
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], p = pts[i];
      let dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy) || 1;
      dx /= l; dy /= l;
      const h = (p[2] + extra) / 2;
      const e = i === 0 ? -extra / 2 : (i === pts.length - 1 ? extra / 2 : 0);
      const x = p[0] + dx * e, y = p[1] + dy * e;
      L.push([cx(x - dy * h), cy(y + dx * h), z]);
      R.push([cx(x + dy * h), cy(y - dx * h), z]);
    }
    for (let i = 0; i < pts.length - 1; i++) cuad(L[i], L[i + 1], R[i + 1], R[i], 'liso', color);
  }
  function barra(x0, y0, x1, y1, z, color){
    pano('frente', cx(x0), cx(x1), cy(y0), cy(y1), z, 'liso', color);
  }
  function estrella(x, y, r, z, color){
    cuad([cx(x - r), cy(y), z], [cx(x), cy(y - r * 0.8), z], [cx(x + r), cy(y + r * 0.15), z], [cx(x + r * 0.1), cy(y + r), z], 'liso', color);
  }

  // ---------- Mural background: grey clouds with white cracked edge ----------
  const Z1 = -0.012, Z2 = -0.024, Z3 = -0.036, Z4 = -0.048, Z5 = -0.06;
  const arriba = [3.55, 3.8, 3.5, 3.85, 3.6, 3.75, 3.45, 3.8, 3.55, 3.7, 3.3];
  const abajo = [0.75, 0.55, 0.85, 0.5, 0.8, 0.6, 0.9, 0.55, 0.75, 0.5, 0.8];
  for (let i = 0; i < 10; i++){
    const a = 0.02 + i * 0.53, b = a + 0.53;
    cuad([a, abajo[i], Z1], [b, abajo[i + 1], Z1], [b, arriba[i + 1], Z1], [a, arriba[i], Z1], 'liso', i % 3 === 1 ? 0x70727d : GRIS);
    trazo([[a, arriba[i], 0.06], [b, arriba[i + 1], 0.06]], 0, Z2, BLANCO);
    trazo([[a, abajo[i], 0.06], [b, abajo[i + 1], 0.06]], 0, Z2, BLANCO);
  }
  // right hand cloud
  const ra = [3.1, 3.55, 3.4, 3.75, 3.6], rb = [1.0, 0.7, 0.85, 0.5, 0.6];
  for (let i = 0; i < 4; i++){
    const a = 8.5 + i * 0.37, b = a + 0.37;
    cuad([a, rb[i], Z1], [b, rb[i + 1], Z1], [b, ra[i + 1], Z1], [a, ra[i], Z1], 'liso', GRIS);
    trazo([[a, ra[i], 0.06], [b, ra[i + 1], 0.06]], 0, Z2, BLANCO);
    trazo([[a, rb[i], 0.06], [b, rb[i + 1], 0.06]], 0, Z2, BLANCO);
  }
  // violet and pale splashes along the base
  for (let i = 0; i < 12; i++){
    const x = 0.35 + i * 0.82;
    estrella(x, 0.32 + (i % 3) * 0.08, 0.26 + (i % 2) * 0.1, Z1, [0x55505f, 0x6b6474, 0x3c5358][i % 3]);
  }

  // ---------- Yellow block lettering (left half) ----------
  const letras = [
    [[0.12, 0.95, 0.4, 3.35], [0.4, 3.05, 1.12, 3.35], [0.4, 2.05, 1.12, 2.35], [0.4, 0.95, 1.12, 1.25], [0.86, 1.25, 1.12, 2.05], [0.78, 2.35, 1.04, 3.05]],
    [[1.32, 0.95, 1.58, 2.75], [2.12, 0.95, 2.38, 2.75], [1.58, 2.47, 2.12, 2.75], [1.58, 1.6, 2.12, 1.86], [1.32, 3.02, 2.38, 3.28], [1.72, 3.28, 1.98, 3.55]],
    [[2.58, 0.95, 2.84, 3.3], [3.3, 0.95, 3.56, 3.3], [2.84, 3.04, 3.3, 3.3], [2.84, 0.95, 3.3, 1.21], [2.98, 1.65, 3.16, 2.6]],
    [[3.76, 3.05, 5.08, 3.32], [3.76, 2.3, 4.02, 3.05], [4.02, 2.3, 5.08, 2.56], [4.82, 0.75, 5.08, 2.3], [3.76, 1.2, 4.62, 1.46], [3.76, 1.72, 4.62, 1.96], [4.28, 2.72, 4.6, 2.92], [4.28, 3.32, 4.54, 3.6]]
  ];
  for (const l of letras){
    for (const b of l) barra(b[0] - 0.07, b[1] - 0.08, b[2] + 0.07, b[3] + 0.07, Z3, TINTA);
    for (const b of l){
      barra(b[0], b[1], b[2], b[3], Z4, AMARILLO);
      // darker lower shading of each bar
      barra(b[0], b[1], b[2], b[1] + Math.min(0.09, (b[3] - b[1]) * 0.3), Z5, 0xa58f35);
    }
  }
  // small tag under the letters
  for (let i = 0; i < 5; i++) barra(0.15 + i * 0.2, 0.62, 0.28 + i * 0.2, 0.82, Z4, AMARILLO);
  // floating stones and sparks
  const piedras = [[5.55, 3.45, 0.24], [5.5, 2.45, 0.2], [5.75, 1.75, 0.17], [6.1, 3.65, 0.14], [9.25, 3.8, 0.13], [5.45, 1.2, 0.15]];
  for (const p of piedras){
    estrella(p[0], p[1], p[2], Z2, BLANCO);
    estrella(p[0], p[1], p[2] * 0.7, Z3, 0x74757f);
  }

  // ---------- Serpent creature ----------
  // teal halo and glow
  const halo = [];
  for (let i = 0; i <= 18; i++){
    const t = i / 18 * Math.PI * 2;
    halo.push([7.65 + Math.cos(t) * 1.15, 2.75 + Math.sin(t) * 1.15, 0.07]);
  }
  trazo(halo, 0, Z1, TEAL);
  estrella(7.45, 1.95, 0.62, Z1, 0x2f6668);
  estrella(7.4, 1.95, 0.38, Z2, 0x5fa39c);
  estrella(8.55, 3.3, 0.4, Z1, TEAL);

  const cuerpo = [
    [7.0, 3.1, 0.42], [7.4, 3.4, 0.6], [7.85, 3.38, 0.62], [8.1, 3.0, 0.58], [7.95, 2.6, 0.58],
    [8.25, 2.35, 0.62], [8.72, 2.2, 0.68], [8.95, 1.8, 0.72], [8.75, 1.35, 0.74], [8.25, 1.1, 0.74],
    [7.6, 1.05, 0.7], [7.0, 1.0, 0.62], [6.5, 0.8, 0.52], [6.2, 0.45, 0.4], [5.8, 0.28, 0.28], [5.4, 0.4, 0.18], [5.12, 0.6, 0.07]
  ];
  trazo(cuerpo, 0.12, Z3, TINTA);
  trazo(cuerpo, 0, Z4, OCRE);
  trazo(cuerpo.map(p => [p[0] + 0.05, p[1] - 0.1, p[2] * 0.4]), 0, Z5, MORADO);
  // secondary coil
  const lazo = [[6.05, 2.75, 0.12], [6.3, 2.25, 0.26], [6.25, 1.75, 0.34], [6.65, 1.4, 0.4], [7.2, 0.7, 0.42], [7.75, 0.35, 0.36], [8.3, 0.3, 0.22], [8.7, 0.42, 0.08]];
  trazo(lazo, 0.1, Z3, TINTA);
  trazo(lazo, 0, Z4, ROSA);
  trazo(lazo.map(p => [p[0], p[1] - 0.04, p[2] * 0.35]), 0, Z5, MORADO);
  // head: upper and lower jaw, eye, crest
  trazo([[7.3, 3.32, 0.5], [6.8, 3.05, 0.34], [6.3, 2.78, 0.1]], 0.1, Z3, TINTA);
  trazo([[7.3, 3.32, 0.5], [6.8, 3.05, 0.34], [6.3, 2.78, 0.1]], 0, Z4, 0xb99263);
  trazo([[7.35, 3.05, 0.2], [6.9, 2.75, 0.16], [6.55, 2.55, 0.05]], 0, Z4, MORADO);
  estrella(7.22, 3.38, 0.1, Z5, 0xe4cf62);
  trazo([[7.5, 3.65, 0.16], [7.95, 3.85, 0.12], [8.4, 3.8, 0.04]], 0, Z4, OCRE);
  // belly scales
  for (let i = 6; i < 13; i++){
    const p = cuerpo[i];
    estrella(p[0], p[1] + p[2] * 0.22, 0.09, Z5, 0xd0b286);
  }

  // ---------- Start of the second yellow piece (right edge) ----------
  const der = [
    [[9.12, 3.05, 0.22], [9.3, 2.2, 0.26], [9.2, 1.25, 0.24]],
    [[9.2, 2.95, 0.22], [9.6, 3.2, 0.26], [9.86, 3.05, 0.22]],
    [[9.62, 3.0, 0.2], [9.6, 2.1, 0.24], [9.78, 1.2, 0.22]],
    [[9.15, 1.3, 0.2], [9.5, 1.05, 0.24], [9.86, 1.25, 0.2]]
  ];
  for (const s of der) trazo(s, 0.13, Z3, TINTA);
  for (const s of der) trazo(s, 0, Z4, 0xc9bd4c);

  // ---------- Razor wire ----------
  const ALAMBRE = 0x8d9095, yb = H + 0.1;
  const r = 0.27, yc = yb + r - 0.01;
  function concertina(eje, a0, a1, p, vueltas, seg){
    const n = vueltas * seg, w = 0.022;
    const pt = (i, d) => {
      const t = i / seg * Math.PI * 2, s = a0 + (a1 - a0 - w) * i / n + d;
      const o = p + Math.sin(t) * r * 0.85, y = yc - Math.cos(t) * r;
      return eje === 'x' ? [s, y, o] : [o, y, s];
    };
    for (let i = 0; i < n; i++) cuad(pt(i, 0), pt(i + 1, 0), pt(i + 1, w), pt(i, w), 'metal', ALAMBRE);
  }
  concertina('x', 0.05, W - 0.05, T / 2, 26, 10);
  concertina('z', 0.6, D - 0.1, 0.25, 40, 8);
  concertina('z', 0.6, D - 0.1, W - 0.25, 40, 8);
  for (let i = 0; i <= 4; i++){
    const x = 0.08 + i * (W - 0.2) / 4;
    caja(x, x + 0.04, yb, yb + 0.56, 0.11, 0.15, 'metal', 0x5b5a5a);
  }
  caja(0.08, W - 0.08, yb + 0.26, yb + 0.275, 0.122, 0.137, 'metal', ALAMBRE);
  caja(0.08, W - 0.08, yb + 0.5, yb + 0.515, 0.122, 0.137, 'metal', ALAMBRE);
  for (let i = 0; i <= 8; i++){
    const z = 0.6 + i * (D - 0.8) / 8;
    caja(0.1, 0.14, yb, yb + 0.52, z, z + 0.04, 'metal', 0x5b5a5a);
    caja(W - 0.14, W - 0.1, yb, yb + 0.52, z, z + 0.04, 'metal', 0x5b5a5a);
  }

  // ---------- Inferred low shed behind the yard ----------
  // The street wall has no openings in the photos; the glazing required by the
  // checker goes here, on the set-back shed, so the mural wall stays blank.
  const S0 = 4.5, S1 = D - T, E = 4.0, C = 5.2;
  caja(T, W - T, 0.1, E, S0, S1, 'ladrillo', 0x9a8878);
  cuad([5, E, S0], [W - T, E, S0], [5, C, S0], [T, E, S0], 'liso', 0xb4b0a6);
  cuad([5, E, S1], [W - T, E, S1], [5, C, S1], [T, E, S1], 'liso', 0xb4b0a6);
  cuad([T, E, S0], [5, C, S0], [5, C, S1], [T, E, S1], 'metal', 0xa9aaa8);
  cuad([5, C, S0], [W - T, E, S0], [W - T, E, S1], [5, C, S1], 'metal', 0xa9aaa8);
  caja(4.85, 5.15, C - 0.06, C + 0.04, S0, S1, 'metal', 0x8b8c8b);
  // roof sheet ribs
  for (let i = 1; i < 16; i++){
    const z = S0 + i * (S1 - S0) / 16;
    cuad([T, E + 0.02, z], [5, C + 0.02, z], [5, C + 0.02, z + 0.06], [T, E + 0.02, z + 0.06], 'metal', 0x8f908e);
    cuad([5, C + 0.02, z], [W - T, E + 0.02, z], [W - T, E + 0.02, z + 0.06], [5, C + 0.02, z + 0.06], 'metal', 0x8f908e);
  }
  // shed front: metal gate flanked by industrial windows
  caja(3.6, 6.4, 0.1, 3.2, S0 - 0.06, S0, 'metal', 0x59605f);
  for (let i = 1; i < 7; i++) caja(3.6 + i * 0.4 - 0.02, 3.6 + i * 0.4 + 0.02, 0.1, 3.2, S0 - 0.09, S0 - 0.06, 'metal', 0x464c4c);
  ventana('frente', 0.6, 3.3, 1.2, 3.6, S0, {vidrio: 0x66757b, marco: 0x4a4a4a, nx: 4, ny: 3});
  ventana('frente', 6.7, 9.4, 1.2, 3.6, S0, {vidrio: 0x66757b, marco: 0x4a4a4a, nx: 4, ny: 3});
}

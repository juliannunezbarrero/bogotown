export const medidas = { ancho: 10.6, fondo: 15.3, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 9.0, S = 3.1;
  const CON = 0xb3aa98, GRIS = 0x8d8980, PARDO = 0x7d7061, TAN = 0xbfae8e, OSC = 0x34302e;
  const VID = 0x55636b, MARCO = 0xd2d0c8, NAR = 0xb5482c;

  // Wall frame: a = left end, b = right end, as seen from outside
  const F = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, p: (s, y, d) => [a[0] + ux * s + uz * d, y, a[1] + uz * s - ux * d] };
  };
  const hoja = (f, s0, s1, y0, y1, d, m, c) =>
    cuad(f.p(s0, y0, d), f.p(s1, y0, d), f.p(s1, y1, d), f.p(s0, y1, d), m, c);
  const bloque = (f, s0, s1, y0, y1, d0, d1, m, c) => {
    hoja(f, s0, s1, y0, y1, d1, m, c);
    hoja(f, s0, s1, y0, y1, d0, m, c);
    for (const s of [s0, s1]) cuad(f.p(s, y0, d0), f.p(s, y0, d1), f.p(s, y1, d1), f.p(s, y1, d0), m, c);
    for (const y of [y0, y1]) cuad(f.p(s0, y, d0), f.p(s1, y, d0), f.p(s1, y, d1), f.p(s0, y, d1), m, c);
  };
  const vent = (f, s0, s1, y0, y1, nx, ny, col = MARCO, g = 0.06) => {
    hoja(f, s0, s1, y0, y1, 0.02, 'vidrio', VID);
    bloque(f, s0, s1, y0, y0 + g, 0, 0.07, 'metal', col);
    bloque(f, s0, s1, y1 - g, y1, 0, 0.07, 'metal', col);
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0 - g) * i / nx;
      bloque(f, s, s + g, y0, y1, 0, 0.07, 'metal', col);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      bloque(f, s0, s1, y - g / 2, y + g / 2, 0, 0.06, 'metal', col);
    }
  };

  // Eight-sided volume following the lot
  const tapa = (P, y, c) => {
    const q = (a, b, d, e) => cuad([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], [e[0], y, e[1]], 'concreto', c);
    const M = [(P[3][0] + P[4][0]) / 2, (P[3][1] + P[4][1]) / 2];
    q(P[0], P[7], P[6], P[5]);
    q(P[1], P[5], P[4], P[2]);
    q(P[2], P[4], M, P[3]);
  };
  const volumen = (P, y0, y1, cols) => {
    for (let i = 0; i < 8; i++) {
      const a = P[i], b = P[(i + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'concreto', cols[i]);
    }
    tapa(P, y0, GRIS);
    tapa(P, y1, 0x85827b);
  };
  const alta = [[0.1, 8.28], [0.8, 8.26], [0.6, 11.1], [4.2, 15.2], [10.5, 9.6], [7.8, 6.7], [7.9, 0], [0.8, 0]];
  const baja = [[0.79, 8.28], [0.8, 8.26], [0.65, 10.6], [4.4, 14.9], [10.5, 9.6], [7.8, 6.7], [7.9, 0], [1.2, 0]];
  volumen(baja, 0, S, [TAN, TAN, TAN, GRIS, GRIS, GRIS, GRIS, TAN]);
  volumen(alta, S, H, [PARDO, CON, PARDO, GRIS, GRIS, GRIS, GRIS, CON]);

  // Parapet / cornice
  for (let i = 0; i < 8; i++) {
    const f = F(alta[(i + 1) % 8], alta[i]);
    bloque(f, 0, f.L, H, H + 0.16, -0.18, 0, 'concreto', i === 1 || i === 7 ? 0x9c9485 : 0x7f7a71);
  }

  // ---- Side-street facade (garages): upper projecting volume ----
  const A = F([0.1, 8.28], [0.8, 0]);
  for (const [y0, y1] of [[4.4, 5.95], [7.2, 8.65]]) {
    hoja(A, 3.22, 3.74, y0 - 0.05, y1 + 0.05, 0.012, 'concreto', 0x8f7f6c);
    hoja(A, 4.88, 5.29, y0 - 0.05, y1 + 0.05, 0.012, 'concreto', 0x8f7f6c);
    vent(A, 0.26, 3.2, y0, y1, 4, 1);
    bloque(A, 0.3, 3.16, y0 + 1.02, y0 + 1.07, 0, 0.06, 'metal', MARCO);
    vent(A, 3.76, 4.86, y0, y1, 2, 2);
    vent(A, 5.31, 7.75, y0, y1, 3, 1);
    bloque(A, 5.35, 7.7, y0 + 1.02, y0 + 1.07, 0, 0.06, 'metal', MARCO);
    bloque(A, 0.15, 7.82, y0 - 0.12, y0 - 0.02, 0, 0.09, 'concreto', 0x9b9282);
  }
  // Curtains and for-sale sign
  hoja(A, 5.4, 6.05, 4.5, 5.4, 0.03, 'liso', 0xc3bfb4);
  hoja(A, 0.36, 0.95, 4.5, 5.4, 0.03, 'liso', 0xb9b6ad);
  hoja(A, 6.2, 7.65, 7.3, 7.75, 0.075, 'liso', 0x22221f);
  hoja(A, 6.3, 7.55, 7.57, 7.68, 0.085, 'liso', 0xd9c52c);
  hoja(A, 6.4, 7.45, 7.38, 7.47, 0.085, 'liso', 0xd9c52c);
  // Weathering lines and slab edge
  hoja(A, 0, 7.85, 6.05, 6.17, 0.012, 'concreto', 0x8e8678);
  hoja(A, 0, 7.85, 3.1, 3.28, 0.012, 'concreto', 0x918878);

  // ---- Ground floor, recessed below the overhang ----
  const B = F([0.8, 8.28], [1.2, 0]);
  bloque(B, 0.02, 0.98, 0, 2.3, 0, 0.05, 'metal', 0x4a4d52);
  hoja(B, 0.1, 0.9, 0.05, 2.22, 0.06, 'liso', 0x1f252d);
  vent(B, 1.4, 2.1, 1.3, 2.3, 2, 2);
  for (let i = 1; i < 6; i++) {
    const s = 1.4 + 0.7 * i / 6;
    bloque(B, s - 0.012, s + 0.012, 1.3, 2.3, 0.06, 0.09, 'metal', 0xd8d6ce);
  }
  for (const [s0, s1] of [[2.95, 5.45], [6.0, 7.88]]) {
    bloque(B, s0, s1, 0, 2.95, 0, 0.04, 'metal', OSC);
    const n = Math.round((s1 - s0) / 0.24);
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0 - 0.04) * i / n;
      bloque(B, s, s + 0.04, 0, 2.95, 0.04, 0.075, 'metal', 0x4a4340);
    }
    bloque(B, s0, s1, 2.2, 2.27, 0.04, 0.09, 'metal', 0x4a4340);
  }
  bloque(B, 5.47, 5.98, 0, S, 0, 0.12, 'concreto', 0xb7a582);
  bloque(B, 2.5, 2.93, 0, S, 0, 0.1, 'concreto', 0xb7a582);
  for (const y of [0.6, 1.2, 1.8, 2.4]) hoja(B, 1.02, 2.5, y, y + 0.025, 0.012, 'concreto', 0x94866c);
  // Low brick planter beside the door
  bloque(B, 1.1, 2.5, 0, 0.5, 0, 0.35, 'ladrillo', 0x7c4a3a);

  // ---- Recessed stair section with full-height glazing ----
  const C = F([0.6, 11.1], [0.8, 8.26]);
  vent(C, 0.95, 2.65, 3.35, 8.6, 3, 5, 0xc4c0b4);
  bloque(C, 0, 0.18, S, H, 0, 0.06, 'concreto', PARDO);
  hoja(C, 0.18, 2.8, 3.1, 3.25, 0.012, 'concreto', 0x918878);
  const D = F([0.65, 10.6], [0.8, 8.26]);
  vent(D, 0.25, 0.95, 1.0, 2.4, 2, 3);
  for (const y of [0.6, 2.55]) hoja(D, 0, 2.3, y, y + 0.025, 0.012, 'concreto', 0x94866c);

  // ---- Oblique brown bay at the far left ----
  const E = F([4.2, 15.2], [0.6, 11.1]);
  for (const [y0, y1] of [[4.1, 5.95], [6.9, 8.65]]) {
    vent(E, 3.1, 4.95, y0, y1, 3, 2);
    vent(E, 0.6, 2.3, y0, y1, 3, 2);
    bloque(E, 0.4, 5.1, y0 - 0.14, y0 - 0.03, 0, 0.07, 'concreto', 0x9a8d7b);
  }
  const G = F([4.4, 14.9], [0.65, 10.6]);
  vent(G, 3.4, 4.9, 1.0, 2.4, 3, 2);
  bloque(G, 1.2, 2.2, 0, 2.3, 0, 0.05, 'metal', 0x4b3a30);

  // ---- Main street face: party wall with murals ----
  caja(0.7, 7.9, 0, 9.16, 0, 0.3, 'concreto', 0x9a9282);
  caja(0.7, 1.25, 0, 9.2, 0, 0.4, 'concreto', 0x857c6e);
  pano('frente', 1.05, 7.85, 0, 4.5, -0.015, 'liso', 0x2b2a2e);
  aviso('frente', 1.05, 7.85, 4.5, 6.3, -0.03, 'STINK', { fondo: 0x26262a, tinta: 0xeeeeea });
  aviso('frente', 2.5, 7.4, 2.5, 4.4, -0.03, 'ACO', { fondo: 0x2b2a2e, tinta: 0xb98a94 });
  // Pale figure at the left of the mural
  for (let i = 0; i < 6; i++) {
    const w = [0.3, 0.45, 0.5, 0.4, 0.3, 0.18][i];
    pano('frente', 1.8 - w, 1.8 + w, 2.0 + i * 0.38, 2.36 + i * 0.38, -0.03, 'liso', i % 2 ? 0xb9bdb4 : 0x9da59c);
  }
  // Teal and ochre tags on the upper wall
  const tonos = [0x6f9189, 0x8c9a72, 0x5f8088, 0xa39a70, 0x7ea394];
  for (let i = 0; i < 12; i++) {
    const x = 1.2 + i * 0.54, y = 6.65 + (i * 7 % 5) * 0.08, h = 1.1 + (i * 3 % 4) * 0.16;
    cuad([x, y, -0.02], [x + 0.3, y + 0.05, -0.02], [x + 0.46, y + h, -0.02], [x + 0.12, y + h - 0.1, -0.02], 'liso', tonos[i % 5]);
    cuad([x, y + h * 0.5, -0.03], [x + 0.5, y + h * 0.62, -0.03], [x + 0.5, y + h * 0.75, -0.03], [x, y + h * 0.63, -0.03], 'liso', tonos[(i + 2) % 5]);
  }
  // Dark street-level glazing. NOT visible in the photos: this wall reads as a
  // blank mural wall. Added to meet the glass requirement, kept dark and low so
  // the murals above stay as photographed.
  const vidrioBajo = { vidrio: 0x2c3338, marco: 0x3a3a3c };
  ventana('frente', 1.35, 2.35, 0.2, 1.95, -0.03, { ...vidrioBajo, nx: 1, ny: 1 });
  ventana('frente', 2.45, 5.05, 0.2, 2.42, -0.03, { ...vidrioBajo, nx: 3, ny: 1 });
  ventana('frente', 5.15, 7.75, 0.2, 2.42, -0.03, { ...vidrioBajo, nx: 3, ny: 1 });

  // ---- Back (inferred) ----
  const K = F([10.5, 9.6], [4.2, 15.2]);
  for (const y of [1.1, 4.4, 7.2]) {
    vent(K, 1.2, 2.9, y, y + 1.3, 3, 1);
    vent(K, 5.0, 6.7, y, y + 1.3, 3, 1);
  }

  // ---- Roof: water tanks and stair hatch ----
  const tanque = (x, z, r, h, c) => {
    const n = 10, q = [];
    for (let i = 0; i < n; i++) q.push([x + r * Math.cos(i * 2 * Math.PI / n), z + r * Math.sin(i * 2 * Math.PI / n)]);
    for (let i = 0; i < n; i++) {
      const a = q[i], b = q[(i + 1) % n];
      cuad([a[0], H, a[1]], [b[0], H, b[1]], [b[0], H + h, b[1]], [a[0], H + h, a[1]], 'concreto', c);
    }
    for (let i = 0; i < n; i += 2) {
      const a = q[i], b = q[i + 1], d = q[(i + 2) % n];
      cuad([x, H + h, z], [a[0], H + h, a[1]], [b[0], H + h, b[1]], [d[0], H + h, d[1]], 'concreto', c);
    }
  };
  tanque(1.7, 6.6, 0.6, 1.25, 0x77756c);
  tanque(2.0, 5.3, 0.55, 1.1, 0x5c5b57);
  tanque(2.2, 2.9, 0.55, 0.95, 0x4f4e4b);
  caja(4.6, 7.0, H, H + 1.5, 7.6, 9.6, 'concreto', 0x8f897d);

  // ---- Rooftop billboard on its orange mast ----
  const mx = 5.2, mz = 2.24;
  caja(mx - 0.5, mx + 0.5, H, H + 0.15, mz - 0.5, mz + 0.5, 'metal', NAR);
  caja(mx - 0.3, mx + 0.3, H, 11.8, mz - 0.3, mz + 0.3, 'metal', NAR);
  caja(mx - 0.42, mx + 0.42, 11.35, 11.8, mz - 0.42, mz + 0.42, 'metal', NAR);
  const brazo = F([3.8, 4.78], [5.55, 1.61]);
  bloque(brazo, 0, brazo.L, 11.75, 12.12, -0.2, 0.2, 'metal', NAR);
  const V = F([5.2, 8.4], [2.6, 0.8]);
  bloque(V, 0, V.L, 12.1, 12.45, -0.18, 0.18, 'metal', NAR);
  const nc = 10, nf = 4, y0 = 13.6, y1 = 17.5, dc = V.L / nc, df = (y1 - y0) / nf;
  for (let i = 0; i < nc; i++) for (let j = 0; j < nf; j++) {
    const am = (i + j) % 2 === 0 && i > 1;
    const c = am ? (i % 3 ? 0xb9a23c : 0xa8943f) : ((i + 2 * j) % 3 ? 0x74777d : 0x858a90);
    hoja(V, i * dc, (i + 1) * dc, y0 + j * df, y0 + (j + 1) * df, 0, 'liso', c);
  }
  for (let i = 0; i <= 8; i++) {
    const s = (V.L - 0.07) * i / 8;
    bloque(V, s, s + 0.07, 12.4, 17.65, 0.02, 0.09, 'metal', 0x94705c);
    bloque(V, s, s + 0.06, 12.4, 17.5, -0.5, -0.44, 'metal', 0x8b8781);
    for (let k = 0; k < 5; k++) {
      const y = 12.5 + k * 0.98;
      const a = k % 2 ? -0.47 : 0.02, b = k % 2 ? 0.02 : -0.47;
      cuad(V.p(s, y, a), V.p(s, y + 0.05, a), V.p(s, y + 1.03, b), V.p(s, y + 0.98, b), 'metal', 0x8b8781);
    }
    bloque(V, s, s + 0.06, 12.4, 12.46, -0.5, 0.65, 'metal', NAR);
  }
  // Service catwalk and panel edge rails
  bloque(V, 0, V.L, 12.46, 12.5, 0.2, 0.65, 'metal', 0x77706a);
  for (const y of [y0 - 0.04, y1 - 0.04]) bloque(V, 0, V.L, y, y + 0.07, -0.06, 0.05, 'metal', 0x8b8781);
}

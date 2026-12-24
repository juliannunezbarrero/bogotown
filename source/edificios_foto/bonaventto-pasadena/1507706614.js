export const medidas = { ancho: 11.1, fondo: 22.5, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6dbb4, CREMA2 = 0xd9cda6, ZOCALO = 0x7a3b2c, TEJA = 0xa85f4a, TEJA2 = 0x96503e;
  const MADERA = 0xc58a3c, MADERA2 = 0x7d4f1e, ROJO = 0x5a2a20, GRIS = 0x8b8983, OSCURO = 0x2b2a28;
  const VID = 0x39424a;
  const F = 3.8;   // face of the set-back stretch of the street wall
  const L = 4.85;  // right face of the garage volume

  // ---------- garage volume and street wall ----------
  caja(0, L, 0, 2.95, 0.3, 6.2, 'liso', CREMA);
  caja(0, 0.3, 0, 2.95, 0, 0.3, 'liso', CREMA);
  caja(3.5, L, 0, 2.95, 0, 0.3, 'liso', CREMA);
  caja(0.3, 3.5, 2.7, 2.95, 0, 0.3, 'liso', CREMA);
  caja(L, 11, 0, 2.95, F, F + 0.25, 'liso', CREMA);
  caja(10.8, 11, 0, 2.95, F + 0.25, 6.2, 'liso', CREMA);
  caja(L, 10.8, 0, 0.1, F + 0.25, 6.2, 'concreto', GRIS);

  // red-brown plinth
  caja(3.5, L + 0.05, 0, 0.28, -0.05, 0, 'liso', ZOCALO);
  caja(L, L + 0.05, 0, 0.28, 0, F, 'liso', ZOCALO);
  caja(L + 0.05, 11, 0, 0.28, F - 0.05, F, 'liso', ZOCALO);
  caja(0, 0.3, 0, 0.28, -0.05, 0, 'liso', ZOCALO);
  caja(3.45, 4.1, 0, 0.2, -0.3, -0.05, 'ladrillo', 0x8a4a38);

  // ---------- wooden garage door with diagonal boards ----------
  caja(0.3, 3.5, 0.03, 2.7, 0.16, 0.3, 'liso', MADERA);
  const hoja = (a, b, s) => {
    const y0 = 0.1, y1 = 2.66, w = b - a, t = 0.022, z = 0.15;
    for (let c = y0 - w; c < y1 + w; c += 0.17) {
      // y = c + s * u, u measured from the left edge of the leaf
      let u0 = 0, u1 = w;
      if (s > 0) { u0 = Math.max(0, y0 - c); u1 = Math.min(w, y1 - t - c); }
      else { u0 = Math.max(0, c - y1 + t); u1 = Math.min(w, c - y0); }
      if (u1 - u0 < 0.04) continue;
      const ya = c + s * u0, yb = c + s * u1;
      cuad([a + u0, ya, z], [a + u1, yb, z], [a + u1, yb + t, z], [a + u0, ya + t, z], 'liso', MADERA2);
    }
    caja(a, a + 0.05, 0.05, 2.7, 0.12, 0.16, 'liso', 0xa06c2a);
    caja(b - 0.05, b, 0.05, 2.7, 0.12, 0.16, 'liso', 0xa06c2a);
    caja(a + 0.05, b - 0.05, 0.05, 0.12, 0.12, 0.16, 'liso', 0xa06c2a);
    caja(a + 0.05, b - 0.05, 2.63, 2.7, 0.12, 0.16, 'liso', 0xa06c2a);
  };
  hoja(0.3, 1.5, -1);
  hoja(1.5, 2.75, 1);
  hoja(2.75, 3.5, 1);
  caja(2.82, 2.87, 1.05, 1.25, 0.07, 0.12, 'metal', OSCURO);

  // ---------- clay tile coping ----------
  const tejas = (pt, a0, a1) => {
    const dE = 0.24, yE = 2.86, dR = -0.2, yR = 3.2, dB = -0.45, yB = 2.95;
    cuad(pt(a0, dE, yE), pt(a1, dE, yE), pt(a1, dR, yR), pt(a0, dR, yR), 'liso', TEJA2);
    cuad(pt(a0, dR, yR), pt(a1, dR, yR), pt(a1, dB, yB), pt(a0, dB, yB), 'liso', TEJA2);
    cuad(pt(a0, dE, yE), pt(a1, dE, yE), pt(a1, 0, yE), pt(a0, 0, yE), 'liso', 0x7c4436);
    for (const a of [a0, a1])
      cuad(pt(a, dE, yE), pt(a, dR, yR), pt(a, dB, yB), pt(a, 0, yE), 'liso', TEJA2);
    const n = Math.round((a1 - a0) / 0.23), w = (a1 - a0) / n;
    const cols = [0xb0654f, TEJA, 0x9f5844, 0xb56e57];
    for (let i = 0; i < n; i++) {
      const u = a0 + i * w;
      const prof = [[0.08, 0], [0.28, 0.06], [0.68, 0.06], [0.88, 0]];
      for (let k = 0; k < 2; k++) {
        const da = k ? 0.04 : dE, db = k ? dR : 0.02;
        const ya = yE + (dE - da) * 0.773 + (k ? 0.025 : 0);
        const yb = yE + (dE - db) * 0.773;
        const col = cols[(i * 3 + k * 2 + (i % 5)) % 4];
        for (let q = 0; q < 3; q++) {
          const A = prof[q], B = prof[q + 1];
          cuad(pt(u + A[0] * w, da, ya + A[1]), pt(u + B[0] * w, da, ya + B[1]),
               pt(u + B[0] * w, db, yb + B[1]), pt(u + A[0] * w, db, yb + A[1]), 'liso', col);
        }
        cuad(pt(u + 0.08 * w, da, ya), pt(u + 0.88 * w, da, ya),
             pt(u + 0.68 * w, da, ya + 0.06), pt(u + 0.28 * w, da, ya + 0.06), 'liso', 0x6e3a2e);
      }
    }
  };
  tejas((u, d, y) => [u, y, -d], 0, L);
  tejas((u, d, y) => [L + d, y, u], 0, F);
  tejas((u, d, y) => [u, y, F - d], L, 11);
  // ridge pieces
  caja(0, L, 3.17, 3.25, 0.13, 0.27, 'liso', TEJA);
  caja(L - 0.27, L - 0.13, 3.17, 3.25, 0.27, F, 'liso', TEJA);
  caja(L, 11, 3.17, 3.25, F + 0.13, F + 0.27, 'liso', TEJA);

  // ---------- ivy planters in the wall ----------
  const verdes = [0x2f4426, 0x3b5430, 0x263a20, 0x48613a, 0x34492b];
  const hiedra = (x0, x1, z, sem) => {
    caja(x0, x1, 1.72, 2.66, z - 0.05, z, 'liso', 0x232d1c);
    const nx = Math.round((x1 - x0) / 0.15), ny = 7;
    const w = (x1 - x0) / nx, h = 0.94 / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const r = (i * 37 + j * 61 + i * j * 17 + sem * 13) % 23;
      const d = 0.08 + r * 0.006;
      const baja = j === 0 ? (r % 7) * 0.035 : 0;
      const m = (r % 4) * 0.01;
      caja(x0 + i * w + m, x0 + (i + 1) * w - m * 0.5, 1.72 + j * h - baja, 1.72 + (j + 1) * h - m,
           z - d, z - 0.02, 'liso', verdes[(r + i + j) % 5]);
    }
  };
  hiedra(3.68, 4.75, 0, 1);
  hiedra(5.35, 7.95, F, 2);
  hiedra(8.35, 10.8, F, 3);

  // ---------- low sloping roof over the garage ----------
  inclinado(0, L, 3.0, 0.4, 3.62, 6.2, 'metal', 0x7b6658);
  for (let i = 0; i <= 12; i++) {
    const x = 0.03 + i * (L - 0.1) / 12;
    inclinado(x, x + 0.05, 3.025, 0.45, 3.645, 6.2, 'metal', 0x5f4c42);
  }
  for (const x of [0.01, L])
    cuad([x, 2.95, 0.4], [x, 2.95, 6.2], [x, 3.64, 6.2], [x, 3.02, 0.4], 'liso', 0x82432f);

  // ---------- main house (set back), with the rear side patio ----------
  const T = 4.3;
  caja(0, 11, 0, T, 6.2, 10.9, 'liso', CREMA);
  caja(0, 8.5, 0, T, 10.9, 14.8, 'liso', CREMA2);
  caja(0, 11, 0, T, 14.8, 22.4, 'liso', CREMA2);
  techo(0.15, 10.85, 6.2, 10.75, T + 0.02, 'concreto', GRIS);
  techo(0.15, 8.35, 10.75, 14.95, T + 0.02, 'concreto', GRIS);
  techo(0.15, 10.85, 14.95, 22.25, T + 0.02, 'concreto', GRIS);

  // deep front fascia, stepped down at the left
  caja(0, 3, 3.72, 4.52, 5.6, 6.2, 'liso', CREMA);
  caja(3, 11, 3.72, 4.75, 5.6, 6.2, 'liso', CREMA);
  caja(0, 3, 4.52, 4.57, 5.56, 6.2, 'liso', 0xc9bd98);
  caja(3, 11, 4.75, 4.8, 5.56, 6.2, 'liso', 0xc9bd98);
  caja(0, 11, 4.18, 4.2, 5.585, 5.6, 'liso', 0xcabf9a);

  // parapets
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, T, 4.6, z0, z1, 'liso', CREMA2);
    caja(x0, x1, 4.6, 4.64, z0, z1, 'liso', 0xb9af90);
  };
  pret(0, 0.15, 6.2, 22.25);
  pret(10.85, 11, 6.2, 10.75);
  pret(8.5, 11, 10.75, 10.9);
  pret(8.35, 8.5, 10.75, 14.95);
  pret(8.5, 11, 14.8, 14.95);
  pret(10.85, 11, 14.95, 22.25);
  pret(0, 11, 22.25, 22.4);

  // window strip under the fascia: dark red frames and diamond lattice
  const franja = (a0, a1, n) => {
    ventana('frente', a0, a1, 2.2, 3.66, 6.2, {vidrio: VID, marco: ROJO, grosor: 0.09, saliente: 0.08, nx: n, ny: 1});
    const w = (a1 - a0 - 0.18) / (n * 2), z = 6.14;
    for (let i = 0; i < n * 2; i++) for (let j = 0; j < 2; j++) {
      const x = a0 + 0.09 + i * w, y = 2.29 + j * 0.64, h = 0.64, t = 0.025;
      cuad([x, y, z], [x + w, y + h - t, z], [x + w, y + h, z], [x, y + t, z], 'metal', 0xa59a8c);
      cuad([x, y + h - t, z], [x + w, y, z], [x + w, y + t, z], [x, y + h, z], 'metal', 0xa59a8c);
    }
  };
  franja(5.15, 8.9, 5);
  franja(9.55, 10.75, 2);
  ventana('frente', 9.02, 9.45, 0.1, 2.15, 6.2, {vidrio: VID, marco: ROJO});

  // address plaque and floodlights
  caja(6.5, 6.86, 4.24, 4.44, 5.57, 5.6, 'liso', 0xa9682f);
  caja(6.53, 6.83, 4.33, 4.35, 5.56, 5.57, 'liso', 0xe6d3a0);
  for (const x of [3.8, 6.1, 9.7]) {
    caja(x, x + 0.16, 4.5, 4.61, 5.47, 5.6, 'metal', OSCURO);
    caja(x + 0.02, x + 0.14, 4.52, 4.59, 5.46, 5.47, 'liso', 0xd8d8d0);
  }
  for (const x of [5.0, 7.3]) caja(x, x + 0.2, 3.6, 3.72, 5.7, 5.9, 'metal', OSCURO);

  // raised rooftop block
  caja(3.9, 5.5, T, 5.7, 7.4, 9.2, 'liso', CREMA);
  caja(3.85, 5.55, 5.7, 5.78, 7.35, 9.25, 'liso', 0xcfc39c);

  // roof light at the back
  caja(3.2, 5.4, T, 4.65, 16.6, 19, 'liso', CREMA2);
  techo(3.3, 5.3, 16.7, 18.9, 4.67, 'vidrio', 0x6f8790);

  // leaning security-fence post on the street wall
  cuad([3.75, 3.15, 0.2], [3.81, 3.15, 0.2], [3.51, 4.3, 0.2], [3.45, 4.3, 0.2], 'metal', OSCURO);
  cuad([3.78, 3.15, 0.17], [3.78, 3.15, 0.23], [3.48, 4.3, 0.23], [3.48, 4.3, 0.17], 'metal', OSCURO);
  for (let i = 0; i < 5; i++) {
    const y = 3.4 + i * 0.2, x = 3.78 - (y - 3.15) * 0.261;
    caja(x - 0.06, x + 0.06, y - 0.025, y + 0.025, 0.15, 0.25, 'metal', 0x3a3532);
  }

  // ---------- rear facade and side patio (inferred) ----------
  ventana('fondo', 0.9, 2.9, 1.0, 2.6, 22.4, {vidrio: VID, marco: ROJO, nx: 3});
  ventana('fondo', 4.1, 6.5, 0.1, 2.6, 22.4, {vidrio: VID, marco: ROJO, nx: 4});
  ventana('fondo', 7.9, 9.9, 1.0, 2.6, 22.4, {vidrio: VID, marco: ROJO, nx: 3});
  ventana('der', 11.7, 14.0, 0.9, 2.6, 8.5, {vidrio: VID, marco: ROJO, nx: 3});
}

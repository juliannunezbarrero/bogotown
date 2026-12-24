export const medidas = { ancho: 9.4, fondo: 35.5, alto: 29 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.4, L = 35.5;
  const T = 7.9, D = 34;          // tower width and depth
  const g = 0.08;                 // inset of the grey walls behind the dark bands
  const BX = 2.6, BZ = 1.4;       // recessed corner balcony
  const N = 8, H = 3.0, HG = 2.35, Y0 = 3.65;
  const DARK = 0x34363c, DARK2 = 0x292b30, JOINT = 0x202226;
  const GREY = 0x9b9b9d, GREYJ = 0x8b8b8e, WHITE = 0xd9d9d6;
  const GLASS = 0x9fb0b8, GLASSD = 0x5d6b73, FRAME = 0xc3c6c8, RAIL = 0xb4c8c8;
  const yTop = Y0 + (N - 1) * H + HG; // 27.0
  const win = { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05 };

  // round porthole window
  function ojo(cara, c, y, p, r){
    const n = 12;
    const s = (cara === 'der' || cara === 'fondo') ? 1 : -1;
    const pt = (rad, k, off) => {
      const a = k / n * Math.PI * 2;
      const u = c + Math.cos(a) * rad, v = y + Math.sin(a) * rad, q = p + s * off;
      return (cara === 'frente' || cara === 'fondo') ? [u, v, q] : [q, v, u];
    };
    for (let k = 0; k < n; k += 2)
      cuad(pt(0, 0, 0.02), pt(r, k, 0.02), pt(r, k + 1, 0.02), pt(r, k + 2, 0.02), 'vidrio', GLASSD);
    for (let k = 0; k < n; k++)
      cuad(pt(r * 0.9, k, 0.035), pt(r * 1.08, k, 0.035), pt(r * 1.08, k + 1, 0.035), pt(r * 0.9, k + 1, 0.035), 'metal', 0x55585c);
  }

  // ---------- ground floor (recessed under the slab) ----------
  const GZ = 0.7;
  caja(0.4, W, 0, 3.0, GZ, L, 'liso', DARK);
  for (let y = 0.3; y < 2.9; y += 0.3) {
    pano('frente', 0.4, 3.85, y, y + 0.02, GZ - 0.01, 'liso', JOINT);
    pano('izq', GZ, L, y, y + 0.02, 0.39, 'liso', JOINT);
  }
  for (let i = 0; i < 4; i++)
    pano('frente', 1.1 + i * 0.7, 1.12 + i * 0.7, 0, 2.95, GZ - 0.01, 'liso', JOINT);
  aviso('frente', 0.65, 1.35, 2.6, 2.85, GZ - 0.03, 'Calle 97', { fondo: 0x1d2a26, tinta: 0xe8e8e8 });

  // garage gates: dark void, horizontal louvres and steel frames
  const G0 = 3.9, G1 = 9.2;
  pano('frente', G0, G1, 0, 2.95, GZ - 0.02, 'liso', 0x17181a);
  for (let y = 0.12; y < 2.9; y += 0.115)
    caja(G0, G1, y, y + 0.055, GZ - 0.09, GZ, 'metal', 0xb9bbbc);
  const posts = [3.9, 5.08, 6.26, 6.74, 7.96, 9.14];
  for (const x of posts) caja(x, x + 0.07, 0, 2.98, GZ - 0.13, GZ, 'metal', 0xa9acae);
  for (const y of [0.03, 2.3, 2.42, 2.92])
    caja(G0, G1, y, y + 0.06, GZ - 0.12, GZ, 'metal', 0xa9acae);
  for (let i = 0; i < 5; i++) {
    const a = posts[i], b = posts[i + 1];
    if (b - a < 0.8) continue;
    for (const f of [0.36, 0.7])
      pano('frente', a + (b - a) * f, a + (b - a) * f + 0.05, 0.08, 2.3, GZ - 0.1, 'metal', 0x9da0a2);
  }
  aviso('frente', 4.3, 4.68, 1.35, 1.68, GZ - 0.14, 'PUERTA AUTOMATICA', { fondo: 0xe8d23a, tinta: 0x1a1a1a });
  aviso('frente', 5.4, 5.8, 1.4, 1.65, GZ - 0.14, 'NO PARQUEAR', { fondo: 0xe9e9e6, tinta: 0x444444 });
  pano('frente', 5.04, 5.22, 2.5, 2.74, GZ - 0.14, 'liso', 0xe8d23a);

  // first slab over the whole lot, with its white lower edge
  caja(0, W, 3.0, Y0, 0, L, 'liso', DARK);
  caja(0, W, 2.95, 3.06, -0.04, 0.12, 'liso', WHITE);
  caja(0.02, W, 2.94, 3.0, 0.1, GZ + 0.05, 'liso', 0xb9b9b6);

  // ---------- side podium: high dark parapets around a terrace ----------
  caja(T, W, Y0, 5.2, 0, 0.25, 'liso', DARK);
  caja(W - 0.2, W, Y0, 5.2, 0.25, L, 'liso', DARK);
  caja(0, W - 0.2, Y0, 5.2, L - 0.2, L, 'liso', DARK);
  techo(T, W - 0.2, 0.25, L - 0.2, Y0 + 0.02, 'concreto', 0x85837f);
  caja(T, W, 5.2, 5.25, 0, 0.27, 'liso', 0x55575b);
  for (const y of [3.35, 3.72, 4.09, 4.46, 4.83])
    pano('frente', T, W, y, y + 0.02, -0.01, 'liso', JOINT);
  baranda('frente', T + 0.05, W - 0.1, 5.24, 0.14, { alto: 0.9, vidrio: RAIL, color: FRAME });
  baranda('der', 0.2, 10, 5.2, W - 0.1, { alto: 0.9, vidrio: RAIL, color: FRAME });

  // ---------- tower ----------
  for (let i = 0; i < N; i++) {
    const F = Y0 + i * H, C = F + HG;
    // grey walls
    caja(g, T - g, F, C, BZ, D - g, 'liso', GREY);
    caja(BX, T - g, F, C, 0.05, BZ, 'liso', GREY);
    // dark band above this storey (the last one is the roof crown)
    if (i < N - 1) caja(0, T, C, F + H, 0, D, 'liso', DARK);

    // front: panel joints
    pano('frente', BX, 5.28, F + 1.17, F + 1.185, 0.04, 'liso', GREYJ);
    pano('frente', 3.45, 3.465, F, C, 0.04, 'liso', GREYJ);
    pano('frente', 4.9, 4.915, F, C, 0.04, 'liso', GREYJ);
    // front: porthole and large window with narrow left casement
    ojo('frente', 4.2, F + 1.72, 0.05, 0.37);
    ventana('frente', 5.3, 5.72, F + 0.22, F + 0.88, 0.05, win);
    ventana('frente', 5.3, 5.72, F + 0.88, F + 2.31, 0.05, win);
    ventana('frente', 5.72, 6.87, F + 0.22, F + 2.31, 0.05, win);
    caja(5.25, 6.92, F + 0.15, F + 0.22, -0.02, 0.06, 'liso', 0xb5b5b4);

    // front-left corner balcony
    caja(g, 1.12, F, C, BZ - 0.06, BZ + 0.05, 'liso', DARK2);
    ventana('frente', 1.15, BX - 0.03, F + 0.04, F + 2.25, BZ, { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 3 });
    pano('frente', 0.03, BX, C - 0.01, C + 0.05, -0.01, 'liso', 0x6a6c70);
    baranda('frente', 0.06, BX, F, 0.07, { alto: 1.0, vidrio: RAIL, color: FRAME });
    baranda('izq', 0.08, BZ, F, 0.08, { alto: 1.0, vidrio: RAIL, color: FRAME });
    caja(0.09, 0.12, F, C, 0.8, BZ, 'vidrio', RAIL);

    // right side: portholes, projecting balconies, windows
    const xr = T - g;
    for (let k = 0; k < 4; k++) {
      const z = 3.5 + k * 8.5;
      ojo('der', z, F + 1.72, xr, 0.37);
      if (k < 3) {
        const b0 = z + 1.9, b1 = z + 4.7;
        ventana('der', b0 + 0.2, b1 - 0.2, F + 0.05, F + 2.28, xr, { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 3 });
        ventana('der', z + 5.2, z + 6.9, F + 0.22, F + 2.3, xr, { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2 });
        if (i > 0) {
          const xb = T + 1.1;
          caja(T - 0.1, xb, F - 0.45, F, b0, b1, 'liso', DARK);
          baranda('der', b0 + 0.03, b1 - 0.03, F, xb - 0.05, { alto: 1.0, vidrio: RAIL, color: FRAME });
          caja(T - 0.1, xb - 0.05, F, F + 1.0, b0 + 0.03, b0 + 0.06, 'vidrio', RAIL);
          caja(T - 0.1, xb - 0.05, F, F + 1.0, b1 - 0.06, b1 - 0.03, 'vidrio', RAIL);
        }
      } else {
        ventana('der', z + 1.6, z + 3.6, F + 0.22, F + 2.3, xr, { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2 });
      }
    }

    // left side (inferred): same rhythm, flush
    for (let k = 0; k < 3; k++) {
      const z = 4.0 + k * 10;
      ojo('izq', z, F + 1.72, g, 0.37);
      ventana('izq', z + 1.6, z + 4.0, F + 0.1, F + 2.3, g, { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 3 });
      if (k < 2)
        ventana('izq', z + 5.8, z + 7.6, F + 0.22, F + 2.3, g, { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2 });
    }

    // back (inferred)
    ventana('fondo', 1.2, 3.2, F + 0.22, F + 2.3, D - g, { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2 });
    ventana('fondo', 4.7, 6.7, F + 0.22, F + 2.3, D - g, { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2 });
  }

  // dark vertical strip on the right edge of the main facade
  caja(6.95, T, Y0, yTop, 0, 0.4, 'liso', DARK);
  for (let y = Y0 + 0.37; y < yTop; y += 0.37)
    pano('frente', 6.95, T, y, y + 0.02, -0.01, 'liso', JOINT);
  // cladding joint along each dark band
  for (let i = 0; i < N; i++)
    pano('frente', 0, 6.95, Y0 + i * H - 0.33, Y0 + i * H - 0.31, -0.01, 'liso', JOINT);

  // ---------- crown and flat roof ----------
  const R = 27.6, P = 28.3;
  caja(0, T, yTop, R, 0, D, 'liso', DARK);
  caja(0, T, R, P, 0, 0.2, 'liso', DARK);
  caja(0, T, R, P, D - 0.2, D, 'liso', DARK);
  caja(0, 0.2, R, P, 0.2, D - 0.2, 'liso', DARK);
  caja(T - 0.2, T, R, P, 0.2, D - 0.2, 'liso', DARK);
  for (const y of [27.4, 27.85])
    pano('frente', 0, T, y, y + 0.02, -0.01, 'liso', JOINT);
  techo(0.2, T - 0.2, 0.2, D - 0.2, R + 0.02, 'concreto', 0x8a8884);
  // stair and lift housing, set well back
  caja(2.6, 5.4, R, 29, 15, 20, 'liso', GREY);
  pano('frente', 3.5, 4.4, R + 0.03, 28.9, 14.98, 'metal', 0x55585c);
  caja(3.0, 4.6, R, 28.2, 25, 26.6, 'metal', 0x9a9c9e);
}

export const medidas = { ancho: 17.1, fondo: 33.8, alto: 45.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.15, MID = W / 2;
  const G = 3.4, F = 2.5, N = 15, H = G + F * N;
  const GRIS = 0x5f646c, GRISOSC = 0x4b4e55, TAUPE = 0x85725f, NARANJA = 0x9a6644;
  const LADR = 0xa8683f, AMAR = 0xc9962c, BASE = 0x7d8084, LOSA = 0x6f6a64;
  const VID = 0x8f9ca4, VID2 = 0xb3babb, MARCO = 0xc9cccd, RIEL = 0xa9adb0, BLANCO = 0xd6d3cc;

  // helpers mirrored about the long axis (s=0 left side, s=1 right side)
  const bx = (s, x0, x1, y0, y1, z0, z1, m, c) =>
    s ? caja(W - x1, W - x0, y0, y1, z0, z1, m, c) : caja(x0, x1, y0, y1, z0, z1, m, c);
  const px = (s, x) => s ? W - x : x;
  const lado = s => s ? 'der' : 'izq';
  const panoX = (s, cara, x0, x1, y0, y1, p, m, c) =>
    s ? pano(cara, W - x1, W - x0, y0, y1, p, m, c) : pano(cara, x0, x1, y0, y1, p, m, c);

  // ---------- ground floor ----------
  caja(0.6, W - 0.6, 0, G, 2.6, 14.2, 'concreto', BASE);
  caja(1.7, W - 1.7, 0, G, 14.2, 19.6, 'concreto', BASE);
  caja(0.42, W - 0.42, 0, G, 19.6, 31.4, 'concreto', BASE);

  for (let s = 0; s < 2; s++) {
    const MURO = s ? TAUPE : NARANJA;
    const c = lado(s);

    // ---------- volumes of the long facades ----------
    const segs = [
      [6.6, 11.2, 1.7, MURO, 'liso'],
      [11.2, 14.2, 0.75, MURO, 'liso'],
      [19.6, 22.6, 0.75, MURO, 'liso'],
      [22.6, 27.2, 1.7, MURO, 'liso'],
      [27.2, 31.4, 0.42, GRIS, 'liso']
    ];
    for (const [z0, z1, x, col, mat] of segs) {
      bx(s, x, MID, G, H + 0.15, z0, z1, mat, col);
      bx(s, x, x + 0.18, H + 0.15, H + 0.8, z0, z1, mat, col);
    }
    // recessed, slightly taller central bay
    bx(s, 1.7, MID, G, H + 1.6, 14.2, 19.6, 'liso', GRIS);
    // front corner: grey block and projecting taupe block
    bx(s, 0.42, 4.2, G, H + 0.15, 2.6, 6.6, 'liso', GRIS);
    bx(s, 0.42, 0.6, H + 0.15, H + 0.9, 2.6, 6.6, 'liso', GRIS);
    bx(s, 0.6, 4.2, H + 0.15, H + 0.9, 2.6, 2.78, 'liso', GRIS);
    bx(s, 4.2, 6.7, 0, G, 0.75, 2.6, 'concreto', BASE);
    bx(s, 4.2, 6.7, G, H + 0.9, 0.7, 6.6, 'liso', TAUPE);
    // back
    bx(s, 4.2, MID, 0, G, 31.4, 33.5, 'concreto', BASE);
    bx(s, 4.2, MID, G, H + 0.8, 31.4, 33.55, 'liso', TAUPE);
    bx(s, 0.6, 4.2, H + 0.15, H + 0.8, 31.22, 31.4, 'liso', GRIS);

    // ---------- grey bays: brick strips and wide windows ----------
    const bays = [[3.3, 6.1, 0.36], [15.4, 18.4, 1.64], [27.8, 30.6, 0.36]];
    for (const [z0, z1, x] of bays) {
      bx(s, x, x + 0.1, G + 0.1, H - 0.1, z0, z1, 'ladrillo', LADR);
      for (let k = 0; k < N; k++) {
        const y = G + k * F;
        ventana(c, z0, z1, y + 0.95, y + 2.32, px(s, x),
          { vidrio: (k * 3 + s) % 4 === 0 ? VID2 : VID, marco: MARCO, nx: 2 });
        const q = (z1 - z0) / 4;
        pano(c, z0 + q - 0.03, z0 + q + 0.03, y + 0.98, y + 2.29, px(s, x - 0.03), 'metal', MARCO);
        pano(c, z1 - q - 0.03, z1 - q + 0.03, y + 0.98, y + 2.29, px(s, x - 0.03), 'metal', MARCO);
      }
    }

    // ---------- single small windows ----------
    for (const zc of [12.7, 21.1]) {
      for (let k = 0; k < N; k++) {
        const y = G + k * F;
        ventana(c, zc - 0.62, zc + 0.62, y + 0.95, y + 2.2, px(s, 0.75),
          { vidrio: k % 3 === 1 ? VID2 : VID, marco: MARCO });
      }
    }

    // ---------- double balcony bays ----------
    for (const z0 of [6.6, 22.6]) {
      const z1 = z0 + 4.6, zc = z0 + 2.3;
      // ground floor strip closes the bay; central pier with white duct
      bx(s, 0.8, 1.75, G, H + 0.3, zc - 0.2, zc + 0.2, 'liso', MURO);
      bx(s, 0.72, 0.82, G, H + 0.3, zc - 0.09, zc + 0.09, 'liso', BLANCO);
      bx(s, 0.62, 1.75, H - 0.05, H + 0.3, z0, z1, 'liso', MURO);
      for (let k = 0; k < N; k++) {
        const y = G + k * F;
        bx(s, 0.62, 1.72, y - 0.08, y + 0.1, z0, z1, 'concreto', LOSA);
        for (let j = 0; j < 2; j++) {
          const a0 = j ? zc + 0.2 : z0, a1 = j ? z1 : zc - 0.2;
          const g = (k + j) % 3 === 0 ? VID2 : VID;
          pano(c, a0 + 0.2, a1 - 0.2, y + 0.1, y + 2.15, px(s, 1.67), 'vidrio', g);
          const m = (a0 + a1) / 2;
          pano(c, m - 0.04, m + 0.04, y + 0.1, y + 2.15, px(s, 1.64), 'metal', MARCO);
          bx(s, 0.64, 0.7, y + 1.0, y + 1.06, a0, a1, 'metal', RIEL);
          pano(c, a0, a1, y + 0.7, y + 0.75, px(s, 0.66), 'metal', RIEL);
          pano(c, a0, a1, y + 0.4, y + 0.45, px(s, 0.66), 'metal', RIEL);
          pano(c, m - 0.03, m + 0.03, y + 0.1, y + 1.02, px(s, 0.66), 'metal', RIEL);
        }
      }
      // yellow frames: two storeys at mid-height, five at the top
      for (const [k0, k1] of [[4, 6], [10, 15]]) {
        const y0 = G + k0 * F - 0.12, y1 = G + k1 * F + (k1 === N ? 0.3 : -0.12);
        bx(s, 0.5, 0.8, y0, y1, z0, z0 + 0.2, 'liso', AMAR);
        bx(s, 0.5, 0.8, y0, y1, z1 - 0.2, z1, 'liso', AMAR);
        bx(s, 0.5, 0.8, y0, y0 + 0.22, z0 + 0.2, z1 - 0.2, 'liso', AMAR);
        bx(s, 0.5, 0.8, y1 - 0.22, y1, z0 + 0.2, z1 - 0.2, 'liso', AMAR);
      }
    }

    // ---------- corner balconies, front and back ----------
    for (let b = 0; b < 2; b++) {
      const cf = b ? 'fondo' : 'frente';
      const wall = b ? 31.4 : 2.6, out = b ? 32.85 : 1.1, d = b ? 1 : -1;
      const za = Math.min(wall, out), zb = Math.max(wall, out);
      for (let k = 0; k < N; k++) {
        const y = G + k * F;
        bx(s, 2.55, 4.2, y - 0.1, y + 0.1, za, zb, 'concreto', GRISOSC);
        panoX(s, cf, 2.75, 4.1, y + 0.1, y + 2.2, wall + d * 0.03, 'vidrio', k % 3 ? VID : VID2);
        panoX(s, cf, 3.39, 3.46, y + 0.1, y + 2.2, wall + d * 0.06, 'metal', MARCO);
        const r0 = b ? out - 0.07 : out + 0.01;
        bx(s, 2.55, 4.2, y + 1.0, y + 1.06, r0, r0 + 0.06, 'metal', RIEL);
        const rp = out - d * 0.03;
        panoX(s, cf, 2.55, 4.2, y + 0.7, y + 0.75, rp, 'metal', RIEL);
        panoX(s, cf, 2.55, 4.2, y + 0.4, y + 0.45, rp, 'metal', RIEL);
        panoX(s, cf, 2.55, 2.61, y + 0.1, y + 1.02, rp, 'metal', RIEL);
        pano(c, za, zb, y + 1.0, y + 1.06, px(s, 2.57), 'metal', RIEL);
        pano(c, za, zb, y + 0.55, y + 0.6, px(s, 2.57), 'metal', RIEL);
      }
    }

    // narrow slit windows on the taupe front and back walls
    for (let k = 0; k < N; k++) {
      const y = G + k * F;
      panoX(s, 'frente', 5.1, 5.4, y + 1.0, y + 2.1, 0.67, 'vidrio', 0x59636a);
      panoX(s, 'fondo', 5.1, 5.4, y + 1.0, y + 2.1, 33.58, 'vidrio', 0x59636a);
    }
  }

  // ---------- deep central recess of the front ----------
  caja(6.7, W - 6.7, G, H + 0.5, 4.65, 6.6, 'liso', 0x65584c);
  caja(6.7, W - 6.7, 0, G, 2.6, 4.65, 'concreto', BASE);
  for (let k = 1; k < N; k++) {
    const y = G + k * F;
    pano('frente', 7.9, 9.25, y + 1.0, y + 2.1, 4.62, 'vidrio', 0x6f7b82);
  }
  ventana('frente', 7.3, 9.85, 0.05, 2.5, 2.6, { vidrio: 0x66737a, marco: 0x33363a, nx: 3 });
  caja(7.0, 10.15, 2.65, 2.85, 1.5, 2.65, 'concreto', GRISOSC);

  // ---------- shopfronts on the left side ----------
  aviso('izq', 20.2, 25.0, 2.6, 3.3, 0.36, 'DROGUERÍA UNIDOSFARMA', { fondo: 0x1f4391, tinta: 0xffffff });
  aviso('izq', 26.8, 30.4, 2.6, 3.3, 0.36, 'CIGARRERÍA', { fondo: 0x2b2d31, tinta: 0xf0f0f0 });
  ventana('izq', 20.4, 22.9, 0.5, 2.45, 0.42, { vidrio: 0x76838a, marco: BLANCO, nx: 5, ny: 3 });
  ventana('izq', 23.3, 24.7, 0.05, 2.45, 0.42, { vidrio: 0x3e474d, marco: AMAR });
  ventana('izq', 27.0, 28.9, 0.5, 2.45, 0.42, { vidrio: 0x76838a, marco: BLANCO, nx: 4, ny: 3 });
  ventana('izq', 29.2, 30.3, 0.05, 2.45, 0.42, { vidrio: 0x3e474d, marco: 0x33363a });

  // ---------- roof ----------
  techo(1.0, W - 1.0, 6.7, 14.1, H + 0.18, 'concreto', 0x85827c);
  techo(1.0, W - 1.0, 19.7, 31.1, H + 0.18, 'concreto', 0x85827c);
  // lift and stair core
  caja(5.2, W - 5.2, H + 1.6, 44.0, 14.8, 19.2, 'liso', GRISOSC);
  caja(5.0, W - 5.0, 44.0, 44.15, 14.6, 19.4, 'concreto', 0x74767a);

  // curved vault above the front block
  const vx0 = 4.4, vx1 = W - 4.4, vy = H + 0.1, n = 8, vz0 = 4.7, vz1 = 10.5;
  const pt = i => {
    const t = i / n;
    return [vx0 + (vx1 - vx0) * t, vy + 0.8 + 1.5 * Math.sin(Math.PI * t)];
  };
  for (let i = 0; i < n; i++) {
    const [xa, ya] = pt(i), [xb, yb] = pt(i + 1);
    cuad([xa, ya, vz0], [xb, yb, vz0], [xb, yb, vz1], [xa, ya, vz1], 'metal', 0x9a9c9c);
    cuad([xa, vy, vz0], [xb, vy, vz0], [xb, yb, vz0], [xa, ya, vz0], 'liso', TAUPE);
    cuad([xa, vy, vz1], [xb, vy, vz1], [xb, yb, vz1], [xa, ya, vz1], 'liso', TAUPE);
  }
  pano('izq', vz0, vz1, vy, vy + 0.8, vx0, 'liso', TAUPE);
  pano('der', vz0, vz1, vy, vy + 0.8, vx1, 'liso', TAUPE);

  // rooftop antenna
  caja(6.0, 6.07, 44.1, 45.6, 17.0, 17.07, 'metal', 0x8b8e90);
  caja(5.4, 6.7, 45.3, 45.36, 17.0, 17.07, 'metal', 0x8b8e90);
}

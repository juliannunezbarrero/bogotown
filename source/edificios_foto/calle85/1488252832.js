export const medidas = { ancho: 14.3, fondo: 16.3, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xbdb4a3, BANDA = 0xa39a8a, LADRILLO = 0xb87352, BLANCO = 0xe4e2dc;
  const VIDRIO = 0x39444b, MARCO = 0xd8d6cf, OSCURO = 0x2a2c30, ACERO = 0x8d9194;
  const H = 12.1;
  const pisos = [3.4, 6.3, 9.2];

  // ---- helpers for oblique walls (the lot is not rectangular) ----
  const muro = (A, B) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    return { L, pt: (s, y, o) => [A[0] + dx * s + dz * o, y, A[1] + dz * s - dx * o] };
  };
  const plano = (w, s0, s1, y0, y1, o, mat, col) =>
    cuad(w.pt(s1, y0, o), w.pt(s0, y0, o), w.pt(s0, y1, o), w.pt(s1, y1, o), mat, col);
  const bloque = (w, s0, s1, y0, y1, o, mat, col, o0 = 0) => {
    plano(w, s0, s1, y0, y1, o, mat, col);
    cuad(w.pt(s0, y1, o0), w.pt(s1, y1, o0), w.pt(s1, y1, o), w.pt(s0, y1, o), mat, col);
    cuad(w.pt(s0, y0, o0), w.pt(s1, y0, o0), w.pt(s1, y0, o), w.pt(s0, y0, o), mat, col);
    cuad(w.pt(s0, y0, o0), w.pt(s0, y0, o), w.pt(s0, y1, o), w.pt(s0, y1, o0), mat, col);
    cuad(w.pt(s1, y0, o0), w.pt(s1, y0, o), w.pt(s1, y1, o), w.pt(s1, y1, o0), mat, col);
  };
  const ventObl = (w, s0, s1, y0, y1, nx) => {
    bloque(w, s0, s1, y0, y1, 0.07, 'metal', MARCO);
    plano(w, s0 + 0.07, s1 - 0.07, y0 + 0.07, y1 - 0.07, 0.085, 'vidrio', VIDRIO);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      plano(w, s - 0.025, s + 0.025, y0, y1, 0.1, 'metal', MARCO);
    }
    const ym = y0 + (y1 - y0) * 0.68;
    plano(w, s0, s1, ym - 0.025, ym + 0.025, 0.1, 'metal', MARCO);
  };

  const FI = [0.05, 0], FD = [13.93, 0], TD = [9.15, 15.58], TI = [0.65, 13.6];
  const der = muro(FD, TD), fondo = muro(TD, TI), izq = muro(TI, FI);

  // ---- massing ----
  caja(0.7, 9.0, 0, H - 0.05, 0.7, 13.4, 'concreto', BEIGE);
  // recessed ground floor
  pano('frente', 0.08, 13.74, 0, 3.4, 0.6, 'concreto', 0x9a9286);
  plano(der, 0.63, der.L, 0, 3.4, 0, 'concreto', BEIGE);
  plano(fondo, 0, fondo.L, 0, H, 0, 'concreto', BEIGE);
  plano(izq, 0, izq.L - 0.6, 0, 3.4, 0, 'concreto', BEIGE);
  // upper floors
  pano('frente', 0.05, 13.93, 3.4, H, 0, 'concreto', BEIGE);
  plano(der, 0, der.L, 3.4, H, 0, 'concreto', BEIGE);
  plano(izq, 0, izq.L, 3.4, H, 0, 'concreto', BEIGE);
  cuad([0.05, 3.4, 0], [13.93, 3.4, 0], [13.74, 3.4, 0.62], [0.08, 3.4, 0.62], 'concreto', BANDA);
  // terrace
  cuad([0.05, H, 0], [0.65, H, 13.6], [9.15, H, 15.58], [13.93, H, 0], 'concreto', 0x8f8b84);

  // ---- main facade ----
  caja(3.7, 13.93, 3.4, H - 0.2, -0.04, 0, 'ladrillo', LADRILLO);
  const vanos = [[0.45, 3.4], [4.9, 7.9], [9.3, 12.5]];
  for (const f of pisos) {
    caja(0.05, 13.95, f - 0.17, f + 0.18, -0.14, 0.02, 'concreto', BANDA);
    vanos.forEach(([a, b]) => {
      caja(a - 0.12, b + 0.12, f + 0.55, f + 0.98, -0.38, 0, 'concreto', 0xc2b9a8);
      caja(a - 0.1, b + 0.1, f + 2.55, f + 2.68, -0.16, 0, 'concreto', BANDA);
      ventana('frente', a, b, f + 1.02, f + 2.55, -0.05,
        { vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 2, grosor: 0.07 });
    });
  }
  // vertical edges of the concrete bay
  caja(0.05, 0.27, 3.4, H, -0.12, 0.02, 'concreto', BANDA);
  caja(3.58, 3.8, 3.4, H, -0.12, 0.02, 'concreto', BANDA);
  // cornice
  caja(0.05, 14.0, H - 0.2, H + 0.2, -0.28, 0.2, 'concreto', BANDA);

  // ---- ground floor ----
  for (const x of [0.08, 3.5, 6.95, 10.3, 13.35]) {
    caja(x, x + 0.36, 0, 3.4, 0.02, 0.62, 'concreto', BEIGE);
  }
  caja(0.44, 13.4, 0, 0.12, 0.45, 0.62, 'concreto', 0x77736c);
  ventana('frente', 0.6, 1.75, 0.12, 2.6, 0.6, { vidrio: 0x2c3236, marco: 0x4a4038, nx: 2 });
  ventana('frente', 1.9, 3.4, 0.7, 2.6, 0.6, { vidrio: VIDRIO, marco: 0x55524c, nx: 2 });
  ventana('frente', 4.0, 6.85, 0.12, 2.8, 0.6, { vidrio: VIDRIO, marco: 0x4a4a4a, nx: 4, ny: 2 });
  ventana('frente', 7.45, 10.2, 0.12, 2.8, 0.6, { vidrio: VIDRIO, marco: 0x4a4a4a, nx: 4, ny: 2 });
  ventana('frente', 10.8, 13.25, 0.12, 2.8, 0.6, { vidrio: VIDRIO, marco: 0x4a4a4a, nx: 3, ny: 2 });
  // white awning
  inclinado(3.6, 13.9, 2.5, -1.4, 3.22, 0, 'liso', 0xdedcd5);
  caja(3.6, 13.9, 2.24, 2.5, -1.42, -1.38, 'liso', 0xcfccc4);
  for (let i = 0; i <= 6; i++) {
    const x = 3.62 + i * 1.7;
    caja(x, x + 0.05, 2.42, 2.48, -1.4, 0.05, 'metal', ACERO);
  }
  // small slab over the left entrance
  caja(0.1, 3.5, 2.85, 3.02, -0.7, 0.6, 'concreto', 0xc9c3b6);

  // ---- right side ----
  bloque(der, 0, 5.0, 3.4, H - 0.2, 0.04, 'ladrillo', LADRILLO);
  for (const f of pisos) {
    bloque(der, 0, der.L, f - 0.17, f + 0.18, 0.14, 'concreto', BANDA);
    for (const [a, b] of [[5.6, 8.5], [9.1, 12.0], [12.6, 15.5]]) {
      bloque(der, a - 0.1, b + 0.1, f + 0.5, f + 0.98, 0.3, 'concreto', 0xc2b9a8);
      ventObl(der, a, b, f + 1.02, f + 2.55, 4);
    }
  }
  bloque(der, 0, der.L, H - 0.2, H + 0.2, 0.25, 'concreto', BANDA);
  ventObl(der, 1.2, 4.6, 0.5, 2.7, 4);
  ventObl(der, 6.0, 8.6, 0.9, 2.7, 3);
  bloque(der, 10, 12.6, 0, 2.6, 0.05, 'metal', 0x6d706f);

  // ---- back ----
  for (const f of pisos) {
    bloque(fondo, 0, fondo.L, f - 0.12, f + 0.12, 0.06, 'concreto', BANDA);
    for (const [a, b] of [[0.8, 2.8], [3.4, 5.4], [6.0, 8.0]]) ventObl(fondo, a, b, f + 1.1, f + 2.4, 3);
  }
  bloque(fondo, 3.6, 4.7, 0, 2.3, 0.05, 'metal', 0x5b5d5e);
  // low parapets, back and party wall
  bloque(fondo, 0, fondo.L, H - 0.1, H + 0.9, 0.05, 'concreto', BEIGE, -0.12);
  plano(fondo, 0, fondo.L, H, H + 0.9, -0.12, 'concreto', BEIGE);
  bloque(izq, 0, izq.L, H - 0.1, H + 0.6, 0, 'concreto', BEIGE, -0.15);
  plano(izq, 0, izq.L, H, H + 0.6, -0.15, 'concreto', BEIGE);

  // ---- dark terrace fence ----
  baranda('frente', 3.4, 13.9, H + 0.2, 0.05, { alto: 1.15, color: OSCURO, cada: 0.18 });
  bloque(der, 0, der.L, H + 0.3, H + 0.38, 0.05, 'metal', OSCURO);
  bloque(der, 0, der.L, H + 1.15, H + 1.23, 0.05, 'metal', OSCURO);
  for (let s = 0.05; s < der.L - 0.1; s += 0.2) {
    plano(der, s, s + 0.09, H + 0.18, H + 1.35, 0.03, 'metal', OSCURO);
  }

  // ---- white penthouse, set back ----
  caja(3.2, 9.9, H, 14.3, 2.5, 11.5, 'liso', BLANCO);
  caja(3.0, 10.25, 14.3, 14.52, 1.8, 11.8, 'liso', 0xf0eeea);
  ventana('frente', 3.8, 6.4, 12.5, 14.0, 2.5, { vidrio: VIDRIO, marco: MARCO, nx: 4 });
  ventana('frente', 7.0, 9.5, 12.2, 14.0, 2.5, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  ventana('der', 3.4, 6.2, 12.6, 14.0, 9.9, { vidrio: VIDRIO, marco: MARCO, nx: 4 });
  ventana('der', 7.4, 10.4, 12.6, 14.0, 9.9, { vidrio: VIDRIO, marco: MARCO, nx: 4 });
  // left stair tower
  caja(0.6, 3.3, H, 15.1, 0.3, 4.8, 'liso', BLANCO);
  caja(0.45, 3.45, 15.1, 15.3, 0.12, 5.0, 'liso', 0xcfccc5);
  ventana('frente', 1.0, 2.8, 13.3, 14.6, 0.3, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  ventana('der', 1.0, 2.1, 12.9, 14.2, 3.3, { vidrio: VIDRIO, marco: MARCO, nx: 2 });

  // painted mural box with water tanks
  caja(3.9, 6.3, 14.52, 15.7, 3.0, 5.2, 'liso', 0xa98fae);
  const mural = [0x6d4a7c, 0xd6a3b4, 0x5f86a8, 0xe3d9df, 0x8a5a8c, 0xc77f98];
  for (let i = 0; i < 6; i++) {
    const a = 3.95 + i * 0.39;
    cuad([a, 14.6, 2.98], [a + 0.3, 14.6, 2.98], [a + 0.38, 15.6, 2.98], [a + 0.1, 15.6, 2.98], 'liso', mural[i]);
    const z = 3.05 + i * 0.35;
    cuad([6.32, 14.6, z], [6.32, 14.6, z + 0.26], [6.32, 15.6, z + 0.33], [6.32, 15.6, z + 0.08], 'liso', mural[5 - i]);
  }
  for (const cx of [4.5, 5.7]) {
    const r = 0.5, cz = 3.8, n = 10;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      cuad([ax, 15.68, az], [bx, 15.68, bz], [bx, 16.4, bz], [ax, 16.4, az], 'liso', 0x25282a);
      cuad([ax, 16.4, az], [bx, 16.4, bz],
        [cx + (bx - cx) * 0.3, 16.6, cz + (bz - cz) * 0.3],
        [cx + (ax - cx) * 0.3, 16.6, cz + (az - cz) * 0.3], 'liso', 0x303336);
    }
    techo(cx - 0.15, cx + 0.15, cz - 0.15, cz + 0.15, 16.6, 'liso', 0x303336);
  }

  // ---- large billboard, turned towards the avenue ----
  const v = muro([0.9, 6.7], [8.7, 3.3]);
  bloque(v, 0, v.L, 17.0, 20.45, 0.15, 'metal', 0x53575a, -0.2);
  plano(v, 0, v.L, 17.0, 20.45, -0.2, 'metal', 0x4a4e51);
  plano(v, 0.1, v.L - 0.1, 17.1, 20.35, 0.17, 'liso', 0x3b3f44);
  // horizontal beams and catwalk
  bloque(v, 0, v.L, 16.9, 17.02, 0.2, 'metal', ACERO, -0.9);
  bloque(v, 0, v.L, 16.1, 16.2, 0.05, 'metal', ACERO, -0.05);
  bloque(v, 0, v.L, 16.1, 16.2, -0.75, 'metal', ACERO, -0.85);
  bloque(v, 0, v.L, 16.55, 16.62, 0.7, 'metal', ACERO, 0);
  // posts, struts and lattice
  for (let i = 0; i < 5; i++) {
    const s = 0.5 + i * (v.L - 1) / 4;
    for (const o of [0, -0.8]) {
      const p = v.pt(s, 0, o);
      caja(p[0] - 0.07, p[0] + 0.07, H, 17.0, p[2] - 0.07, p[2] + 0.07, 'metal', ACERO);
    }
    cuad(v.pt(s - 0.04, 16.95, -0.8), v.pt(s + 0.04, 16.95, -0.8),
      v.pt(s + 0.04, 19.8, -0.19), v.pt(s - 0.04, 19.8, -0.19), 'metal', ACERO);
    bloque(v, s - 0.04, s + 0.04, 17.0, 20.3, -0.28, 'metal', ACERO, -0.2);
  }
  const nd = 10;
  for (let i = 0; i < nd; i++) {
    const a = v.L * i / nd, b = v.L * (i + 1) / nd;
    const ya = i % 2 ? 16.92 : 16.14, yb = i % 2 ? 16.14 : 16.92;
    for (const o of [0, -0.8]) {
      cuad(v.pt(a, ya, o), v.pt(b, yb, o), v.pt(b, yb + 0.07, o), v.pt(a, ya + 0.07, o), 'metal', ACERO);
    }
  }

  // roof antenna
  caja(9.35, 9.41, 14.5, 17.2, 3.0, 3.06, 'metal', ACERO);
  caja(8.9, 9.86, 16.9, 16.94, 3.01, 3.05, 'metal', ACERO);
  caja(9.05, 9.71, 16.5, 16.54, 3.01, 3.05, 'metal', ACERO);
}

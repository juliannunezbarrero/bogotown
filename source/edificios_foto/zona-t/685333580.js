export const medidas = { ancho: 28.1, fondo: 40.6, alto: 41 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x25292d, VID = 0x35404a, VID2 = 0x20272d, PLATA = 0xc3c7ca, LAMA = 0xa3a8ac;
  const PIEDRA = 0x777a7d, JUNTA = 0x55585b, BLANCO = 0xdcdddb, NEGRO = 0x1d1e20, GRIS = 0x92959a;
  const H = 3.5, Y0 = 3.1, TOP = 38.85;

  // Local frame of a facade: s along the wall, o outwards, y up
  const marco = (ox, oz, dx, dz, nx, nz) => (s, o, y) => [ox + dx * s + nx * o, y, oz + dz * s + nz * o];
  const DX = 0.7043, DZ = 0.7099;
  const T0 = [15.324, 1.343];
  const fO = marco(T0[0], T0[1], DX, DZ, DZ, -DX);
  const T1 = fO(13.9, 0, 0), T2 = fO(0, -3.2, 0);
  const XR = T1[0], ZR = T1[2], ZB = 33.6;

  const barra = (f, s0, s1, o0, o1, y0, y1, m, c) => {
    cuad(f(s0, o1, y0), f(s1, o1, y0), f(s1, o1, y1), f(s0, o1, y1), m, c);
    cuad(f(s0, o0, y0), f(s1, o0, y0), f(s1, o0, y1), f(s0, o0, y1), m, c);
    cuad(f(s0, o0, y0), f(s0, o1, y0), f(s0, o1, y1), f(s0, o0, y1), m, c);
    cuad(f(s1, o0, y0), f(s1, o1, y0), f(s1, o1, y1), f(s1, o0, y1), m, c);
    cuad(f(s0, o0, y1), f(s1, o0, y1), f(s1, o1, y1), f(s0, o1, y1), m, c);
    cuad(f(s0, o0, y0), f(s1, o0, y0), f(s1, o1, y0), f(s0, o1, y0), m, c);
  };
  // Horizontal profile with mitred corners
  const banda = (F, o, y0, y1, c, tapa) => {
    const f = F.f, a = -F.e0 * o, b = F.L + F.e1 * o;
    cuad(f(a, o, y0), f(b, o, y0), f(b, o, y1), f(a, o, y1), 'metal', c);
    cuad(f(0, 0, y0), f(F.L, 0, y0), f(b, o, y0), f(a, o, y0), 'metal', c);
    if (tapa) cuad(f(0, 0, y1), f(F.L, 0, y1), f(b, o, y1), f(a, o, y1), 'metal', c);
  };
  const lamas = (F, y) => {
    for (let i = 0; i < 4; i++) banda(F, 0.27, y + 0.02 + i * 0.16, y + 0.12 + i * 0.16, LAMA, false);
    banda(F, 0.32, y + 0.66, y + 0.75, PLATA, true);
  };
  // Projecting louvred sunshade
  const parasol = (F, y, s0, s1, e0, e1, n) => {
    const f = F.f, D = F.dep;
    for (let i = 0; i < 5; i++) {
      const o = 0.12 + i * (D - 0.2) / 5, q = o + 0.075;
      cuad(f(s0 - e0 * o, o, y), f(s1 + e1 * o, o, y), f(s1 + e1 * q, q, y + 0.04), f(s0 - e0 * q, q, y + 0.04), 'metal', LAMA);
    }
    cuad(f(s0 - e0 * D, D, y - 0.03), f(s1 + e1 * D, D, y - 0.03), f(s1 + e1 * D, D, y + 0.09), f(s0 - e0 * D, D, y + 0.09), 'metal', PLATA);
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      const k = i === 0 ? -e0 : (i === n ? e1 : 0);
      cuad(f(s, 0, y - 0.12), f(s + k * D, D, y - 0.03), f(s + k * D, D, y + 0.07), f(s, 0, y + 0.07), 'metal', 0x7d8286);
    }
  };

  // ---------- VOLUMES ----------
  caja(0.9, 10.3, Y0, TOP, 1.1, ZB, 'liso', OSC);
  caja(2.2, 10.3, 0, Y0, 2.3, ZB, 'liso', GRIS);
  caja(10.3, 13.2, 0, 40.3, 2.9, 14, 'concreto', PIEDRA);
  caja(10.3, XR, 0, 6.6, ZR, ZB, 'concreto', PIEDRA);
  caja(10.3, XR, 6.6, TOP, ZR, ZB, 'liso', OSC);
  cuad([T2[0], 6.1, T2[2]], [T0[0], 6.1, T0[1]], [T0[0], TOP, T0[1]], [T2[0], TOP, T2[2]], 'liso', OSC);
  cuad([T0[0], 6.1, T0[1]], [XR, 6.1, ZR], [XR, TOP, ZR], [T0[0], TOP, T0[1]], 'liso', OSC);
  cuad([T2[0], TOP, T2[2]], [T0[0], TOP, T0[1]], [XR, TOP, ZR], [T2[0], TOP, ZR], 'concreto', 0x8b8d8e);
  // low rear and right-hand volumes
  caja(24.5, 27.9, 0, 4.6, 13.2, 34.4, 'concreto', PIEDRA);
  caja(12.6, 25, 0, 4.2, ZB, 40.4, 'concreto', 0x8a8c8e);

  // stone joints on the core
  for (let y = 1.2; y < 40; y += 1.2) pano('frente', 10.3, 13.2, y, y + 0.04, 2.885, 'liso', JUNTA);

  // ---------- TOWER FACADES ----------
  const frente = { f: marco(0.9, 1.1, 1, 0, 0, -1), L: 9.4, e0: 1, e1: 1, dep: 0.7, n: 5, k0: 0 };
  const canto = { f: marco(10.3, 1.1, 0, 1, 1, 0), L: 1.8, e0: 1, e1: 0, dep: 0.7, n: 1, k0: 0 };
  const izq = { f: marco(0.9, ZB, 0, -1, -1, 0), L: ZB - 1.1, e0: 1, e1: 1, dep: 0.8, n: 16, k0: 0 };
  const retorno = { f: marco(T2[0], T2[2], DZ, -DX, -DX, -DZ), L: 3.2, e0: 0, e1: 1, dep: 0.8, n: 2, k0: 1 };
  const oblicua = { f: fO, L: 13.9, e0: 1, e1: 0.414, dep: 0.9, n: 7, k0: 1 };
  const der = { f: marco(XR, ZR, 0, 1, 1, 0), L: ZB - ZR, e0: 0.414, e1: 1, dep: 0.9, n: 11, k0: 1 };
  const fondo = { f: marco(XR, ZB, -1, 0, 0, 1), L: XR - 0.9, e0: 1, e1: 1, dep: 0.6, n: 12, k0: 1 };
  const caras = [frente, canto, izq, retorno, oblicua, der, fondo];

  for (const F of caras) {
    const f = F.f;
    for (let k = F.k0; k < 10; k++) {
      const y = Y0 + k * H;
      lamas(F, y);
      // dark glass strip and double sill rail
      cuad(f(0, 0.02, y + 0.75), f(F.L, 0.02, y + 0.75), f(F.L, 0.02, y + 1.26), f(0, 0.02, y + 1.26), 'vidrio', VID2);
      banda(F, 0.16, y + 1.25, y + 1.33, PLATA, true);
      banda(F, 0.1, y + 1.37, y + 1.46, PLATA, true);
      // main window
      if (F === frente) {
        ventana('frente', 0.95, 10.25, y + 1.47, y + 3.45, 1.1, { vidrio: VID, marco: 0x4a4f54, grosor: 0.05, saliente: 0.05, nx: 5, ny: 1 });
      } else {
        cuad(f(0, 0.02, y + 1.46), f(F.L, 0.02, y + 1.46), f(F.L, 0.02, y + H), f(0, 0.02, y + H), 'vidrio', VID);
        for (let i = 0; i <= F.n; i++) {
          const s = Math.min(F.L - 0.03, Math.max(0.03, F.L * i / F.n));
          cuad(f(s - 0.03, 0.05, y + 1.46), f(s + 0.03, 0.05, y + 1.46), f(s + 0.03, 0.05, y + H), f(s - 0.03, 0.05, y + H), 'metal', 0x4a4f54);
        }
      }
      // sunshades
      const yp = y + 3.25;
      if (F === frente) parasol(F, yp, 0, F.L, 0, 1, 5);
      else if (F === izq) {
        if (k >= 2) parasol(F, yp, 0, 29, 0, 0, 10);
        else if (k === 1) parasol(F, yp, 0, 22, 0, 0, 8);
      }
      else if (F === canto) parasol(F, yp, 0, F.L, 1, 0, 1);
      else if (F === retorno) parasol(F, yp, 0, F.L, 0, 1, 2);
      else if (F === oblicua) parasol(F, yp, 0, F.L, 1, 0.414, 7);
      else if (F === der) parasol(F, yp, 0, F.L, 0.414, 0, 7);
    }
    lamas(F, Y0 + 10 * H);
  }

  // ---------- ROOF ----------
  techo(1.1, 10.1, 1.3, ZB - 0.2, TOP + 0.02, 'concreto', 0x8b8d8e);
  techo(13.2, XR - 0.2, ZR, ZB - 0.2, TOP + 0.02, 'concreto', 0x8b8d8e);
  caja(11, 20, TOP, 41, 14, 25, 'liso', 0x9a9da0);
  for (let i = 0; i < 5; i++) pano('der', 15, 24, TOP + 0.3 + i * 0.35, TOP + 0.45 + i * 0.35, 20.02, 'metal', 0x6d7276);
  caja(4, 7.5, TOP, 40.2, 18, 23, 'metal', 0xa5a8aa);

  // ---------- LOBBY (oblique facade) ----------
  barra(fO, -0.4, 14, -4.2, 0.4, 0, 0.9, 'concreto', 0x858789);
  barra(fO, -0.8, 15, -4.2, 0.95, 5.7, 6.1, 'liso', BLANCO);
  for (let i = 0; i < 8; i++) {
    const s = 0.8 + i * 1.75;
    cuad(fO(s, 0.1, 5.69), fO(s + 0.16, 0.1, 5.69), fO(s + 0.16, 0.26, 5.69), fO(s, 0.26, 5.69), 'liso', 0x55585a);
  }
  const G = -1.2;
  const postes = [1, 2.7, 4.4, 6.1, 7.8, 9.5, 11.2, 12.9, 13.6];
  for (let i = 0; i < 8; i++) {
    cuad(fO(postes[i], G, 0.9), fO(postes[i + 1], G, 0.9), fO(postes[i + 1], G, 5.7), fO(postes[i], G, 5.7), 'vidrio', 0x3b4549);
  }
  for (const s of postes) barra(fO, s - 0.06, s + 0.06, G - 0.05, G + 0.18, 0.9, 5.7, 'metal', 0xb4b7b8);
  barra(fO, 1, 9.5, G - 0.02, G + 0.1, 0.9, 1.08, 'metal', PLATA);
  cuad(fO(1, G + 0.02, 1.95), fO(13.6, G + 0.02, 1.95), fO(13.6, G + 0.02, 2.05), fO(1, G + 0.02, 2.05), 'liso', 0xaeb3b4);
  // glazed return on the left of the lobby
  cuad(fO(1, G, 0.9), fO(1, -4.2, 0.9), fO(1, -4.2, 5.7), fO(1, G, 5.7), 'vidrio', 0x4a5558);
  barra(fO, 0.94, 1.06, -2.8, -2.68, 0.9, 5.7, 'metal', 0xb4b7b8);
  // entrance: lintel, sliding doors, flat canopy
  barra(fO, 9.5, 13.6, G - 0.02, G + 0.22, 3.2, 3.65, 'liso', BLANCO);
  for (const s of [10.35, 12.05]) barra(fO, s - 0.03, s + 0.03, G, G + 0.08, 0.9, 3.2, 'metal', 0x6c7174);
  barra(fO, 10.2, 13.5, G, 0.88, 3.62, 3.92, 'metal', 0xbfc1c1);
  cuad(fO(10.35, G + 0.25, 3.61), fO(13.35, G + 0.25, 3.61), fO(13.35, 0.75, 3.61), fO(10.35, 0.75, 3.61), 'metal', 0x6b6e70);
  // number 10 33
  const seg = (a, b, y0, y1) => cuad(fO(a, 0.9, y0), fO(b, 0.9, y0), fO(b, 0.9, y1), fO(a, 0.9, y1), 'metal', 0x2b2c2e);
  const by = 3.64, an = 0.17, al = 0.26, gr = 0.045;
  seg(12.3, 12.3 + gr, by, by + al);
  seg(12.42, 12.42 + gr, by, by + al);
  seg(12.42 + an - gr, 12.42 + an, by, by + al);
  seg(12.42, 12.42 + an, by, by + gr);
  seg(12.42, 12.42 + an, by + al - gr, by + al);
  for (const s of [12.8, 13.04]) {
    seg(s + an - gr, s + an, by, by + al);
    seg(s, s + an, by, by + gr);
    seg(s + 0.03, s + an, by + al / 2 - gr / 2, by + al / 2 + gr / 2);
    seg(s, s + an, by + al - gr, by + al);
  }
  // steps
  barra(fO, 8.5, 14, 0.38, 0.65, 0, 0.6, 'concreto', 0x6a6c6e);
  barra(fO, 8.5, 14, 0.63, 0.92, 0, 0.3, 'concreto', 0x6a6c6e);
  // black ramp with railing
  cuad(fO(-0.3, 0.85, 0), fO(8.5, 0.85, 0), fO(8.5, 0.85, 0.95), fO(-0.3, 0.85, 0.12), 'liso', NEGRO);
  cuad(fO(-0.3, 0.38, 0.12), fO(8.5, 0.38, 0.93), fO(8.5, 0.85, 0.93), fO(-0.3, 0.85, 0.12), 'concreto', 0x6f7173);
  cuad(fO(8.5, 0.38, 0), fO(8.5, 0.85, 0), fO(8.5, 0.85, 0.95), fO(8.5, 0.38, 0.95), 'liso', NEGRO);
  const yr = s => 0.12 + (s + 0.3) * 0.83 / 8.8;
  for (const h of [0.5, 0.95]) {
    cuad(fO(-0.3, 0.84, yr(-0.3) + h), fO(8.5, 0.84, yr(8.5) + h), fO(8.5, 0.84, yr(8.5) + h + 0.06), fO(-0.3, 0.84, yr(-0.3) + h + 0.06), 'metal', NEGRO);
  }
  for (let i = 0; i <= 6; i++) {
    const s = -0.27 + i * 1.455;
    barra(fO, s - 0.025, s + 0.025, 0.79, 0.84, yr(s) - 0.05, yr(s) + 1, 'metal', NEGRO);
  }
  // stone wall to the right of the entrance
  barra(fO, 13.6, 16.6, -1.6, 0, 0, 4.6, 'concreto', PIEDRA);
  for (let i = 1; i < 8; i++) {
    const y = i * 0.575;
    cuad(fO(13.6, 0.012, y), fO(16.6, 0.012, y), fO(16.6, 0.012, y + 0.03), fO(13.6, 0.012, y + 0.03), 'liso', JUNTA);
  }

  // ---------- GROUND FLOOR, LEFT BLOCK ----------
  caja(9.3, 10.3, 0, Y0, 1.1, 2.9, 'concreto', PIEDRA);
  pano('frente', 2.2, 9.3, 0, Y0, 2.285, 'liso', 0x35383b);
  ventana('frente', 2.5, 4.6, 0.9, 2.7, 2.28, { vidrio: VID, marco: 0x8c9093, nx: 2, ny: 1 });
  ventana('frente', 5.2, 9.0, 0.5, 2.7, 2.28, { vidrio: VID2, marco: 0x3a3d40, nx: 3, ny: 1 });
  baranda('frente', 4.6, 9.35, 0, 1.4, { alto: 1.7, color: NEGRO, cada: 0.22 });
  caja(1.3, 1.7, 0, Y0, 8.5, 8.9, 'concreto', 0x6f7275);
  caja(1.3, 1.7, 0, Y0, 17, 17.4, 'concreto', 0x6f7275);
  caja(1.3, 1.7, 0, Y0, 25.5, 25.9, 'concreto', 0x6f7275);
  // guard booth and parking entrance sign
  ventana('izq', 3.0, 5.4, 0.95, 2.4, 2.2, { vidrio: VID, marco: 0xa9adaf, nx: 2, ny: 1 });
  pano('izq', 5.7, 6.7, 0, 2.4, 2.18, 'vidrio', VID2);
  caja(1.4, 2.25, 2.5, Y0 + 0.02, 2.6, 6.8, 'liso', 0x1f3478);
  aviso('izq', 2.65, 6.75, 2.56, 3.04, 1.38, 'No Pase / Entrada', { fondo: 0x1f3478, tinta: 0xffffff });
  // ventilation grille and garage doors
  for (let i = 0; i < 5; i++) pano('izq', 9.6, 12.4, 0.8 + i * 0.2, 0.92 + i * 0.2, 2.18, 'metal', 0x5c6164);
  for (const z of [18.5, 26.5]) {
    pano('izq', z, z + 5.5, 0, 2.7, 2.18, 'metal', 0x303336);
    pano('izq', z - 0.1, z + 5.6, 2.7, 2.82, 2.17, 'metal', PLATA);
  }
  // rear and right side of the low volumes
  rejilla(13.2, 24.4, 1.6, 3.4, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 40.4, { vidrio: VID2, marco: 0x5a5f63, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });
  for (let y = 0.575; y < 4.5; y += 0.575) pano('der', 13.2, 34.4, y, y + 0.03, 27.912, 'liso', JUNTA);
}

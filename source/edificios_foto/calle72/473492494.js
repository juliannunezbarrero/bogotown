export const medidas = { ancho: 20.1, fondo: 40.1, alto: 39.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 4.35, X1 = 15.75, Z0 = 0, Z1 = 30;
  const PB = 4.2, H = 3.1, N = 10, TOP = PB + N * H; // 35.2
  const CREMA = 0xbdb3a0, CREMA2 = 0xa99e8b, NEGRO = 0x1d1b1c, OSC = 0x2a2626;
  const NF = 7, NL = 18;
  const bf = (X1 - X0) / NF, bl = (Z1 - Z0) / NL;
  const zBanda = 2 * bl;

  // ---------- main volumes ----------
  caja(X0, X1, 2.9, TOP, Z0, Z1, 'concreto', 0x4a4340);
  caja(X0, X1, 0, 2.9, zBanda, Z1, 'concreto', CREMA2);
  // soffit over the recessed entrance
  cuad([X0, 2.89, Z0], [X1, 2.89, Z0], [X1, 2.89, zBanda], [X0, 2.89, zBanda], 'liso', 0x9c9384);
  // low rear volumes
  caja(0.35, 19.9, 0, 6.5, Z1, 39.8, 'concreto', CREMA2);
  caja(X1, 19.9, 0, 6.5, 13.2, Z1, 'concreto', CREMA2);
  techo(0.45, 19.8, 30.1, 39.7, 6.53, 'concreto', 0x77736c);
  techo(X1 + 0.1, 19.8, 13.3, 30.1, 6.53, 'concreto', 0x77736c);

  // ---------- front curtain wall ----------
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    pano('frente', X0, X1, y, y + 0.85, -0.02, 'vidrio', 0x302c2d);
    for (let i = 0; i < NF; i++) {
      const a = X0 + i * bf;
      const k = (i * 5 + f * 3) % 11;
      const c = k === 0 ? 0x77736c : (k % 3 === 0 ? 0x565a60 : 0x474a50);
      pano('frente', a, a + bf, y + 0.85, y + H, -0.02, 'vidrio', c);
      // small top-hung openings
      if ((i * 3 + f * 2) % 5 === 0) {
        ventana('frente', a + 0.1, a + bf / 2 - 0.03, y + H - 0.62, y + H - 0.12, -0.03,
          { vidrio: 0x3a3d42, marco: NEGRO, grosor: 0.05, saliente: 0.1 });
      }
    }
    caja(X0, X1, y + 0.81, y + 0.88, -0.08, 0, 'metal', NEGRO);
    if (f > 0) caja(X0, X1, y - 0.05, y + 0.05, -0.09, 0, 'metal', NEGRO);
  }
  for (let i = 0; i <= NF; i++) {
    const x = X0 + i * bf;
    const a = i === 0 ? X0 : (i === NF ? X1 - 0.1 : x - 0.05);
    caja(a, a + 0.1, PB, TOP, -0.24, 0, 'metal', NEGRO);
    if (i < NF) caja(x + bf / 2 - 0.02, x + bf / 2 + 0.02, PB, TOP, -0.07, 0, 'metal', OSC);
  }

  // ---------- long left curtain wall ----------
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    pano('izq', Z0, Z1, y, y + 1.05, X0 - 0.02, 'vidrio', 0x5c3c30);
    for (let j = 0; j < NL; j++) {
      const a = Z0 + j * bl;
      const k = (j * 7 + f * 5 + ((j * f) % 4)) % 9;
      pano('izq', a, a + bl, y + 1.05, y + H, X0 - 0.02, 'vidrio', k % 4 === 0 ? 0x4b352e : 0x352b2a);
      // pale blinds seen behind some panes
      if (j > 2 && (k === 1 || k === 4 || k === 6)) {
        const m = k === 4 ? bl - 0.1 : bl / 2;
        pano('izq', a + 0.1, a + m, y + 1.35, y + H - 0.25, X0 - 0.035, 'vidrio', 0xa8a39a);
      }
      if ((j * 2 + f * 3) % 11 === 0) {
        ventana('izq', a + 0.1, a + bl - 0.1, y + H - 0.65, y + H - 0.12, X0 - 0.03,
          { vidrio: 0x6d6b69, marco: NEGRO, grosor: 0.05, saliente: 0.1 });
      }
    }
    caja(X0 - 0.07, X0, y + 1.01, y + 1.08, Z0, Z1, 'metal', OSC);
    if (f > 0) caja(X0 - 0.08, X0, y - 0.04, y + 0.04, Z0, Z1, 'metal', OSC);
  }
  // the glass runs down to the ground behind the entrance recess
  pano('izq', zBanda, Z1, 0.25, 1.1, X0 - 0.02, 'vidrio', 0x4d342b);
  pano('izq', zBanda, Z1, 1.1, PB, X0 - 0.02, 'vidrio', 0x30292a);
  caja(X0 - 0.07, X0, 1.06, 1.14, zBanda, Z1, 'metal', OSC);
  caja(X0 - 0.08, X0, PB - 0.05, PB + 0.05, zBanda, Z1, 'metal', OSC);
  for (let j = 0; j <= NL; j++) {
    const z = Z0 + j * bl;
    const a = j === 0 ? Z0 : (j === NL ? Z1 - 0.1 : z - 0.05);
    caja(X0 - 0.2, X0, j < 2 ? PB : 0, TOP, a, a + 0.1, 'metal', NEGRO);
  }

  // ---------- ground floor ----------
  caja(X0 - 0.12, X1, 2.85, PB, -0.14, 0, 'concreto', CREMA);
  caja(X0 - 0.12, X0, 2.85, PB, 0, zBanda, 'concreto', CREMA);
  caja(X0, X1, 0, 0.1, 0, zBanda, 'concreto', 0x8d877c);
  const cols = [X0, 8.0, 11.6, X1 - 0.55];
  for (const c of cols) caja(c, c + 0.55, 0.1, 2.9, 0.05, 0.6, 'concreto', CREMA);
  ventana('frente', 4.7, 7.9, 0.4, 2.7, zBanda, { vidrio: 0x2b2d30, marco: OSC, nx: 3 });
  ventana('frente', 8.3, 11.6, 0.12, 2.75, zBanda, { vidrio: 0x35383b, marco: OSC, nx: 4 });
  ventana('frente', 13.6, 15.4, 0.4, 2.7, zBanda, { vidrio: 0x2b2d30, marco: OSC, nx: 2 });
  // door handles
  caja(9.8, 9.84, 0.9, 1.6, zBanda - 0.1, zBanda, 'metal', 0xb5b5b5);
  caja(10.06, 10.1, 0.9, 1.6, zBanda - 0.1, zBanda, 'metal', 0xb5b5b5);
  aviso('frente', 11.95, 13.35, 1.75, 2.35, zBanda - 0.03, '10-51', { fondo: CREMA2, tinta: 0x2a2626 });

  // ---------- right side: solid wall, slab edges and strip windows ----------
  pano('der', Z0, Z1, PB, TOP, X1 + 0.01, 'concreto', 0x9d9282);
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    caja(X1, X1 + 0.18, y - 0.12, y + 0.16, 0, Z1, 'concreto', CREMA2);
    ventana('der', 0.3, 3.2, y + 0.9, y + 2.8, X1 + 0.02, { vidrio: 0x3b3a3c, marco: NEGRO, nx: 2 });
    if (f > 0) {
      for (let j = 0; j < 5; j++) {
        const a = 5 + j * 5;
        ventana('der', a, a + 3.2, y + 1.1, y + 2.6, X1 + 0.02, { vidrio: 0x3b3a3c, marco: NEGRO, nx: 2 });
      }
    }
  }

  // ---------- back of the tower ----------
  pano('fondo', X0, X1, 6.5, TOP, Z1 + 0.01, 'concreto', 0x9d9282);
  for (let f = 1; f < N; f++) {
    const y = PB + f * H;
    for (let i = 0; i < 3; i++) {
      const a = X0 + 0.5 + i * 3.6;
      ventana('fondo', a, a + 3.2, y + 1.0, y + 2.7, Z1 + 0.02, { vidrio: 0x3b3a3c, marco: NEGRO, nx: 3 });
    }
  }
  // rear low volume windows
  for (let f = 0; f < 2; f++) {
    for (let i = 0; i < 5; i++) {
      const a = 1.4 + i * 3.7;
      ventana('fondo', a, a + 2.6, 0.9 + f * 3.1, 2.6 + f * 3.1, 39.8, { vidrio: 0x3b3a3c, marco: NEGRO, nx: 2 });
    }
    ventana('izq', 32, 37.5, 0.9 + f * 3.1, 2.6 + f * 3.1, 0.35, { vidrio: 0x3b3a3c, marco: NEGRO, nx: 4 });
    ventana('frente', 16.5, 19.2, 0.9 + f * 3.1, 2.6 + f * 3.1, 13.2, { vidrio: 0x3b3a3c, marco: NEGRO, nx: 2 });
  }

  // ---------- top edge and main roof ----------
  techo(X0, X1, Z0, Z1, TOP + 0.03, 'concreto', 0x7d786f);
  caja(X0 - 0.15, X1 + 0.18, TOP - 0.1, TOP + 0.45, -0.28, 0.2, 'concreto', 0xc9c1b0);
  caja(X0 - 0.15, X0, TOP - 0.1, TOP + 0.3, 0.2, Z1, 'concreto', CREMA);
  caja(X1 - 0.12, X1 + 0.18, TOP - 0.1, TOP + 0.45, 0.2, Z1, 'concreto', CREMA);
  caja(X0, X1 - 0.12, TOP, TOP + 0.45, Z1 - 0.2, Z1, 'concreto', CREMA);
  // small teeth where the fins meet the cornice
  for (let i = 0; i <= NF * 2; i++) {
    const x = X0 + i * bf / 2;
    caja(x - 0.05, x + 0.05, TOP - 0.1, TOP + 0.3, -0.38, -0.28, 'concreto', CREMA2);
  }

  // ---------- penthouse ----------
  const PX = 13.9, PZ = 1.2, PM = 21, PT = 38.6, PB2 = 37.4;
  caja(X0, PX, TOP, PT, PZ, PM, 'concreto', CREMA);
  caja(X0, PX, TOP, PB2, PM, Z1 - 0.2, 'concreto', CREMA);
  techo(X0 + 0.2, PX - 0.2, PZ + 0.2, PM - 0.2, PT + 0.02, 'concreto', 0x837e75);
  techo(X0 + 0.2, PX - 0.2, PM + 0.1, Z1 - 0.4, PB2 + 0.02, 'concreto', 0x837e75);
  // concrete frame around the dark front glazing
  caja(X0, PX, 38.0, PT, PZ - 0.35, PZ, 'concreto', CREMA);
  caja(X0, X0 + 0.45, TOP, 38.0, PZ - 0.35, PZ, 'concreto', CREMA);
  caja(PX - 0.25, PX, TOP, 38.0, PZ - 0.35, PZ, 'concreto', CREMA);
  ventana('frente', X0 + 0.45, 9.2, 35.75, 38.0, PZ, { vidrio: 0x2c2a30, marco: NEGRO, nx: 3 });
  ventana('frente', 9.2, PX - 0.25, 35.75, 38.0, PZ, { vidrio: 0x2c2a30, marco: NEGRO, nx: 3 });
  // row of small square windows on the side walls
  for (let j = 0; j < 8; j++) {
    const a = 5.2 + j * 1.75;
    ventana('izq', a, a + 0.75, 36.6, 37.5, X0, { vidrio: 0x26262a, marco: 0x6f675b, grosor: 0.06, saliente: 0.05 });
    if (j % 2 === 0) ventana('der', a, a + 0.75, 36.6, 37.5, PX, { vidrio: 0x26262a, marco: 0x6f675b, grosor: 0.06, saliente: 0.05 });
  }
  ventana('izq', 23, 27.2, 35.9, 36.9, X0, { vidrio: 0x26262a, marco: 0x5a534a, nx: 3 });
  ventana('fondo', 6, 12, 35.9, 36.9, Z1 - 0.2, { vidrio: 0x26262a, marco: 0x5a534a, nx: 4 });

  // roof equipment, set back from the street
  caja(7, 11.5, PT, 39.8, 13, 18, 'concreto', CREMA2);
  caja(6.5, 8.2, PB2, PB2 + 0.9, 23, 25, 'metal', 0x8c8f90);
  caja(9.5, 11.2, PB2, PB2 + 0.9, 23, 25, 'metal', 0x8c8f90);
}

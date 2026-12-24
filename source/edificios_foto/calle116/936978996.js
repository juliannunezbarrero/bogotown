export const medidas = { ancho: 17.3, fondo: 34.2, alto: 19.6 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.3;
  const GRIS = 0x77756b, BLANCO = 0xcdcfd3, AMAR = 0xd9a51c, OCRE = 0xb28f50, PIEDRA = 0xcbb07a;
  const OCREL = 0xc79c42, PARDO = 0x3f2d27, PARDO2 = 0x554038, NEGRO = 0x23262a;
  const VID = 0x9fb0b6, VIDO = 0x56646b;
  const B = 3.2, ROOF = 17.5, PAR = 17.9, TB = 18.2, TOP = 19.6;
  const F = i => 4.5 + 2.6 * i;
  const N = 5;
  const sof = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- Ground floor (set back under the upper volumes) ----------
  caja(0.5, 16.8, 0, B, 0.9, 33.0, 'ladrillo', OCRE);
  const persiana = (a0, a1) => {
    caja(a0, a1, 0, 3.12, 0.84, 0.9, 'metal', PARDO);
    for (let k = 0; k < 19; k++) {
      const y = 0.08 + k * 0.16;
      caja(a0, a1, y, y + 0.07, 0.79, 0.84, 'metal', PARDO2);
    }
  };
  persiana(0.9, 5.3);
  persiana(10.4, 13.1);
  // small openings in the upper part of the right louvred door
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const a = 10.6 + c * 0.42;
    pano('frente', a, a + 0.28, 2.0 + r * 0.24, 2.07 + r * 0.24, 0.78, 'liso', 0xb9b3a4);
  }

  // ---------- Upper core and roof ----------
  caja(1.8, 15.5, B, ROOF, 1.3, 33.2, 'concreto', GRIS);
  caja(4.9, 14.5, B, PAR, 33.2, 34.15, 'concreto', GRIS);
  caja(2.8, 4.9, ROOF, PAR, 33.0, 33.2, 'concreto', GRIS);
  techo(2.8, 14.5, 1.35, 33.0, ROOF + 0.02, 'concreto', 0x8d8a84);
  sof(0, W, 0.1, 33.2, B - 0.005, 0x8b8980);
  sof(4.9, W, 33.2, 34.15, B - 0.005, 0x8b8980);
  // stair and lift housing
  caja(7, 10.4, ROOF, 19.3, 15, 20, 'concreto', 0x9a978e);
  caja(6.9, 10.5, 19.3, 19.42, 14.9, 20.1, 'concreto', GRIS);
  ventana('frente', 7.4, 8.3, ROOF + 0.05, 19.1, 15, { vidrio: VIDO, marco: NEGRO });

  // ---------- White corner volumes ----------
  caja(0, 2.8, B, TB, 0.1, 4, 'liso', BLANCO);
  caja(14.3, W, B, TB, 0.1, 4, 'liso', BLANCO);
  caja(0, 2.8, B, TB, 30, 33.25, 'liso', BLANCO);
  caja(14.3, W, B, TB, 30, 34.15, 'liso', BLANCO);

  // ---------- Main facade: grey strips either side of the frame ----------
  caja(2.8, 4.95, B, PAR, 0.3, 1.3, 'concreto', GRIS);
  caja(11.95, 14.3, B, PAR, 0.3, 1.3, 'concreto', GRIS);
  for (let i = 0; i < N; i++) {
    const f = F(i);
    const o = { vidrio: VID, marco: NEGRO, grosor: 0.05 };
    const o2 = { vidrio: i === 2 ? VIDO : VID, marco: NEGRO, grosor: 0.05, nx: 2 };
    // alternating rows: wide window above, stone panel below
    ventana('frente', 2.86, 3.36, f + 1.3, f + 1.95, 0.3, o);
    ventana('frente', 3.52, 4.88, f + 1.3, f + 1.95, 0.3, o2);
    ventana('frente', 2.86, 3.36, f, f + 0.62, 0.3, o);
    caja(3.42, 4.95, f - 0.12, f + 0.68, 0.26, 0.3, 'ladrillo', PIEDRA);

    ventana('frente', 12.02, 13.42, f + 1.3, f + 1.95, 0.3, o2);
    ventana('frente', 13.6, 14.22, f + 1.3, f + 1.95, 0.3, o);
    ventana('frente', 13.6, 14.22, f, f + 0.62, 0.3, o);
    caja(11.95, 13.5, f - 0.12, f + 0.68, 0.26, 0.3, 'ladrillo', PIEDRA);
  }

  // ---------- Main facade: central bay ----------
  caja(4.95, 6.05, B, PAR, 0, 1.3, 'concreto', GRIS);
  caja(8.2, 11.95, B, PAR, 0, 1.3, 'concreto', GRIS);
  caja(6.05, 8.2, B, F(0), 0, 1.3, 'concreto', GRIS);
  for (let i = 0; i < N; i++) {
    const f = F(i);
    // lintel and slab closing the recessed balcony
    const y1 = i === N - 1 ? PAR : f + 2.6;
    caja(6.05, 8.2, f + 2.25, y1, 0, 1.3, 'concreto', GRIS);
    sof(6.05, 8.2, 0, 1.3, f + 2.245, 0x8f8d86);
    pano('izq', 0.02, 1.3, f, f + 2.25, 8.19, 'liso', 0xd8d9da);
    ventana('frente', 6.12, 8.1, f + 0.04, f + 2.05, 1.3, { vidrio: VIDO, marco: NEGRO, nx: 2 });
    ventana('frente', 8.42, 10.95, f + 0.04, f + 2.05, 0, { vidrio: VID, marco: NEGRO, nx: 2 });
    // projecting lip and horizontal-bar railing
    caja(6.0, 11.0, f - 0.1, f, -0.14, 0, 'concreto', 0x5f5e58);
    for (let k = 0; k < 5; k++) {
      const y = f + 0.14 + k * 0.17;
      caja(6.0, 11.0, y, y + 0.03, -0.11, -0.08, 'metal', NEGRO);
    }
    caja(6.0, 11.0, f + 0.95, f + 1.0, -0.13, -0.07, 'metal', NEGRO);
    for (let k = 0; k <= 6; k++) {
      const x = 6.0 + k * (4.95 / 6);
      caja(x, x + 0.05, f, f + 0.97, -0.13, -0.08, 'metal', NEGRO);
    }
    // wall lamp beside the balcony
    caja(5.82, 5.9, f + 2.1, f + 2.3, -0.12, 0, 'metal', NEGRO);
  }
  // planters on the first and second balconies
  caja(6.2, 8.0, F(0), F(0) + 0.35, 0.15, 0.5, 'concreto', 0xb9b2a2);
  caja(6.3, 7.9, F(0) + 0.35, F(0) + 0.75, 0.2, 0.45, 'liso', 0x4c6235);
  caja(6.3, 7.6, F(1), F(1) + 0.4, 0.15, 0.45, 'liso', 0x465a33);

  // ---------- Projecting yellow frame ----------
  caja(4.95, 5.7, B, TOP, -0.6, 0.3, 'liso', AMAR);
  caja(11.2, 11.95, B, TOP, -0.6, 0.3, 'liso', AMAR);
  caja(5.7, 11.2, B, F(0) - 0.1, -0.6, 0, 'liso', AMAR);
  sof(4.95, 11.95, -0.6, 0.3, B - 0.01, 0xb98a18);
  // the frame turns back over the roof and carries the pergola
  caja(4.95, 5.7, PAR, TOP, 0.3, 2.6, 'liso', AMAR);
  caja(11.2, 11.95, PAR, TOP, 0.3, 2.6, 'liso', AMAR);
  caja(4.95, 5.7, ROOF, PAR, 1.3, 2.6, 'liso', AMAR);
  caja(11.2, 11.95, ROOF, PAR, 1.3, 2.6, 'liso', AMAR);
  caja(5.7, 11.2, 19.1, TOP, -0.6, -0.3, 'liso', AMAR);
  sof(5.7, 11.2, -0.6, -0.3, 19.095, 0xb98a18);
  caja(5.7, 11.2, 19.1, 19.4, 2.4, 2.6, 'metal', 0x3a3532);
  for (let k = 0; k < 22; k++) {
    const x = 5.85 + k * 0.245;
    caja(x, x + 0.07, 19.2, 19.36, -0.3, 2.4, 'metal', 0x3a3532);
    sof(x, x + 0.07, -0.3, 2.4, 19.195, 0x3a3532);
  }

  // ---------- Side facades ----------
  const lado = (der) => {
    const cara = der ? 'der' : 'izq';
    const X = d => der ? W - d : d;
    const bx = (d0, d1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y0, y1, z0, z1, m, c);
    const sf = (d0, d1, z0, z1, y, c) =>
      sof(Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), z0, z1, y, c);

    // ochre walls with small slot windows
    for (const [z0, z1] of [[4, 9.5], [24.7, 30]]) {
      bx(0.3, 1.8, B, PAR, z0, z1, 'liso', OCREL);
      bx(0.24, 0.3, B, 4.2, z0, z1, 'liso', 0xc3c2bc);
      const zc = (z0 + z1) / 2;
      for (let i = 0; i < N; i++) {
        ventana(cara, zc - 0.75, zc + 0.75, F(i) + 1.35, F(i) + 1.9, X(0.3),
          { vidrio: VIDO, marco: NEGRO, grosor: 0.05, nx: 2 });
      }
    }
    // recessed balconies
    for (const [z0, z1] of [[9.5, 13.5], [20.7, 24.7]]) {
      bx(0.3, 1.8, B, F(0), z0, z1, 'concreto', GRIS);
      for (let i = 0; i < N; i++) {
        const f = F(i);
        const last = i === N - 1;
        bx(0.3, 1.8, f + 2.3, last ? PAR : f + 2.6, z0, z1, 'concreto', GRIS);
        sf(0.3, 1.8, z0, z1, f + 2.295, 0x8f8d86);
        ventana(cara, z0 + 0.25, z1 - 0.25, f + 0.04, f + 2.1, X(1.8),
          { vidrio: VIDO, marco: NEGRO, nx: 4 });
        baranda(cara, z0, z1, f, X(0.36), { alto: 1.0, color: NEGRO, cada: 0.4 });
      }
    }
    // grey bay inside a yellow frame
    bx(0.3, 1.8, B, PAR, 13.5, 20.7, 'concreto', GRIS);
    bx(0, 0.3, B, 18.9, 13.5, 14.1, 'liso', AMAR);
    bx(0, 0.3, B, 18.9, 20.1, 20.7, 'liso', AMAR);
    bx(0, 0.3, B, F(0) - 0.1, 14.1, 20.1, 'liso', AMAR);
    bx(0, 0.3, 18.4, 18.9, 14.1, 20.1, 'liso', AMAR);
    bx(0.3, 1.8, PAR, 18.9, 13.5, 14.1, 'liso', AMAR);
    bx(0.3, 1.8, PAR, 18.9, 20.1, 20.7, 'liso', AMAR);
    for (let i = 0; i < N; i++) {
      const f = F(i);
      for (const a of [14.45, 17.35]) {
        ventana(cara, a, a + 2.4, f + 0.04, f + 2.05, X(0.3), { vidrio: VID, marco: NEGRO, nx: 2 });
        bx(0.12, 0.3, f - 0.1, f, a - 0.05, a + 2.45, 'concreto', 0x5f5e58);
        baranda(cara, a, a + 2.4, f, X(0.17), { alto: 0.95, color: NEGRO, cada: 0.4 });
      }
    }
    // ground floor openings
    for (const a of [5.2, 10.2, 21.4, 26.2]) {
      ventana(cara, a, a + 2.6, 1.0, 2.5, X(0.5), { vidrio: VIDO, marco: NEGRO, nx: 3 });
    }
    if (der) {
      ventana(cara, 15.6, 18.6, 0.05, 2.6, X(0.5), { vidrio: VID, marco: NEGRO, nx: 3 });
      bx(0.05, 0.5, 2.7, 2.85, 15.2, 19.0, 'metal', NEGRO);
    }
  };
  lado(true);
  lado(false);

  // ---------- Back facade ----------
  for (let i = 0; i < N; i++) {
    const f = F(i);
    for (const a of [5.5, 8.5, 11.5]) {
      ventana('fondo', a, a + 2.2, f + 0.6, f + 2.0, 34.15, { vidrio: VID, marco: NEGRO, nx: 2 });
    }
    ventana('fondo', 3.2, 4.5, f + 1.2, f + 1.95, 33.2, { vidrio: VIDO, marco: NEGRO, nx: 2 });
    caja(4.95, 14.4, f - 0.12, f, 34.15, 34.19, 'ladrillo', PIEDRA);
  }
  ventana('fondo', 7.5, 9.7, 0.05, 2.4, 33.0, { vidrio: VIDO, marco: NEGRO, nx: 2 });
}

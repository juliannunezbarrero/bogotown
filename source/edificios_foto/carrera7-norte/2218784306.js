export const medidas = { ancho: 15.1, fondo: 25.8, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa89e8a, BAJO = 0xb0a48c, DARK = 0x35373c, FIN = 0x222428;
  const BRICK = 0xa88d6e, MARCO = 0x29292b, SOFF = 0x8f8674, REJA = 0xd9d8d2;
  const vid = [0xb9c4ca, 0x8fa0aa, 0xd0d5d6, 0x7f909b, 0xa9b6bd];
  const X0 = 0.1, X1 = 14.95, H0 = 3.6, P = 2.65, TOP = 14.3, PAR = 14.9;

  // ---------- Ground floor: garage void on the left ----------
  caja(X0, 5.2, 0.9, H0, 1.2, 10, 'concreto', BAJO);
  caja(X0, 5.2, 0, 0.9, 4, 10, 'concreto', 0x4a4740);
  caja(X0, 0.35, 0, 0.9, 1.2, 4, 'concreto', BAJO);
  caja(4.6, 5.2, 0, 0.9, 1.2, 4, 'concreto', BAJO);
  pano('frente', 0.35, 4.6, 0, 0.9, 3.98, 'metal', 0x2c2b29);
  // recessed entrance
  caja(5.2, 7.7, 0, 1.0, 1.2, 10, 'concreto', 0x9a8f7b);
  caja(5.2, 7.7, 1.0, H0, 2.8, 10, 'concreto', 0x9c907a);
  caja(5.95, 7.05, 1.0, 3.2, 2.72, 2.8, 'liso', 0x4b3527);
  caja(6.48, 6.52, 1.0, 3.2, 2.69, 2.72, 'liso', 0x2a1d15);
  pano('frente', 6.68, 6.86, 1.9, 2.6, 2.71, 'vidrio', 0x8fa0aa);
  ventana('frente', 5.3, 5.85, 1.1, 3.2, 2.8, {vidrio: 0x66757d, marco: MARCO});
  // right part
  caja(7.7, X1, 0, H0, 1.2, 10, 'concreto', BAJO);
  pano('frente', 10.6, 13.7, 0.12, 0.5, 1.18, 'liso', 0x1d1d1d);
  for (let i = 0; i <= 10; i++) {
    const x = 10.6 + i * 0.3;
    caja(x, x + 0.04, 0.12, 0.5, 1.15, 1.2, 'metal', 0x4a4843);
  }

  // ground-floor windows with white security grilles
  function enrejada(a0, a1, y0, y1, nx) {
    ventana('frente', a0, a1, y0, y1, 1.2, {vidrio: 0xaeb8bc, marco: MARCO, nx: nx, ny: 1});
    const n = Math.round((a1 - a0) / 0.24);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, 1.1, 1.2, 'metal', REJA);
      if (i < n - 1) {
        const x2 = a0 + (a1 - a0) * (i + 1) / n;
        const y = y0 + (y1 - y0) * (i % 2 ? 0.35 : 0.65);
        caja(x, x2, y - 0.012, y + 0.012, 1.1, 1.2, 'metal', REJA);
      }
    }
    caja(a0, a1, y0 + 0.12, y0 + 0.145, 1.1, 1.2, 'metal', REJA);
    caja(a0, a1, y1 - 0.145, y1 - 0.12, 1.1, 1.2, 'metal', REJA);
  }
  enrejada(0.6, 3.45, 1.8, 3.5, 4);
  enrejada(8.0, 10.4, 1.85, 3.5, 3);
  enrejada(11.5, 13.9, 1.85, 3.5, 3);

  // projecting glazed bay beside the entrance
  caja(3.85, 5.0, 1.0, 1.95, 0.5, 1.2, 'concreto', BAJO);
  caja(3.92, 4.93, 1.95, H0, 0.57, 1.2, 'liso', 0x3a3d40);
  ventana('frente', 3.92, 4.93, 1.95, 3.55, 0.57, {vidrio: 0x71838f, marco: MARCO});
  ventana('izq', 0.6, 1.2, 1.95, 3.55, 3.92, {vidrio: 0x71838f, marco: MARCO});
  ventana('der', 0.6, 1.2, 1.95, 3.55, 4.93, {vidrio: 0x71838f, marco: MARCO});

  // landing, steps descending to the right, and parapets
  caja(5.2, 7.9, 0, 1.0, 0.12, 1.2, 'concreto', 0x9a8f7b);
  caja(5.05, 7.9, 0, 1.85, 0.1, 0.24, 'concreto', BAJO);
  for (let i = 0; i < 5; i++) {
    caja(7.9 + i * 0.36, 7.9 + (i + 1) * 0.36, 0, 0.84 - i * 0.165, 0.24, 1.06, 'ladrillo', 0x8d5646);
  }
  function murete(z0, z1) {
    const a = 7.9, b = 9.9, ya = 1.85, yb = 0.75;
    cuad([a, 0, z0], [b, 0, z0], [b, yb, z0], [a, ya, z0], 'concreto', BAJO);
    cuad([a, 0, z1], [b, 0, z1], [b, yb, z1], [a, ya, z1], 'concreto', BAJO);
    cuad([a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], 'concreto', 0x8a7f6e);
    cuad([b, 0, z0], [b, 0, z1], [b, yb, z1], [b, yb, z0], 'concreto', BAJO);
    cuad([a, 0, z0], [a, 0, z1], [a, ya, z1], [a, ya, z0], 'concreto', BAJO);
  }
  murete(0.1, 0.24);
  murete(1.06, 1.19);

  // ---------- Upper four storeys, overhanging ----------
  caja(X0, X1, H0, TOP, 0.7, 10, 'concreto', BEIGE);
  caja(X0, X1, H0 - 0.04, H0 + 0.02, 0.6, 1.25, 'concreto', SOFF);
  // side piers and top beam forming the beige frame
  caja(X0, 1.6, H0, PAR, 0.1, 0.72, 'concreto', BEIGE);
  caja(13.5, X1, H0, PAR, 0.1, 0.72, 'concreto', BEIGE);
  caja(1.6, 13.5, 14.22, PAR, 0.1, 0.72, 'concreto', BEIGE);
  // brick bays
  caja(1.6, 4.6, H0, 14.22, 0.5, 0.72, 'ladrillo', BRICK);
  caja(10.5, 13.5, H0, 14.22, 0.5, 0.72, 'ladrillo', BRICK);
  // dark central panel with fins
  caja(4.6, 10.5, H0, 14.22, 0.25, 0.72, 'liso', DARK);
  caja(4.54, 4.66, H0, 14.22, 0.19, 0.6, 'liso', FIN);
  caja(7.49, 7.61, H0, 14.22, 0.15, 0.3, 'liso', FIN);
  caja(10.44, 10.56, H0, 14.22, 0.19, 0.6, 'liso', FIN);

  for (let f = 0; f < 4; f++) {
    const s = H0 + 1.08 + f * P;
    const t = s + 1.48;
    // left brick bay
    ventana('frente', 1.65, 2.98, s, t, 0.5, {vidrio: vid[(f * 2 + 2) % 5], marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 3.12, 4.42, s, t, 0.5, {vidrio: vid[(f + 1) % 5], marco: MARCO, nx: 2, ny: 1});
    // dark bays
    ventana('frente', 4.86, 7.26, s - 0.03, t + 0.05, 0.25, {vidrio: vid[(f * 2 + 3) % 5], marco: MARCO, nx: 3, ny: 1});
    ventana('frente', 7.84, 10.24, s - 0.03, t + 0.05, 0.25, {vidrio: vid[(f * 3 + 1) % 5], marco: MARCO, nx: 3, ny: 1});
    // right brick bay
    ventana('frente', 10.68, 11.98, s, t, 0.5, {vidrio: vid[(f + 3) % 5], marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 12.12, 13.45, s, t, 0.5, {vidrio: vid[(f * 2) % 5], marco: MARCO, nx: 2, ny: 1});
    // small white gas vents under the windows
    [4.12, 10.98].forEach(function (x) {
      caja(x, x + 0.2, s - 0.5, s - 0.27, 0.46, 0.5, 'liso', 0xd8d4c8);
      for (let k = 0; k < 3; k++) {
        pano('frente', x + 0.03, x + 0.17, s - 0.46 + k * 0.06, s - 0.44 + k * 0.06, 0.45, 'liso', 0x8c887e);
      }
    });
  }

  // gold lettering on the dark panel
  aviso('frente', 5.25, 6.9, 4.08, 4.3, 0.235, 'EDIFICIO COOR II', {fondo: DARK, tinta: 0xd6ae3e});
  aviso('frente', 5.35, 6.8, 3.84, 4.05, 0.235, 'CRA 7 Nº 146 -81', {fondo: DARK, tinta: 0xd6ae3e});

  // ---------- Central circulation core between the two light wells ----------
  caja(6.05, 10.25, 0, TOP, 9.9, 15.4, 'concreto', 0x9f9583);
  // ---------- Rear block ----------
  caja(X0, 14.9, 0, TOP, 15.35, 25.7, 'concreto', 0xa39985);

  // roofs and parapets
  techo(X0, X1, 0.7, 10, TOP + 0.02, 'concreto', 0x77736b);
  techo(X0, 14.9, 15.35, 25.7, TOP + 0.02, 'concreto', 0x77736b);
  caja(X0, 0.28, TOP, PAR, 0.72, 10, 'concreto', BEIGE);
  caja(14.77, X1, TOP, PAR, 0.72, 10, 'concreto', BEIGE);
  caja(0.28, 6.05, TOP, PAR, 9.82, 10, 'concreto', BEIGE);
  caja(10.25, 14.77, TOP, PAR, 9.82, 10, 'concreto', BEIGE);
  caja(X0, 0.28, TOP, PAR, 15.35, 25.7, 'concreto', BEIGE);
  caja(14.72, 14.9, TOP, PAR, 15.35, 25.7, 'concreto', BEIGE);
  caja(0.28, 14.72, TOP, PAR, 25.52, 25.7, 'concreto', BEIGE);
  caja(0.28, 6.05, TOP, PAR, 15.35, 15.53, 'concreto', BEIGE);
  caja(10.25, 14.72, TOP, PAR, 15.35, 15.53, 'concreto', BEIGE);
  // thin dark coping along the front
  caja(X0, X1, PAR, PAR + 0.05, 0.08, 0.74, 'metal', 0x6d675b);
  // low stair head over the core
  caja(6.05, 10.25, TOP, 15.6, 10, 15.35, 'concreto', 0x9f9583);
  caja(6.0, 10.3, 15.6, 15.7, 9.95, 15.4, 'concreto', 0x77736b);

  // ---------- Light wells and rear facade ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 1.7 : H0 + 1.08 + (f - 1) * P;
    const y2 = y + 1.4;
    [[1.0, 2.8], [3.7, 5.3], [11.0, 12.4], [13.0, 14.3]].forEach(function (w, k) {
      const o = {vidrio: vid[(f + k) % 5], marco: MARCO, nx: 2, ny: 1};
      ventana('fondo', w[0], w[1], y, y2, 10, o);
      ventana('frente', w[0], w[1], y, y2, 15.35, o);
    });
    ventana('izq', 12.0, 13.3, y, y2, 6.05, {vidrio: 0x8fa0aa, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 12.0, 13.3, y, y2, 10.25, {vidrio: 0x8fa0aa, marco: MARCO, nx: 2, ny: 1});
    [[0.9, 2.5], [3.0, 4.4], [5.0, 7.2], [7.8, 10.0], [10.6, 12.0], [12.5, 14.1]].forEach(function (w, k) {
      ventana('fondo', w[0], w[1], y, y2, 25.7, {
        vidrio: vid[(f * 2 + k) % 5], marco: MARCO, nx: (k === 2 || k === 3) ? 3 : 2, ny: 1
      });
    });
  }
}

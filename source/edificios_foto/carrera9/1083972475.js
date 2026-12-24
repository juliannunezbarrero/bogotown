export const medidas = { ancho: 11.4, fondo: 14.6, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f8a7f, GRISCLARO = 0xa39c8c, GRISOSC = 0x77736a, ROOF = 0x5d5a55;
  const VID = 0x2b3238, MARCO = 0x25272a, NARANJA = 0xd9583a, AMARILLO = 0xe3cf35;
  const ROJO = 0x7a1f28, MORADO = 0x4a3350, BLANCO = 0xe6e2da;

  // Oblique main facade: t = metres along it from its left end, d = metres outward
  const UX = 0.9315, UZ = 0.364;
  const P = (t, y, d) => [2.5 + UX * t - UZ * d, y, 3.51 - UZ * t - UX * d];
  const quadF = (t0, t1, y0, y1, d, m, c) =>
    cuad(P(t0, y0, d), P(t1, y0, d), P(t1, y1, d), P(t0, y1, d), m, c);
  const boxF = (t0, t1, y0, y1, d0, d1, m, c) => {
    quadF(t0, t1, y0, y1, d1, m, c);
    quadF(t0, t1, y0, y1, d0, m, c);
    cuad(P(t0, y0, d0), P(t0, y0, d1), P(t0, y1, d1), P(t0, y1, d0), m, c);
    cuad(P(t1, y0, d0), P(t1, y0, d1), P(t1, y1, d1), P(t1, y1, d0), m, c);
    cuad(P(t0, y1, d0), P(t1, y1, d0), P(t1, y1, d1), P(t0, y1, d1), m, c);
    cuad(P(t0, y0, d0), P(t1, y0, d0), P(t1, y0, d1), P(t0, y0, d1), m, c);
  };
  const ventF = (cortes, y0, y1, d, marco, vidrio) => {
    const a = cortes[0], b = cortes[cortes.length - 1], g = 0.07;
    quadF(a, b, y0, y1, d + 0.02, 'vidrio', vidrio);
    boxF(a, b, y0, y0 + g, d, d + 0.07, 'metal', marco);
    boxF(a, b, y1 - g, y1, d, d + 0.07, 'metal', marco);
    for (let i = 0; i < cortes.length; i++) {
      const c = Math.min(Math.max(cortes[i], a + g / 2), b - g / 2);
      boxF(c - g / 2, c + g / 2, y0 + g, y1 - g, d, d + 0.065, 'metal', marco);
    }
  };

  // 3x5 lettering for signs on the oblique facade
  const F = {
    A: '25755', C: '74447', D: '65556', E: '74647', F: '74644', I: '72227', L: '44447',
    N: '75555', O: '75557', P: '75744', R: '65655', S: '74717', T: '72222', U: '55557', V: '55552',
    0: '75557', 1: '26227', 2: '71747', 3: '71717', 4: '55711', 5: '74717',
    6: '74757', 7: '71111', 8: '75757', 9: '75717'
  };
  const texto = (s, t0, t1, y0, y1, d, col) => {
    const px = (t1 - t0) / (s.length * 4 - 1), py = (y1 - y0) / 5;
    for (let k = 0; k < s.length; k++) {
      const g = F[s[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        const bits = Number(g[r]);
        let c = 0;
        while (c < 3) {
          if (bits & (4 >> c)) {
            let e = c;
            while (e < 3 && (bits & (4 >> e))) e++;
            const a = t0 + (k * 4 + c) * px, b = t0 + (k * 4 + e) * px;
            quadF(a, b, y1 - (r + 1) * py, y1 - r * py, d, 'liso', col);
            c = e;
          } else c++;
        }
      }
    }
  };

  // ---------- Tall grey block on the left ----------
  caja(0, 2.5, 0, 8.5, 3.5, 10.5, 'concreto', GRIS);
  caja(0, 2.5, 8.5, 8.7, 3.5, 3.7, 'concreto', GRISOSC);
  caja(0, 0.18, 8.5, 8.7, 3.7, 10.5, 'concreto', GRISOSC);
  caja(2.32, 2.5, 8.5, 8.7, 3.7, 10.5, 'concreto', GRISOSC);
  caja(0.18, 2.32, 8.5, 8.7, 10.3, 10.5, 'concreto', GRISOSC);
  techo(0.18, 2.32, 3.7, 10.3, 8.52, 'concreto', ROOF);
  ventana('frente', 0.7, 1.35, 1.2, 6.0, 3.5, {vidrio: VID, marco: MARCO, ny: 6});
  pano('frente', 0, 2.5, 0, 0.45, 3.49, 'concreto', GRISOSC);

  // ---------- Corner volume: recessed ground floor ----------
  const DG = -0.605;
  cuad([2.5, 0, 4.16], [10.4, 0, 1.07], [10.4, 2.6, 1.07], [2.5, 2.6, 4.16], 'concreto', GRISOSC);
  cuad([10.4, 0, 1.07], [10.4, 0, 5.6], [10.4, 2.6, 5.6], [10.4, 2.6, 1.07], 'concreto', GRIS);
  // ---------- Corner volume: projecting upper floor ----------
  cuad([2.5, 2.6, 3.51], [10.4, 2.6, 0.42], [10.4, 7, 0.42], [2.5, 7, 3.51], 'concreto', GRISCLARO);
  cuad([10.4, 2.6, 0.42], [10.4, 2.6, 5.6], [10.4, 7, 5.6], [10.4, 7, 0.42], 'concreto', GRIS);
  cuad([2.5, 2.6, 3.51], [10.4, 2.6, 0.42], [10.4, 2.6, 5.6], [2.5, 2.6, 5.6], 'concreto', GRISOSC);
  cuad([2.5, 7, 3.51], [10.4, 7, 0.42], [10.4, 7, 5.6], [2.5, 7, 5.6], 'concreto', ROOF);

  // Parapet of the corner volume
  boxF(0, 8.48, 7, 7.6, -0.16, 0, 'concreto', GRISCLARO);
  caja(10.24, 10.4, 7, 7.6, 0.6, 5.6, 'concreto', GRIS);

  // ---------- Rear volumes ----------
  caja(2.5, 11.2, 0, 7, 5.6, 10.5, 'concreto', GRIS);
  caja(4, 11.2, 0, 7, 10.5, 14.6, 'concreto', GRIS);
  techo(2.5, 11.05, 5.75, 10.35, 7.02, 'concreto', ROOF);
  techo(4.15, 11.05, 10.35, 14.45, 7.02, 'concreto', ROOF);
  caja(11.04, 11.2, 7, 7.6, 5.6, 14.6, 'concreto', GRIS);
  caja(10.4, 11.04, 7, 7.6, 5.6, 5.76, 'concreto', GRIS);
  caja(4, 11.04, 7, 7.6, 14.44, 14.6, 'concreto', GRIS);
  caja(4, 4.16, 7, 7.6, 10.5, 14.44, 'concreto', GRIS);
  caja(2.5, 4.16, 7, 7.6, 10.34, 10.5, 'concreto', GRIS);

  // ---------- Main facade, upper floor ----------
  ventF([0.3, 1.6, 2.65, 3.7, 5.2, 6.4, 7.6], 3.95, 5.75, 0, MARCO, VID);
  boxF(0.15, 7.7, 3.83, 3.95, 0, 0.1, 'concreto', 0xb5ad9c);
  boxF(0, 8.48, 2.6, 2.72, 0, 0.05, 'concreto', GRISOSC);

  // Parapet signs
  boxF(0.2, 2.15, 6.0, 7.35, 0, 0.06, 'liso', NARANJA);
  boxF(2.2, 4.1, 6.0, 7.35, 0, 0.06, 'liso', NARANJA);
  texto('REPUESTOS', 0.32, 2.03, 6.82, 7.18, 0.075, BLANCO);
  texto('3182861884', 0.32, 2.03, 6.2, 6.56, 0.075, BLANCO);
  texto('CELULAR', 2.32, 3.98, 6.82, 7.18, 0.075, BLANCO);
  texto('3182861884', 2.32, 3.98, 6.2, 6.56, 0.075, BLANCO);
  boxF(4.9, 6.95, 6.0, 7.5, 0, 0.06, 'liso', AMARILLO);
  texto('VENDO', 5.1, 6.75, 6.92, 7.38, 0.075, 0xb3372a);
  texto('3107825439', 5.02, 6.83, 6.52, 6.8, 0.075, 0x2a2a2a);
  texto('3182861884', 5.02, 6.83, 6.12, 6.4, 0.075, 0x2a2a2a);

  // Tall vertical orange sign at the corner, rising above the roof
  boxF(7.75, 9.15, 2.9, 8.9, 0, 0.16, 'liso', NARANJA);
  texto('REPUESTOS', 7.87, 9.03, 8.2, 8.55, 0.175, BLANCO);
  texto('PARA', 8.0, 8.9, 7.55, 7.95, 0.175, BLANCO);
  texto('REPUESTOS', 7.87, 9.03, 6.95, 7.3, 0.175, BLANCO);
  texto('VENDO', 7.95, 8.95, 6.2, 6.6, 0.175, BLANCO);
  texto('CELULAR', 7.87, 9.03, 5.0, 5.42, 0.175, BLANCO);
  texto('318', 8.05, 8.85, 4.2, 4.65, 0.175, BLANCO);
  texto('2861884', 7.87, 9.03, 3.5, 3.9, 0.175, BLANCO);

  // ---------- Main facade, ground floor ----------
  boxF(-0.1, 8.1, 2.05, 2.58, DG, DG + 0.25, 'liso', ROJO);
  texto('CAFETERIA', 3.0, 5.6, 2.16, 2.46, DG + 0.265, BLANCO);
  boxF(0.1, 1.1, 0, 2.03, DG, DG + 0.05, 'metal', 0x4b4a48);
  ventF([1.4, 2.4, 3.4], 0.5, 2.03, DG, 0x5a2428, VID);
  ventF([3.6, 4.5, 5.4], 0.05, 2.03, DG, 0x5a2428, VID);
  ventF([5.6, 6.5, 7.4], 0.5, 2.03, DG, 0x5a2428, VID);
  boxF(7.55, 8.05, 0, 2.03, DG, DG + 0.05, 'liso', ROJO);

  // ---------- Right side, corner volume ----------
  ventana('der', 1.35, 5.0, 3.95, 5.75, 10.4, {vidrio: VID, marco: MARCO, nx: 4});
  caja(10.4, 10.5, 3.83, 3.95, 1.25, 5.1, 'concreto', 0xb5ad9c);
  caja(10.4, 10.46, 2.6, 2.72, 0.45, 5.6, 'concreto', GRISOSC);
  caja(10.4, 10.44, 6.1, 7.4, 2.9, 4.6, 'liso', AMARILLO);
  aviso('der', 2.9, 4.6, 6.1, 7.4, 10.45, 'VENDO', {fondo: AMARILLO, tinta: 0xb3372a});
  ventana('der', 1.7, 4.0, 0.95, 2.35, 10.4, {vidrio: 0x3f7f8c, marco: MARCO, nx: 2});

  // ---------- Right side, grooming salon volume ----------
  ventana('der', 6.5, 13.6, 4.1, 5.75, 11.2, {vidrio: VID, marco: MARCO, nx: 6});
  caja(11.2, 11.3, 3.98, 4.1, 6.4, 13.7, 'concreto', 0xb5ad9c);
  caja(11.2, 11.36, 2.65, 3.85, 5.9, 14.1, 'liso', MORADO);
  aviso('der', 5.9, 14.1, 2.65, 3.85, 11.37, 'GROOMING SALON', {fondo: MORADO, tinta: 0xf0ecf2});
  ventana('der', 6.1, 8.3, 0.4, 2.55, 11.2, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 8.5, 9.7, 0.03, 2.55, 11.2, {vidrio: VID, marco: BLANCO});
  ventana('der', 9.9, 12.1, 0.4, 2.55, 11.2, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 12.3, 13.8, 0.03, 2.55, 11.2, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---------- Back (inferred) ----------
  rejilla(4.6, 10.8, 3.9, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.6, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0.15});
  ventana('fondo', 0.7, 1.8, 5.6, 6.8, 10.5, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Roof: shed and black water tank ----------
  caja(2.5, 5, 7, 7.75, 6.4, 9.4, 'concreto', GRISOSC);
  inclinado(2.5, 5.1, 7.78, 6.25, 8.0, 9.5, 'metal', 0x4a4845);
  cuad([5, 7.75, 6.4], [5, 7.75, 9.4], [5, 7.99, 9.4], [5, 7.79, 6.4], 'concreto', GRISOSC);
  cuad([2.5, 7.75, 9.4], [5, 7.75, 9.4], [5, 7.99, 9.4], [2.5, 7.99, 9.4], 'concreto', GRISOSC);
  caja(8.3, 9.7, 7, 7.5, 6.3, 7.7, 'concreto', GRISOSC);
  const N = 10, cx = 9, cz = 7;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const q = (ang, r, y) => [cx + r * Math.cos(ang), y, cz + r * Math.sin(ang)];
    cuad(q(a, 0.5, 7.5), q(b, 0.5, 7.5), q(b, 0.6, 8.45), q(a, 0.6, 8.45), 'liso', 0x1d1e20);
    cuad(q(a, 0.6, 8.45), q(b, 0.6, 8.45), q(b, 0.15, 8.65), q(a, 0.15, 8.65), 'liso', 0x26282a);
  }
  techo(8.88, 9.12, 6.88, 7.12, 8.65, 'liso', 0x26282a);
}

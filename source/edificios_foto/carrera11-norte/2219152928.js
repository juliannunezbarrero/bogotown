export const medidas = { ancho: 40.2, fondo: 22.1, alto: 34.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 40.2, D = 22.1, P = 2.7;
  const BL = 0xe8e8eb, SOF = 0xc6c7c0, VI = 0x47525e, VO = 0x343b43, MA = 0x24272c, RIEL = 0xdcdee0;
  const GRIS = 0x3b3d45, NEGRO = 0x1b1d21, ROOF = 0x8b8c8c;

  // ---- helpers: s = 0 front / 1 back, m = 0 left / 1 right (mirrored)
  const mx = (m, a, b) => m ? [W - b, W - a] : [a, b];
  const mz = (s, a, b) => s ? [D - b, D - a] : [a, b];
  const bajo = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  const bloque = (s, m, a, b, y0, y1, d0, d1, fondoVisto) => {
    const [x0, x1] = mx(m, a, b), [z0, z1] = mz(s, d0, d1);
    caja(x0, x1, y0, y1, z0, z1, 'liso', BL);
    if (fondoVisto) bajo(x0, x1, y0, z0, z1, SOF);
  };
  const plano = (s, m, a, b, y0, y1, d, mat, col) => {
    const [x0, x1] = mx(m, a, b);
    pano(s ? 'fondo' : 'frente', x0, x1, y0, y1, s ? D - d : d, mat, col);
  };
  const barra = (s, m, a, b, y0, y1, d, solida, col = MA) => {
    if (solida && s === 0) {
      const [x0, x1] = mx(m, a, b);
      caja(x0, x1, y0, y1, d - 0.07, d + 0.01, 'metal', col);
    } else plano(s, m, a, b, y0, y1, d - 0.02, 'metal', col);
  };

  // ---- semi-basement: dark plinth wall, shadow gap and columns
  caja(2.2, 38.0, 0, 2.15, 3.2, 18.9, 'liso', NEGRO);
  caja(1.0, 39.2, 0, 1.35, 2.6, 19.5, 'liso', GRIS);
  for (const x of [1.3, 6.6, 11.6, 16.6, 23.2, 28.2, 33.2, 38.4]) {
    caja(x, x + 0.45, 1.3, 2.12, 2.75, 3.2, 'liso', 0xb9babc);
    caja(x, x + 0.45, 1.3, 2.12, 18.9, 19.35, 'liso', 0xb9babc);
  }
  for (let x = 1.1; x < 39.1; x += 0.5)
    pano('frente', x, x + 0.04, 1.33, 2.1, 2.7, 'metal', MA);
  pano('frente', 1.0, 39.2, 1.85, 1.9, 2.69, 'metal', MA);

  // entrance under the left facade
  caja(0.9, 2.3, 0, 2.12, 13.9, 16.6, 'liso', GRIS);
  ventana('izq', 14.1, 16.4, 0.05, 2.0, 0.9, { vidrio: VO, marco: MA, nx: 3 });

  // ---- main body
  caja(1.6, 38.6, 2.1, 32.5, 2.35, 19.75, 'liso', BL);
  bajo(0.56, 39.64, 2.1, 2.12, 19.98, SOF);
  techo(1.6, 38.6, 2.35, 19.75, 32.52, 'concreto', ROOF);

  // ---- front and back facades
  for (let s = 0; s < 2; s++) {
    const cara = s ? 'fondo' : 'frente';
    // central projecting volume (hangs over the first floor)
    {
      const [z0, z1] = mz(s, 0.25, 2.4);
      caja(9.65, 30.55, 5.2, 32.5, z0, z1, 'liso', BL);
      techo(9.65, 30.55, z0, z1, 32.53, 'concreto', ROOF);
      const [q0, q1] = mz(s, 0.02, 2.35);
      bajo(7.27, 32.93, 5.19, q0, q1, SOF);
    }
    // beams between double-height modules
    bloque(s, 0, 9.45, 30.75, 5.2, 6.1, 0, 0.25, false);
    for (let k = 0; k < 5; k++) {
      const y = 10.85 + 5.4 * k;
      bloque(s, 0, 9.45, 30.75, y, y + 0.65, 0, 0.25, true);
    }

    for (let m = 0; m < 2; m++) {
      // ---- wing: alternating white bands and ribbon windows
      bloque(s, m, 0.55, 13.6, 2.1, 3.7, 2.1, 2.35, false);
      bloque(s, m, 0.55, 7.25, 5.2, 6.65, 2.1, 2.35, true);
      for (let k = 0; k < 10; k++) {
        const y = 8.0 + P * k;
        bloque(s, m, 0.55, 7.25, y, k === 9 ? 32.9 : y + 1.35, 2.1, 2.35, true);
        const a = 0.58, b = 7.25, y0 = 6.65 + P * k, L = b - a;
        plano(s, m, a, b, y0, y, 2.33, 'vidrio', VI);
        barra(s, m, a, b, y0, y0 + 0.06, 2.33, false);
        barra(s, m, a, b, y - 0.06, y, 2.33, false);
        // only the central mullion group has relief; end jambs are flat
        for (const f of [0, 0.475, 0.53, 0.58, 0.99])
          barra(s, m, a + f * L, a + f * L + 0.07, y0, y, 2.33, f > 0 && f < 0.9);
      }

      // ---- first floor ribbon, lower sill towards the middle
      plano(s, m, 0.58, 13.6, 3.7, 5.2, 2.33, 'vidrio', VO);
      plano(s, m, 13.6, 20.1, 2.95, 5.2, 2.33, 'vidrio', VO);
      bloque(s, m, 13.6, 20.1, 2.1, 2.95, 2.1, 2.35, false);
      for (const x of [0.58, 3.0, 5.6, 8.2, 10.8, 13.0, 13.3])
        barra(s, m, x, x + 0.07, 3.7, 5.2, 2.33, true);
      for (const x of [13.6, 16.2, 18.8])
        barra(s, m, x, x + 0.07, 2.95, 5.2, 2.33, true);
      barra(s, m, 0.58, 13.6, 3.7, 3.77, 2.33, true);
      barra(s, m, 0.58, 20.1, 5.12, 5.2, 2.33, true);
      barra(s, m, 13.6, 20.1, 2.95, 3.02, 2.33, true);
      barra(s, m, 13.6, 20.1, 3.7, 3.77, 2.33, true);

      // ---- corner pillar, structural column, balcony back wall
      bloque(s, m, 7.25, 8.05, 5.2, 33.1, 0, 0.7, false);
      bloque(s, m, 16.1, 16.95, 5.2, 33.1, 0, 0.25, false);
      bloque(s, m, 7.25, 9.65, 5.2, 32.9, 2.1, 2.36, false);

      // balcony slabs
      bloque(s, m, 7.27, 9.46, 5.2, 6.1, 0.04, 2.1, false);
      for (let k = 0; k < 10; k++) {
        const y = 8.15 + P * k;
        bloque(s, m, 7.27, 9.66, y, k === 9 ? 33.1 : y + 0.65, 0.04, 2.1, true);
      }

      for (let k = 0; k < 10; k++) {
        const f = 6.1 + P * k, techoY = f + 2.05;
        // some balconies are glazed in; their inner door is a plain pane
        const cerrado = s === 0 && (k === 0 || k === 2 || k === 3 || k === 7);
        const [dx0, dx1] = mx(m, 7.75, 9.3);
        if (s === 0 && !cerrado)
          ventana(cara, dx0, dx1, f, f + 1.95, 2.1, { vidrio: VO, marco: MA, nx: 2 });
        else plano(s, m, 7.75, 9.3, f, f + 1.95, 2.08, 'vidrio', VO);
        if (cerrado) {
          const [gx0, gx1] = mx(m, 8.05, 9.45);
          ventana(cara, gx0, gx1, f, techoY, 0.3, { vidrio: VI, marco: MA, nx: 2 });
        }
        // white tubular rails, front and side
        for (let r = 0; r < 3; r++) {
          const y = f + 0.25 + r * 0.27;
          barra(s, m, 8.05, 9.45, y, y + 0.05, 0.16, true, RIEL);
          const [z0, z1] = mz(s, 0.7, 2.1);
          pano(m ? 'der' : 'izq', z0, z1, y, y + 0.05, m ? W - 7.33 : 7.33, 'metal', RIEL);
        }
        // white box panel, with the clerestory strip over it
        const alta = k % 2 === 1;
        const s0 = f + 1.4;
        bloque(s, m, 9.45, 12.45, alta ? f - 0.65 : f, s0, 0, 2.1, alta);
        plano(s, m, 9.65, 12.45, s0, techoY, 0.23, 'vidrio', VI);
        const [z0, z1] = mz(s, 0.25, 2.1);
        pano(m ? 'der' : 'izq', z0, z1, s0, techoY, m ? W - 9.63 : 9.63, 'vidrio', VI);
        barra(s, m, 9.65, 12.45, techoY - 0.06, techoY, 0.23, false);
        for (const x of [9.65, 11.85, 12.12])
          barra(s, m, x, x + 0.06, s0, techoY, 0.23, false);
      }

      // ---- double-height side glazing
      for (let k = 0; k < 5; k++) {
        const y0 = 6.1 + 5.4 * k, y1 = y0 + 4.75;
        plano(s, m, 12.45, 16.1, y0, y1, 0.22, 'vidrio', VI);
        for (const h of [0, 0.6, 2.05, 3.4, 4.68])
          barra(s, m, 12.45, 16.1, y0 + h, y0 + h + 0.07, 0.22, true);
        for (const x of [12.45, 12.78, 15.7, 16.03])
          barra(s, m, x, x + 0.07, y0, y1, 0.22, true);
      }
    }

    // ---- double-height central glazing
    for (let k = 0; k < 5; k++) {
      const y0 = 6.1 + 5.4 * k, y1 = y0 + 4.75;
      plano(s, 0, 16.95, 23.25, y0, y1, 0.22, 'vidrio', VI);
      for (const h of [0, 0.6, 2.05, 3.4, 4.68])
        barra(s, 0, 16.95, 23.25, y0 + h, y0 + h + 0.07, 0.22, true);
      for (const x of [16.95, 17.28, 20.07, 20.4, 22.85, 23.18])
        barra(s, 0, x, x + 0.07, y0, y1, 0.22, true);
      // extra thin mullion beside the middle one, only on alternate panes
      barra(s, 0, 20.24, 20.29, y0, y0 + 2.05, 0.22, true);
      barra(s, 0, 20.24, 20.29, y0 + 3.4, y1, 0.22, true);
    }
  }

  // ---- side facades: piers, tall fins and three balcony bays
  const bahias = [
    { a: 5.0, b: 9.5, g: 1.0, n: 4 },
    { a: 10.2, b: 13.2, g: 1.6, n: 3 },
    { a: 13.9, b: 16.6, g: 1.0, n: 2 }
  ];
  for (let m = 0; m < 2; m++) {
    const cara = m ? 'der' : 'izq';
    const X = v => m ? W - v : v;
    const lado = (a, b, y0, y1, z0, z1, ver) => {
      const [x0, x1] = mx(m, a, b);
      caja(x0, x1, y0, y1, z0, z1, 'liso', BL);
      if (ver) bajo(x0, x1, y0, z0, z1, SOF);
    };
    // solid end piers
    lado(0.55, 1.62, 2.1, 32.9, 2.35, 5.0, false);
    lado(0.55, 1.62, 2.1, 32.9, 16.6, 19.75, false);
    // fins rising above the roof
    for (const z of [9.5, 13.2]) {
      lado(0.18, 2.5, 2.1, 34.15, z, z + 0.7, true);
      const [x0, x1] = mx(m, 0.18, 2.5);
      caja(x0, x1, 34.15, 34.25, z, z + 0.7, 'metal', 0x55585c);
    }
    for (const { a, b, g, n } of bahias) {
      if (g < 1.6) lado(g, 1.62, 2.1, 32.6, a, b, false);
      const vidriera = (y0, y1) => {
        if (m === 0) {
          ventana(cara, a, b, y0, y1, X(g), { vidrio: VI, marco: MA, nx: n });
        } else {
          pano(cara, a, b, y0, y1, X(g - 0.02), 'vidrio', VI);
          pano(cara, a, b, y1 - 0.07, y1, X(g - 0.04), 'metal', MA);
          for (let i = 0; i <= n; i++) {
            const z = a + (b - a - 0.07) * i / n;
            pano(cara, z, z + 0.07, y0, y1, X(g - 0.04), 'metal', MA);
          }
        }
      };
      // first floor
      lado(0.6, 1.62, 2.1, 3.0, a, b, false);
      vidriera(3.0, 5.2);
      lado(0.6, 1.62, 5.2, 6.1, a, b, true);
      for (let k = 0; k < 10; k++) {
        const f = 6.1 + P * k, t = f + 2.05;
        vidriera(f, t);
        lado(0.6, 1.62, t, k === 9 ? 32.9 : t + 0.65, a, b, true);
        for (let r = 0; r < 3; r++) {
          const y = f + 0.25 + r * 0.29;
          if (m === 0) caja(0.66, 0.71, y, y + 0.05, a, b, 'metal', RIEL);
          else pano(cara, a, b, y, y + 0.05, X(0.68), 'metal', RIEL);
        }
      }
    }
    // small windows near the back corner (flat frame + pane on the right side)
    for (let k = 0; k < 11; k++) {
      const y = 3.75 + (k ? 0.2 : 0) + P * k;
      if (m === 0) {
        ventana(cara, 18.3, 19.5, y, y + 1.35, X(0.55), { vidrio: VI, marco: MA });
      } else {
        pano(cara, 18.3, 19.5, y, y + 1.35, X(0.53), 'metal', MA);
        pano(cara, 18.37, 19.43, y + 0.07, y + 1.28, X(0.51), 'vidrio', VI);
      }
    }
  }

  // ---- roof: lift / stair housing
  caja(16.5, 23.7, 32.5, 34.2, 8.2, 13.9, 'liso', 0xd8d8da);
  techo(16.5, 23.7, 8.2, 13.9, 34.22, 'concreto', ROOF);

  // ---- street name plates at the corner
  aviso('frente', 0.75, 1.4, 2.95, 3.25, 2.08, 'Calle', { fondo: 0x1f5b4c, tinta: 0xffffff });
  aviso('izq', 2.9, 3.55, 2.95, 3.25, 0.53, 'Carrera', { fondo: 0x1f5b4c, tinta: 0xffffff });
}

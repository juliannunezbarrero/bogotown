export const medidas = { ancho: 28.8, fondo: 25.0, alto: 34.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 28.8, K = 30.5;            // symmetry: x' = W - x, z' = K - z
  const B = 2.8, H = 2.6, N = 11;      // ground floor, storey height, upper floors
  const T = B + H * N;                 // top of the last floor (31.4)
  const TOP = 32.5;
  const BLANCO = 0xd9dade, LAD = 0x6e5650, LADG = 0x7a665f, NARANJA = 0x9c5c46;
  const OSC = 0x3d4245, MARCO = 0x2e2c2b, VID = 0x66757c, VIDB = 0x93a5ad, ROOF = 0x8b8984;

  // Mirroring helpers: s = right half, b = back half
  const box = (s, b, x0, x1, y0, y1, z0, z1, m, c) => caja(
    s ? W - x1 : x0, s ? W - x0 : x1, y0, y1,
    b ? K - z1 : z0, b ? K - z0 : z1, m, c);
  const winX = (s, b, x0, x1, y0, y1, z, o) => ventana(
    b ? 'fondo' : 'frente', s ? W - x1 : x0, s ? W - x0 : x1, y0, y1, b ? K - z : z, o);
  const winZ = (s, b, z0, z1, y0, y1, x, o) => ventana(
    s ? 'der' : 'izq', b ? K - z1 : z0, b ? K - z0 : z1, y0, y1, s ? W - x : x, o);
  const soffit = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- Ground floor ----------
  caja(7.4, 21.4, 0, B, 5.6, 23.1, 'ladrillo', NARANJA);
  for (const s of [0, 1]) {
    box(s, 0, 0.5, 7.4, 0, B, 5.75, 24.6, 'ladrillo', LADG);
    // high horizontal openings
    winX(s, 0, 8.0, 14.0, 2.12, 2.68, 5.6, { vidrio: 0x2c3234, marco: MARCO, nx: 4 });
    winX(s, 0, 4.0, 6.6, 2.05, 2.65, 5.75, { vidrio: 0x2c3234, marco: MARCO, nx: 2 });
    winZ(s, 0, 14.0, 16.5, 1.3, 2.4, 0.5, { vidrio: 0x2c3234, marco: MARCO, nx: 2 });
  }
  // rear entrance
  ventana('fondo', 13.2, 15.6, 0.05, 2.35, 23.1, { vidrio: 0x4a585d, marco: MARCO, nx: 2 });
  caja(12.8, 16.0, 2.45, 2.65, 23.0, 23.45, 'concreto', BLANCO);

  // ---------- Main brick core ----------
  caja(1.1, 27.7, B, T, 6.3, 23.2, 'ladrillo', LAD);
  caja(3.3, 25.5, T, TOP, 6.3, 23.2, 'ladrillo', LAD);

  for (const s of [0, 1]) {
    // brick crown above the white side walls
    box(s, 0, 0.3, 3.3, T, TOP, 5.55, 24.95, 'ladrillo', LAD);
    const xa = s ? W - 1.1 : 0.3, xb = s ? W - 0.3 : 1.1;
    soffit(xa, xb, 13.5, 17.0, T, 'ladrillo', LAD);
    // brick strip at the back
    box(s, 0, 3.3, 7.3, B, TOP, 23.1, 24.5, 'ladrillo', LAD);
    soffit(s ? W - 7.3 : 3.3, s ? W - 3.3 : 7.3, 23.1, 24.5, B, 'ladrillo', LAD);

    // side strip: wide windows in the brick recess
    for (let f = 0; f < N; f++) {
      const y = B + f * H;
      winZ(s, 0, 13.65, 16.85, y + 0.95, y + 2.45, 1.1, { vidrio: VID, marco: MARCO, nx: 2 });
    }

    for (const b of [0, 1]) {
      // white side wall
      box(s, b, 0.3, 3.3, B, T, 6.9, 13.5, 'concreto', BLANCO);
      // pier closing the corner windows, and dark core behind their glass
      box(s, b, 3.0, 3.3, B, T, 5.55, 6.95, 'concreto', BLANCO);
      box(s, b, 0.55, 3.05, B, T, 5.8, 6.95, 'liso', OSC);
      const z0 = b ? K - 6.9 : 5.55, z1 = b ? K - 5.55 : 6.9;
      soffit(s ? W - 3.3 : 0.3, s ? W - 0.3 : 3.3, z0, z1, B, 'concreto', BLANCO);

      for (let f = 0; f < N; f++) {
        const y = B + f * H;
        // corner window: white spandrel wrapping the corner, recessed glass
        box(s, b, 0.3, 3.05, y, y + 1.05, 5.55, 6.95, 'concreto', BLANCO);
        winX(s, b, 0.55, 3.0, y + 1.05, y + 2.58, 5.8, { vidrio: VID, marco: MARCO, nx: 2 });
        winZ(s, b, 5.8, 6.9, y + 1.05, y + 2.58, 0.55, { vidrio: VID, marco: MARCO });
        // brick strip window beside the corner
        winX(s, b, 4.2, 6.5, y + 0.95, y + 2.45, b ? 6.0 : 6.3, { vidrio: VID, marco: MARCO });
        // side wall: large windows on the top two floors, small ones below
        if (f >= N - 2) {
          winZ(s, b, 10.6, 13.2, y + 0.9, y + 2.35, 0.3, { vidrio: VID, marco: MARCO, nx: 2 });
        } else if (!b) {
          winZ(s, b, 12.0, 12.7, y + 1.3, y + 1.95, 0.3, { vidrio: 0x34393b, marco: MARCO });
        }
      }
    }

    // ---------- Projecting enclosed balconies ----------
    box(s, 0, 7.55, 11.95, B, T, 4.7, 6.35, 'liso', OSC);
    box(s, 0, 7.4, 12.1, T - 0.1, 32.2, 4.5, 6.6, 'concreto', BLANCO);
    soffit(s ? W - 12.1 : 7.4, s ? W - 7.4 : 12.1, 4.5, 6.3, B, 'concreto', BLANCO);
    soffit(s ? W - 12.1 : 7.4, s ? W - 7.4 : 12.1, 4.5, 6.3, T - 0.1, 'concreto', BLANCO);
    for (let f = 0; f < N; f++) {
      const y = B + f * H;
      const yt = f === N - 1 ? y + 2.48 : y + 2.6;
      box(s, 0, 7.4, 12.1, y, y + 0.9, 4.5, 6.35, 'concreto', BLANCO);
      // dark handrail on the parapet
      box(s, 0, 7.42, 12.08, y + 0.9, y + 1.02, 4.52, 4.58, 'metal', MARCO);
      winX(s, 0, 7.55, 11.95, y + 0.9, yt, 4.7, { vidrio: VIDB, marco: 0x4b4f50, grosor: 0.05, nx: 4 });
      winZ(s, 0, 4.7, 6.28, y + 0.9, yt, 7.55, { vidrio: VIDB, marco: 0x4b4f50, grosor: 0.05 });
      // inner side of the balcony, facing the central recess
      ventana(s ? 'izq' : 'der', 4.7, 6.28, y + 0.9, yt, s ? W - 11.95 : 11.95,
        { vidrio: VIDB, marco: 0x4b4f50, grosor: 0.05 });

      // central recess: brick spandrels and wide windows either side of the column
      winX(s, 0, 12.3, 14.02, y + 0.85, y + 2.4, 6.3, { vidrio: 0x8a8678, marco: MARCO });

      // rear, central part: white bands with wide windows
      caja(s ? 16.7 : 7.4, s ? 21.4 : 12.1, y, y + 0.9, 23.15, 23.48, 'concreto', BLANCO);
      ventana('fondo', s ? 16.8 : 7.5, s ? 21.3 : 12.0, y + 0.9, y + 2.5, 23.2,
        { vidrio: VIDB, marco: 0x4b4f50, nx: 3 });
    }
  }

  // white central columns, front and rear
  caja(14.12, 14.68, B, T, 6.02, 6.35, 'concreto', BLANCO);
  caja(14.12, 14.68, B, T, 23.15, 23.45, 'concreto', BLANCO);
  for (let f = 0; f < N; f++) {
    const y = B + f * H;
    ventana('fondo', 12.5, 13.9, y + 1.0, y + 2.3, 23.2, { vidrio: VID, marco: MARCO });
    ventana('fondo', 14.9, 16.3, y + 1.0, y + 2.3, 23.2, { vidrio: VID, marco: MARCO });
  }

  // ---------- Roof ----------
  techo(3.3, 25.5, 6.6, 22.9, TOP + 0.02, 'concreto', ROOF);
  techo(0.6, 3.3, 5.85, 24.65, TOP + 0.02, 'concreto', ROOF);
  techo(25.5, 28.2, 5.85, 24.65, TOP + 0.02, 'concreto', ROOF);
  // lift and stair housing, set back from the street
  caja(11.9, 16.9, TOP, 34.5, 13.0, 18.0, 'ladrillo', LAD);
  caja(11.8, 17.0, 34.4, 34.6, 12.9, 18.1, 'concreto', 0xb9b7b2);
}

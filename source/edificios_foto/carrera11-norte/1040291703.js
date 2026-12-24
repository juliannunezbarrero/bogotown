export const medidas = { ancho: 28.4, fondo: 25.3, alto: 36.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 28.4, D = 25, N = 11;
  const BL = 0xe6e7e8, LA = 0x74544c, LB = 0x614840, MA = 0x2b2a2b, RF = 0x85857f;
  const VID = [0x8b9599, 0xa09a8f, 0x7b878d, 0x969a98, 0x6b767c];
  const BASE = 2.8, TOP = 34.8, ROOF = 34.1;
  const sill = i => 4.2 + 2.8 * i;
  const head = i => sill(i) + 1.45;
  const g0 = i => sill(i) - 0.4;
  const g1 = i => sill(i) + 1.25;
  const yLad = sill(9) - 0.3; // the two top floors are clad in brick
  const vid = k => VID[k % VID.length];

  // Mirrored helpers: sx = right half, sz = back half
  function box(sx, sz, x0, x1, y0, y1, z0, z1, m, c) {
    caja(sx ? W - x1 : x0, sx ? W - x0 : x1, y0, y1, sz ? D - z1 : z0, sz ? D - z0 : z1, m, c);
  }
  function winF(sx, sz, x0, x1, y0, y1, z, o) {
    ventana(sz ? 'fondo' : 'frente', sx ? W - x1 : x0, sx ? W - x0 : x1, y0, y1, sz ? D - z : z, o);
  }
  function winS(sx, z0, z1, y0, y1, x, o) {
    ventana(sx ? 'der' : 'izq', z0, z1, y0, y1, sx ? W - x : x, o);
  }

  // ---------- Main volumes ----------
  caja(7, 21.4, 0, ROOF, 4.7, 23.6, 'ladrillo', LA);
  for (let sx = 0; sx < 2; sx++) {
    box(sx, 0, 0.9, 7, 0, ROOF, 0.6, 24.4, 'liso', BL);
  }

  // ---------- Front and back ----------
  for (let sz = 0; sz < 2; sz++) {
    const rz = sz ? 1.4 : 4.7;    // recessed central wall
    const zf = sz ? -0.2 : -1.3;  // balcony front
    const cz = sz ? 0.9 : 0.3;    // wall behind the balconies
    const pz = sz ? 0.0 : -0.5;   // white side pier

    for (let sx = 0; sx < 2; sx++) {
      // brick base, brick strip and white pier of the wing
      box(sx, sz, 0.9, 7, 0, BASE, 0, 0.6, 'ladrillo', LB);
      box(sx, sz, 4.6, 7, BASE, TOP, 0, 0.6, 'ladrillo', LA);
      box(sx, sz, 3.9, 4.6, BASE, yLad, 0, 0.6, 'liso', BL);
      box(sx, sz, 3.9, 4.6, yLad, TOP, 0, 0.6, 'ladrillo', LA);
      box(sx, sz, 0.9, 3.9, head(N - 1), TOP, 0, 0.6, 'ladrillo', LA);

      for (let i = 0; i < N; i++) {
        // white spandrel; the window is set back in a notch open at the corner
        box(sx, sz, 0.9, 3.9, i ? head(i - 1) : BASE, sill(i), 0, 0.6, 'liso', BL);
        winF(sx, sz, 1.0, 3.86, sill(i), head(i), 0.6,
          sz ? { vidrio: vid(i * 2 + sx), marco: MA } : { vidrio: vid(i * 2 + sx), marco: MA, nx: 2 });
        if (i < 9) {
          winF(sx, sz, 4.7, 6.9, sill(i), head(i), 0,
            sz ? { vidrio: vid(i + 1 + sx), marco: MA } : { vidrio: vid(i + 1 + sx), marco: MA, nx: 2 });
        }
      }

      // balcony tower at the corner of the recess
      box(sx, sz, 7, 11.4, 2.65, 35.3, cz, rz + 0.1, 'liso', BL);
      box(sx, sz, 7, 7.3, 2.65, 35.3, pz, cz, 'liso', BL);
      for (let i = 0; i < N; i++) {
        box(sx, sz, 7.2, 11.7, i ? g1(i - 1) : 2.65, g0(i), zf, cz, 'liso', BL);
        const abierto = !sz && !sx && i === 1;
        if (abierto) {
          winF(sx, sz, 7.5, 11.2, g0(i), g1(i) - 0.1, cz, { vidrio: 0x7b878d, marco: MA, nx: 3 });
          baranda('frente', 7.25, 11.65, g0(i), zf + 0.08, { alto: 0.6, color: MA, cada: 1.1 });
          baranda('izq', zf + 0.08, cz, g0(i), 7.25, { alto: 0.6, color: MA, cada: 0.9 });
        } else {
          box(sx, sz, 7.32, 11.6, g0(i), g1(i), zf + 0.1, cz, 'vidrio', i % 3 === 1 ? 0xa9b4b8 : 0x8c9ba3);
          box(sx, sz, 7.14, 11.76, g0(i) + 0.2, g0(i) + 0.29, zf - 0.05, zf + 0.12, 'metal', MA);
          if (!sz) {
            box(sx, sz, 7.14, 7.33, g0(i) + 0.2, g0(i) + 0.29, zf + 0.12, pz, 'metal', MA);
            for (let k = 1; k < 4; k++) {
              const xm = 7.32 + k * 1.07;
              const xr = sx ? W - xm : xm;
              pano('frente', xr - 0.025, xr + 0.025, g0(i), g1(i), zf + 0.08, 'metal', 0x4a4d50);
            }
          }
        }
      }
      box(sx, sz, 7.2, 11.7, g1(N - 1), 35.3, zf, cz, 'liso', BL);

      // recessed central strip
      for (let i = 0; i < N; i++) {
        winF(sx, sz, 11.8, 13.85, sill(i) - 0.2, head(i), rz,
          sz ? { vidrio: vid(i + 3 * sx), marco: MA } : { vidrio: vid(i + 3 * sx), marco: MA, nx: 2 });
      }
      winF(sx, sz, 11.8, 13.7, 1.6, 2.45, rz, { vidrio: 0x3c4347, marco: MA, nx: 2 });

      // long, low ground-floor window under a dark canopy
      winF(sx, sz, 2.0, 6.6, 1.95, 2.5, 0, { vidrio: 0x3c4347, marco: MA, nx: 4 });
      box(sx, sz, 1.85, 6.75, 2.55, 2.75, sz ? -0.2 : -0.35, 0.05, 'metal', 0x353230);
    }
    // central white fin and central parapet
    box(0, sz, 13.95, 14.45, BASE, 35.0, rz - 0.5, rz + 0.1, 'liso', BL);
    box(0, sz, 11.4, 17.0, ROOF - 0.1, TOP, rz, rz + 0.25, 'ladrillo', LA);
  }

  // ---------- Side facades ----------
  for (let sx = 0; sx < 2; sx++) {
    const P = 0.86;
    // base and brick strips
    box(sx, 0, P, 1.0, 0, BASE, 0, 25, 'ladrillo', LB);
    box(sx, 0, P, 1.0, BASE, TOP, 5.3, 8.4, 'ladrillo', LA);
    box(sx, 0, P, 1.0, BASE, TOP, 13, 16, 'ladrillo', LA);
    box(sx, 0, P, 1.0, BASE, TOP, 20, 20.8, 'ladrillo', LA);
    box(sx, 0, P, 1.0, yLad, head(N - 1), 2.6, 5.3, 'ladrillo', LA);
    box(sx, 0, P, 1.0, yLad, head(N - 1), 20.8, 24.4, 'ladrillo', LA);
    // parapets
    box(sx, 0, P, 1.15, head(N - 1), TOP, 0, 5.3, 'ladrillo', LA);
    box(sx, 0, P, 1.15, head(N - 1), TOP, 20.8, 25, 'ladrillo', LA);
    // tall white fin
    box(sx, 0, 0.12, 1.6, 0, 35.6, 8.4, 10.8, 'liso', BL);
    // continuous glazed bay
    box(sx, 0, 0.45, 1.0, BASE, 34.4, 10.8, 13, 'vidrio', 0x66727a);
    box(sx, 0, 0.4, 1.2, 34.4, 35.1, 10.8, 13.05, 'liso', BL);
    box(sx, 0, 0.4, 1.0, BASE - 0.2, BASE + 0.1, 10.8, 13.05, 'metal', MA);
    const cara = sx ? 'der' : 'izq';
    const pb = sx ? W - 0.43 : 0.43;
    for (let k = 0; k < 4; k++) {
      const z = 10.83 + k * 0.7;
      pano(cara, z, z + 0.06, BASE, 34.4, pb, 'metal', MA);
    }

    for (let i = 0; i < N; i++) {
      // bay bands
      pano(cara, 10.8, 13, sill(i) - 0.5, sill(i) - 0.38, pb, 'metal', MA);
      pano(cara, 10.8, 13, head(i), head(i) + 0.1, pb, 'metal', MA);
      // brick strip windows
      winS(sx, 5.45, 8.25, sill(i), head(i), P, { vidrio: vid(i + 2), marco: MA, nx: 2 });
      winS(sx, 13.2, 15.8, sill(i), head(i), P, { vidrio: vid(i + 4), marco: MA });
      if (i < 9) {
        // small square windows in the white wall
        winS(sx, 4.2, 4.85, sill(i) + 0.3, sill(i) + 0.95, 0.9, { vidrio: 0x4a5358, marco: MA });
      } else {
        winS(sx, 2.95, 5.1, sill(i), head(i), P, { vidrio: vid(i), marco: MA });
        winS(sx, 21.2, 23.6, sill(i), head(i), P, { vidrio: vid(i + 1), marco: MA });
      }
      // glazed balconies
      box(sx, 0, 0.08, 0.95, i ? g1(i - 1) : 2.65, g0(i), 16, 20, 'liso', BL);
      box(sx, 0, 0.17, 0.95, g0(i), g1(i), 16.1, 19.9, 'vidrio', i % 3 === 2 ? 0xa9b4b8 : 0x8c9ba3);
      box(sx, 0, 0.03, 0.18, g0(i) + 0.2, g0(i) + 0.29, 15.95, 20.05, 'metal', MA);
      const pv = sx ? W - 0.15 : 0.15;
      pano(cara, 17.35, 17.4, g0(i), g1(i), pv, 'metal', 0x4a4d50);
      pano(cara, 18.6, 18.65, g0(i), g1(i), pv, 'metal', 0x4a4d50);
    }
    box(sx, 0, 0.08, 1.6, g1(N - 1), 35.4, 16, 20, 'liso', BL);

    // low ground-floor windows
    winS(sx, 5.6, 8.1, 1.8, 2.5, P, { vidrio: 0x3c4347, marco: MA, nx: 3 });
    winS(sx, 13.4, 15.6, 1.8, 2.5, P, { vidrio: 0x3c4347, marco: MA, nx: 3 });
  }
  // side entrance under the glazed bay
  ventana('izq', 11.0, 12.8, 0.05, 2.4, 0.86, { vidrio: 0x3c4347, marco: MA, nx: 2 });

  // ---------- Roof ----------
  techo(1.15, 7, 0.6, 24.4, ROOF + 0.02, 'concreto', RF);
  techo(21.4, 27.25, 0.6, 24.4, ROOF + 0.02, 'concreto', RF);
  techo(7, 21.4, 4.95, 23.35, ROOF + 0.02, 'concreto', RF);
  // lift and machine room
  caja(11, 17.4, ROOF, 36.7, 10.5, 16.5, 'ladrillo', LA);
  caja(10.85, 17.55, 36.7, 36.9, 10.35, 16.65, 'concreto', 0xc9c9c6);
  ventana('frente', 12.5, 15.9, 35.2, 36.1, 10.5, { vidrio: 0x59646a, marco: MA, nx: 3 });
  // small vents beside the right-hand balcony tower
  caja(16.2, 16.8, ROOF, 35.9, 5.3, 5.9, 'concreto', 0x6a6a6a);
  caja(16.1, 16.9, 35.9, 36.05, 5.2, 6.0, 'metal', 0x4a4a4a);
}

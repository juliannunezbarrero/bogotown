export const medidas = { ancho: 113.5, fondo: 24.2, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb5785a, BRICK2 = 0xa96e52, COPING = 0x8f5f49, OLIVE = 0x6b6350;
  const GLASS = 0x7d8a90, DARK = 0x4a5256, FRAME = 0xc4c5c0, ROOF = 0x8b8780;
  const N = 7, X0 = 0.1, W = 113.3 / N, D = 13.5;
  const H = 15.3, TOP = 15.9, T = 0.25;
  // staggered blocks: depth of each facade plane
  const off = [5, 0, 0.8, 2.6, 5.2, 7.9, 10.6];
  const wy = f => 1.15 + f * 2.5; // sill of floor f (0 = ground)
  const WH = 1.35;

  for (let b = 0; b < N; b++) {
    const x = X0 + b * W, xe = x + W, z = off[b], zb = z + D;

    // massing, parapets and roof
    caja(x, xe, 0, H, z, zb, 'ladrillo', BRICK);
    techo(x + T, xe - T, z + T, zb - T, H + 0.02, 'concreto', ROOF);
    caja(x, xe, H, TOP, z, z + T, 'ladrillo', BRICK);
    caja(x, xe, H, TOP, zb - T, zb, 'ladrillo', BRICK);
    caja(x, x + T, H, TOP, z + T, zb - T, 'ladrillo', BRICK);
    caja(xe - T, xe, H, TOP, z + T, zb - T, 'ladrillo', BRICK);
    caja(x, xe, TOP, TOP + 0.08, z - 0.04, z + T, 'ladrillo', COPING);
    caja(x, xe, 0, 0.3, z - 0.05, z, 'concreto', 0x8a7d70);

    // brick stair and chimney volume above the roof
    caja(x + 7.2, x + 9.6, H, 17.3, z + 1.6, z + 4.6, 'ladrillo', BRICK2);
    caja(x + 7.1, x + 9.7, 17.3, 17.4, z + 1.5, z + 4.7, 'concreto', COPING);

    // main facade: alternating wide and narrow rows, mirrored about the centre
    for (let f = 0; f < 6; f++) {
      const y0 = wy(f), y1 = y0 + WH;
      if (f % 2 === 1) {
        ventana('frente', x + 1.1, x + 6.9, y0, y1, z, { vidrio: GLASS, marco: FRAME, nx: 4 });
        ventana('frente', x + 9.8, x + 15.3, y0, y1, z, { vidrio: GLASS, marco: FRAME, nx: 4 });
      } else {
        const g = f === 0 ? DARK : GLASS;
        ventana('frente', x + 4.3, x + 6.9, y0, y1, z, { vidrio: g, marco: FRAME, nx: 3 });
        ventana('frente', x + 9.8, x + 12.4, y0, y1, z, { vidrio: g, marco: FRAME, nx: 3 });
        // slatted service windows
        ventana('frente', x + 1.2, x + 3.1, y0 + 0.15, y1, z, { vidrio: DARK, marco: 0xb3aa98, nx: 4 });
        ventana('frente', x + 13.4, x + 15.2, y0 + 0.15, y1, z, { vidrio: DARK, marco: 0xb3aa98, nx: 4 });
        // olive spandrels linking each narrow window to the wide one above
        const s1 = wy(f + 1);
        pano('frente', x + 4.3, x + 6.9, y1, s1, z - 0.025, 'liso', OLIVE);
        pano('frente', x + 9.8, x + 12.4, y1, s1, z - 0.025, 'liso', OLIVE);
        if (f > 0) {
          ventana('frente', x + 7.8, x + 8.8, y0 + 0.05, y1, z, { vidrio: DARK, marco: 0x77716a });
        }
      }
    }

    // discreet ground-floor entrance on the block axis
    ventana('frente', x + 7.65, x + 8.95, 0.3, 2.5, z, { vidrio: DARK, marco: 0x4b443d, nx: 2 });

    // back facade
    for (let f = 0; f < 6; f++) {
      const y0 = wy(f), y1 = y0 + WH;
      const w = f % 2 === 1 ? 4.8 : 2.8;
      ventana('fondo', x + 1.8, x + 1.8 + w, y0, y1, zb, { vidrio: GLASS, marco: FRAME });
      ventana('fondo', xe - 1.8 - w, xe - 1.8, y0, y1, zb, { vidrio: GLASS, marco: FRAME });
      if (f % 2 === 0) {
        pano('fondo', x + 1.8, x + 4.6, y1, wy(f + 1), zb + 0.025, 'liso', OLIVE);
        pano('fondo', xe - 4.6, xe - 1.8, y1, wy(f + 1), zb + 0.025, 'liso', OLIVE);
      }
    }
  }

  // end walls: mostly blank brick with a few small windows
  const zl = off[0], zr = off[N - 1];
  for (let f = 0; f < 6; f++) {
    const y0 = wy(f), y1 = y0 + WH;
    ventana('izq', zl + 4.2, zl + 5.4, y0, y1, X0, { vidrio: DARK, marco: FRAME });
    ventana('izq', zl + 8.4, zl + 9.6, y0, y1, X0, { vidrio: DARK, marco: FRAME });
    ventana('der', zr + 4.2, zr + 5.4, y0, y1, X0 + N * W, { vidrio: DARK, marco: FRAME });
    ventana('der', zr + 8.4, zr + 9.6, y0, y1, X0 + N * W, { vidrio: DARK, marco: FRAME });
  }
}

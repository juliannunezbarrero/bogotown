export const medidas = { ancho: 18.4, fondo: 20.6, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8654a, BR2 = 0x8f523c, CO = 0xb9aa98, GRIS = 0x8b8780;
  const VI = 0x5f7078, MA = 0x3a3532, NEG = 0x252525, BL = 0xd8d6d0;
  const H = 2.75, Z = 1.2;
  const HA = 5 * H, HB = 6 * H, PA = HA + 0.75, PB = HB + 0.8;
  const op = { vidrio: VI, marco: MA };

  // Main volumes (irregular plan, stepped at the left and at the back)
  caja(0.1, 3.8, 0, HA, Z, 17, 'ladrillo', BR);
  caja(3.8, 13.2, 0, HB, Z, 20.5, 'ladrillo', BR);
  caja(13.2, 18.3, 0, HB, 0, 15, 'ladrillo', BR);

  // Front layer: brick piers that frame the recessed bays
  caja(0.1, 1.2, 0, PA, 0, Z, 'ladrillo', BR);
  caja(3.2, 4.4, 0, HA, 0, Z, 'ladrillo', BR);
  caja(3.8, 4.4, HA, PB, 0, Z, 'ladrillo', BR);
  caja(7.8, 9.4, 0, PB + 0.3, -0.35, Z, 'ladrillo', BR);

  // Recessed bays: slabs, windows, balconies
  const bays = [[1.2, 3.2, 5], [4.4, 7.8, 6], [9.4, 13.2, 6]];
  for (let b = 0; b < 3; b++) {
    const x0 = bays[b][0], x1 = bays[b][1], n = bays[b][2];
    for (let i = 0; i < n; i++) {
      const y = i * H;
      caja(x0, x1, y + H - 0.28, y + H, 0, Z, 'ladrillo', BR2);
      pano('frente', x0, x1, y + H - 0.08, y + H, -0.012, 'concreto', CO);
      if (i === 0) {
        if (b === 1) {
          // Entrance
          ventana('frente', x0 + 0.5, x1 - 0.5, 0.05, 2.3, Z, { vidrio: 0x46565c, marco: NEG, nx: 4, ny: 1 });
          caja(x0, x1, 2.47, 2.65, -0.8, 0, 'concreto', CO);
        } else {
          caja(x0, x1, 0, 0.8, 0.1, 0.35, 'ladrillo', BR);
          ventana('frente', x0 + 0.2, x1 - 0.2, 0.85, 2.3, Z, { vidrio: VI, marco: MA, nx: b === 0 ? 2 : 3, ny: 1 });
        }
      } else if (b === 1 && i % 2 === 0) {
        // Large, almost flush window with brick sill
        caja(x0, x1, y, y + 0.75, 0.05, Z, 'ladrillo', BR);
        caja(x0, x1, y + 0.75, y + 0.83, -0.04, Z, 'concreto', CO);
        caja(x0, x1, y + 0.83, y + H - 0.28, 0.35, Z, 'liso', MA);
        ventana('frente', x0 + 0.05, x1 - 0.05, y + 0.85, y + H - 0.3, 0.35, { vidrio: 0x9fb0b6, marco: BL, nx: 3, ny: 1 });
      } else if (b === 2) {
        // Window on the left half, balcony on the right half
        const xm = x0 + 1.75;
        caja(x0, xm, y, y + 0.8, 0.05, Z, 'ladrillo', BR);
        caja(x0, xm, y + 0.8, y + H - 0.28, 0.4, Z, 'liso', MA);
        ventana('frente', x0 + 0.05, xm - 0.05, y + 0.85, y + H - 0.3, 0.4, { vidrio: 0x8a9ca3, marco: BL, nx: 2, ny: 1 });
        caja(xm, xm + 0.25, y, y + H - 0.28, 0, Z, 'ladrillo', BR);
        ventana('frente', xm + 0.35, x1 - 0.1, y + 0.05, y + 2.3, Z, { vidrio: VI, marco: MA, nx: 2, ny: 1 });
        baranda('frente', xm + 0.25, x1, y, 0.08, { alto: 0.95, color: NEG, cada: 0.14 });
      } else {
        ventana('frente', x0 + 0.15, x1 - 0.15, y + 0.05, y + 2.3, Z, { vidrio: VI, marco: MA, nx: b === 0 ? 2 : 3, ny: 1 });
        baranda('frente', x0, x1, y, 0.08, { alto: 0.95, color: NEG, cada: 0.14 });
      }
    }
  }

  // Blank brick wall at the right, with thin slab-level courses
  for (let i = 1; i <= 6; i++) {
    pano('frente', 13.2, 18.3, i * H - 0.1, i * H, -0.012, 'ladrillo', BR2);
    pano('der', 0, 15, i * H - 0.1, i * H, 18.312, 'ladrillo', BR2);
  }

  // Right side
  for (let i = 0; i < 6; i++) {
    const y = i * H;
    const zs = [[1.6, 2.8], [5, 7], [9, 10.2], [12, 14]];
    for (let k = 0; k < 4; k++) {
      ventana('der', zs[k][0], zs[k][1], y + 0.95, y + 2.3, 18.3, { vidrio: VI, marco: BL, nx: 2, ny: 1 });
      pano('der', zs[k][0], zs[k][1], y + 0.78, y + 0.88, 18.33, 'concreto', CO);
    }
    ventana('der', 16.5, 18.7, y + 0.95, y + 2.3, 13.2, op);
  }

  // Left side: mostly blank wall with small service windows
  for (let i = 1; i < 5; i++) {
    ventana('izq', 6, 7.1, i * H + 1.1, i * H + 2.2, 0.1, op);
    ventana('izq', 11, 12.1, i * H + 1.1, i * H + 2.2, 0.1, op);
  }
  ventana('izq', 3, 5.4, HA + 0.8, HA + 2.3, 3.8, { vidrio: VI, marco: MA, nx: 2 });
  ventana('izq', 9, 11.4, HA + 0.8, HA + 2.3, 3.8, { vidrio: VI, marco: MA, nx: 2 });

  // Back
  rejilla(3.8, 13.2, 0, HB, 4, 6, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.9, y1 - 0.45, 20.5, { vidrio: VI, marco: MA, nx: 2, ny: 1 });
  }, { margenX: 0.4, margenY: 0 });
  rejilla(13.2, 18.3, 0, HB, 2, 6, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.9, y1 - 0.45, 15, { vidrio: VI, marco: MA, nx: 2, ny: 1 });
  }, { margenX: 0.45, margenY: 0 });
  for (let i = 0; i < 5; i++) {
    ventana('fondo', 1, 2.9, i * H + 0.9, i * H + 2.3, 17, op);
  }

  // Roof surfaces and parapets
  techo(0.1, 3.8, Z, 17, HA + 0.02, 'concreto', GRIS);
  techo(3.8, 13.2, Z, 20.5, HB + 0.02, 'concreto', GRIS);
  techo(13.2, 18.3, 0, 15, HB + 0.02, 'concreto', GRIS);
  const muro = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);
    caja(x0, x1, y1, y1 + 0.08, z0, z1, 'concreto', CO);
  };
  muro(1.2, 3.2, 0, 0.22, HA, PA);
  muro(0.1, 0.32, Z, 17, HA, PA);
  muro(0.32, 3.8, 16.78, 17, HA, PA);
  muro(4.4, 7.8, 0, 0.22, HB, PB);
  muro(9.4, 18.3, 0, 0.22, HB, PB);
  muro(18.08, 18.3, 0.22, 15, HB, PB);
  muro(13.2, 18.08, 14.78, 15, HB, PB);
  muro(3.8, 4.02, Z, 20.5, HB, PB);
  muro(4.02, 13.2, 20.28, 20.5, HB, PB);
  muro(12.98, 13.2, 15, 20.28, HB, PB);
  caja(7.8, 9.4, PB + 0.3, PB + 0.38, -0.35, Z, 'concreto', CO);

  // Set-back penthouse
  const P0 = HB, P1 = 19.7;
  caja(4.8, 17.3, P0, P1, 2.2, 14, 'ladrillo', BR);
  caja(4.7, 17.4, P1, P1 + 0.15, 2.1, 14.1, 'concreto', CO);
  ventana('frente', 5.3, 7.7, P0 + 0.1, P0 + 2.4, 2.2, { vidrio: VI, marco: MA, nx: 3 });
  ventana('frente', 9.3, 12.3, P0 + 0.1, P0 + 2.4, 2.2, { vidrio: VI, marco: MA, nx: 3 });
  ventana('der', 9.5, 12.5, P0 + 0.9, P0 + 2.4, 17.3, { vidrio: VI, marco: BL, nx: 3 });
  ventana('izq', 5, 8, P0 + 0.9, P0 + 2.4, 4.8, { vidrio: VI, marco: MA, nx: 3 });
  ventana('fondo', 6, 9, P0 + 0.2, P0 + 2.4, 14, { vidrio: VI, marco: MA, nx: 3 });

  // Arched openings of the penthouse (front and right side)
  const arco = (cara, c, r, yb, ys, p) => {
    const pt = (a, y, d) => cara === 'frente' ? [a, y, p - d] : [p + d, y, a];
    const N = 10;
    pano(cara, c - r - 0.22, c + r + 0.22, yb, ys, cara === 'frente' ? p - 0.02 : p + 0.02, 'ladrillo', BR2);
    pano(cara, c - r, c + r, yb, ys, cara === 'frente' ? p - 0.04 : p + 0.04, 'vidrio', VI);
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
      const R = r + 0.22;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      cuad(pt(c + r * c0, ys + r * s0, 0.04), pt(c + R * c0, ys + R * s0, 0.04),
        pt(c + R * c1, ys + R * s1, 0.04), pt(c + r * c1, ys + r * s1, 0.04), 'ladrillo', BR2);
      cuad(pt(c + r * c0, ys, 0.04), pt(c + r * c0, ys + r * s0, 0.04),
        pt(c + r * c1, ys + r * s1, 0.04), pt(c + r * c1, ys, 0.04), 'vidrio', VI);
    }
    pano(cara, c - 0.03, c + 0.03, yb, ys + r, cara === 'frente' ? p - 0.06 : p + 0.06, 'metal', MA);
    pano(cara, c - r, c + r, ys - 0.03, ys + 0.03, cara === 'frente' ? p - 0.06 : p + 0.06, 'metal', MA);
  };
  arco('frente', 14.9, 1.05, P0 + 0.1, P0 + 1.7, 2.2);
  arco('der', 5.6, 1.05, P0 + 0.1, P0 + 1.7, 17.3);

  // Lift / stair core and pale chimneys
  caja(8, 12, P1, 21.1, 6, 10.5, 'ladrillo', BR);
  caja(7.9, 12.1, 21.1, 21.25, 5.9, 10.6, 'concreto', CO);
  ventana('frente', 9, 11, 20.15, 20.8, 6, op);
  for (let i = 0; i < 4; i++) {
    const x = 12.7 + i * 0.75;
    caja(x, x + 0.3, P1, 21.5, 5, 5.3, 'liso', BL);
    caja(x - 0.06, x + 0.36, 21.5, 21.6, 4.94, 5.36, 'metal', GRIS);
  }
  caja(8.5, 8.58, 21.2, 22, 8, 8.08, 'metal', GRIS);
}

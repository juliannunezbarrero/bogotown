export const medidas = { ancho: 16.3, fondo: 39.2, alto: 34 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3654b, BR2 = 0x8d5642, LINE = 0xb59a84, GRIS = 0x8f9496, CLARO = 0xc9c7c0;
  const VID = 0x456f68, VID2 = 0x5d7680, MAR = 0x2b2f30, ACERO = 0x8b9094, BLANCO = 0xd9dcdc;
  const F = 1.2, TX0 = 4.6, TX1 = 11.2, TZ1 = 8, TH = 19.6;
  const BX0 = 1.0, BX1 = 15.0, BZ0 = 9.8, BZ1 = 39.2, H = 14.2, PB = 3.2, FH = 2.75;

  // ---------- Front tower ----------
  caja(TX0, TX1, 0, TH - 0.4, F, TZ1, 'ladrillo', BR);
  caja(TX0, TX1, TH - 0.4, TH, F, F + 0.25, 'ladrillo', BR);
  caja(TX0, TX1, TH - 0.4, TH, TZ1 - 0.25, TZ1, 'ladrillo', BR);
  caja(TX0, TX0 + 0.25, TH - 0.4, TH, F + 0.25, TZ1 - 0.25, 'ladrillo', BR);
  caja(TX1 - 0.25, TX1, TH - 0.4, TH, F + 0.25, TZ1 - 0.25, 'ladrillo', BR);
  techo(TX0 + 0.25, TX1 - 0.25, F + 0.25, TZ1 - 0.25, TH - 0.37, 'concreto', 0x85817a);
  const wo = { vidrio: VID2, marco: MAR, nx: 2, grosor: 0.06 };
  for (let i = 0; i < 4; i++) {
    const y = 5.7 + i * 2.7;
    ventana('frente', 9.25, 10.75, y, y + 1.25, F, wo);
  }
  ventana('frente', 4.85, 6.35, 7.05, 8.3, F, wo);
  ventana('frente', 4.85, 6.35, 12.45, 13.7, F, wo);

  // Curved, sloping brick buttress on the left
  const cu = [[4.6, 8.6], [3.9, 6.4], [3.1, 4.3], [2.2, 2.3], [1.0, 0]];
  const bz = 5.2;
  for (let i = 0; i < cu.length - 1; i++) {
    const a = cu[i], b = cu[i + 1];
    cuad([a[0], 0, F], [b[0], 0, F], [b[0], b[1], F], [a[0], a[1], F], 'ladrillo', BR);
    cuad([a[0], 0, bz], [b[0], 0, bz], [b[0], b[1], bz], [a[0], a[1], bz], 'ladrillo', BR);
    cuad([a[0], a[1], F], [b[0], b[1], F], [b[0], b[1], bz], [a[0], a[1], bz], 'ladrillo', BR2);
  }

  // Lettering on the brick
  aviso('frente', 8.0, 10.9, 3.95, 4.6, F - 0.03, 'ILARCO 4', { fondo: BR, tinta: 0x2a1d18 });
  aviso('frente', 8.2, 10.8, 3.45, 3.85, F - 0.03, 'AVE CALLE 116', { fondo: BR, tinta: 0x2a1d18 });
  aviso('frente', 8.6, 10.5, 2.98, 3.36, F - 0.03, 'Nº 59-21', { fondo: BR, tinta: 0x2a1d18 });

  // Entrance and vaulted canopy
  caja(5.2, 7.7, 0, 2.6, F - 0.06, F, 'metal', 0x3a2a22);
  ventana('frente', 5.35, 7.55, 0.05, 2.45, F - 0.06, { vidrio: 0x37413f, marco: 0x3a2a22, nx: 3 });
  const cx = 6.45, cr = 1.75, N = 8;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const xa = cx - cr * Math.cos(a), xb = cx - cr * Math.cos(b);
    const ya = 2.65 + 0.85 * Math.sin(a), yb = 2.65 + 0.85 * Math.sin(b);
    cuad([xa, ya, -1.4], [xb, yb, -1.4], [xb, yb, F], [xa, ya, F], 'metal', 0x6d5548);
    for (let k = 0; k < 4; k++) {
      const z = -1.42 + k * 0.8;
      cuad([xa, ya - 0.12, z], [xb, yb - 0.12, z], [xb, yb + 0.03, z], [xa, ya + 0.03, z], 'metal', 0x3a2c26);
    }
  }
  for (const x of [cx - cr, cx + cr - 0.1]) {
    caja(x, x + 0.1, 2.52, 2.67, -1.42, F, 'metal', 0x3a2c26);
    caja(x, x + 0.1, 0, 2.55, -1.4, -1.3, 'metal', 0x3a2c26);
  }

  // ---------- Glazed grey link between tower and block ----------
  caja(5.1, 10.9, 0, 14.9, TZ1, BZ0, 'concreto', GRIS);
  caja(4.9, 11.5, 14.9, 15.25, TZ1, BZ0 + 0.3, 'concreto', 0xa5a8a8);
  caja(10.9, 11.3, 0, 14.9, BZ0 - 0.22, BZ0, 'metal', GRIS);
  for (let i = 0; i < 5; i++) {
    const y = 0.3 + i * 2.92;
    ventana('der', TZ1 + 0.1, BZ0 - 0.3, y, y + 2.65, 10.9, { vidrio: 0x59666b, marco: GRIS, ny: 2, grosor: 0.1 });
    ventana('izq', TZ1 + 0.1, BZ0 - 0.2, y, y + 2.65, 5.1, { vidrio: 0x59666b, marco: GRIS, ny: 2, grosor: 0.1 });
  }

  // ---------- Main five-storey block ----------
  caja(BX0, BX1, 0, H, BZ0, BZ1, 'ladrillo', BR);
  techo(BX0, BX1, BZ0, BZ1, H + 0.02, 'concreto', 0x86827b);
  caja(BX0, BX1, H, H + 0.5, BZ0, BZ0 + 0.22, 'ladrillo', BR);
  caja(BX0, BX1, H, H + 0.5, BZ1 - 0.22, BZ1, 'ladrillo', BR);
  caja(BX0, BX0 + 0.22, H, H + 0.5, BZ0 + 0.22, BZ1 - 0.22, 'ladrillo', BR);
  caja(BX1 - 0.22, BX1, H, H + 0.5, BZ0 + 0.22, BZ1 - 0.22, 'ladrillo', BR);
  // rooftop stair / machine room
  caja(5.5, 10.5, H, H + 2.2, 25, 29.5, 'ladrillo', BR2);
  caja(5.3, 10.7, H + 2.2, H + 2.35, 24.8, 29.7, 'concreto', 0x8f8b84);
  ventana('der', 26, 27, H + 0.1, H + 2, 10.5, { vidrio: 0x4a4f50, marco: MAR });

  // Thin slab lines on the blank front walls
  for (let i = 0; i < 4; i++) {
    const y = PB + i * FH;
    caja(BX0, 5.1, y - 0.06, y + 0.06, BZ0 - 0.03, BZ0, 'concreto', LINE);
    caja(11.3, BX1, y - 0.06, y + 0.06, BZ0 - 0.03, BZ0, 'concreto', LINE);
  }
  // Small windows on the front-left wall
  for (let i = 1; i < 4; i++) {
    const y = PB + i * FH + 1.3;
    ventana('frente', 3.9, 4.5, y, y + 0.55, BZ0, { vidrio: 0x3b4648, marco: MAR, grosor: 0.05 });
  }
  ventana('frente', 1.9, 3.0, PB + 2 * FH + 1.1, PB + 2 * FH + 1.75, BZ0, { vidrio: VID2, marco: MAR, nx: 2 });
  ventana('frente', 3.6, 4.6, 0.1, 2.2, BZ0, { vidrio: 0x3b4648, marco: MAR });

  // Sides with projecting window bays
  const bays = [[18, 26.6], [28.6, 37.2]];
  for (const s of [1, -1]) {
    const cara = s > 0 ? 'der' : 'izq';
    const wall = s > 0 ? BX1 : BX0;
    const out = s > 0 ? 16.2 : 0.1;
    const x0 = Math.min(wall, out), x1 = Math.max(wall, out);
    const g = { vidrio: VID, marco: MAR };

    // front section: alternating pairs of windows and ribbons
    for (let i = 0; i < 4; i++) {
      const y = PB + i * FH;
      if (i % 2) {
        ventana(cara, 11.2, 13.4, y + 0.95, y + 2.2, wall, { ...g, nx: 2 });
        ventana(cara, 15.0, 17.2, y + 0.95, y + 2.2, wall, { ...g, nx: 2 });
      } else {
        ventana(cara, 10.6, 17.3, y + 1.15, y + 2.2, wall, { ...g, nx: 6 });
      }
      // recess between bays, and rear end
      ventana(cara, 27.0, 28.2, y + 0.9, y + 2.2, wall, g);
      ventana(cara, 37.6, 38.8, y + 0.9, y + 2.2, wall, g);
    }

    for (const [z0, z1] of bays) {
      caja(x0, x1, PB, H + 0.3, z0, z1, 'ladrillo', BR);
      caja(x0, x1, PB - 0.12, PB, z0, z1, 'concreto', CLARO);
      for (let i = 0; i < 4; i++) {
        const y = PB + i * FH;
        // glass ribbon wrapping round the corners of the bay
        ventana(cara, z0 + 0.05, z1 - 0.05, y + 0.95, y + 2.3, out, { ...g, nx: 7 });
        ventana('frente', x0 + 0.05, x1 - 0.05, y + 0.95, y + 2.3, z0, g);
        ventana('fondo', x0 + 0.05, x1 - 0.05, y + 0.95, y + 2.3, z1, g);
        if (i > 0) {
          const e0 = s > 0 ? out : out - 0.03;
          caja(e0, e0 + 0.03, y - 0.05, y + 0.05, z0, z1, 'concreto', LINE);
        }
      }
      // pale columns under the bays
      for (let k = 0; k < 4; k++) {
        const z = z0 + 0.1 + k * (z1 - z0 - 0.55) / 3;
        const c0 = s > 0 ? out - 0.45 : out + 0.1;
        caja(c0, c0 + 0.35, 0, PB - 0.12, z, z + 0.35, 'liso', CLARO);
      }
    }

    // Ground floor
    if (s > 0) {
      caja(BX1, BX1 + 0.06, 0, PB - 0.15, 12.2, 38.9, 'liso', CLARO);
      for (let k = 0; k < 8; k++) {
        const a = 12.5 + k * 3.3;
        ventana('der', a, a + 2.8, 0.15, 2.35, BX1 + 0.06, { vidrio: 0x3f4d50, marco: 0x6f7375, nx: 3 });
      }
      // shop fascia
      caja(BX1 + 0.06, BX1 + 0.2, 2.42, 3.0, 12.4, 17.6, 'liso', 0xe4e8ea);
      caja(BX1 + 0.2, BX1 + 0.23, 2.52, 2.9, 13.0, 16.8, 'liso', 0x2a5b9c);
      caja(BX1 + 0.06, BX1 + 0.2, 2.42, 2.95, 19, 25.5, 'liso', 0xd5d6d2);
    } else {
      for (let k = 0; k < 7; k++) {
        const a = 11.4 + k * 3.9;
        ventana('izq', a, a + 2.2, 0.9, 2.4, BX0, { ...g, nx: 2 });
      }
    }
  }

  // Back facade
  for (let i = 0; i < 5; i++) {
    const y = i === 0 ? 0 : PB + (i - 1) * FH;
    for (let k = 0; k < 4; k++) {
      const a = 1.9 + k * 3.3;
      ventana('fondo', a, a + 2.2, y + 0.95, y + 2.25, BZ1 - 0.07, { vidrio: VID, marco: MAR, nx: 2, saliente: 0.07 });
    }
  }
  // glass sits just proud of the rear wall plane
  for (let i = 0; i < 4; i++) {
    const y = PB + i * FH;
    pano('fondo', BX0, BX1, y - 0.06, y + 0.06, BZ1, 'concreto', LINE);
    for (let k = 0; k < 4; k++) {
      const a = 1.9 + k * 3.3;
      pano('fondo', a, a + 2.2, y + 0.95, y + 2.25, BZ1, 'vidrio', VID);
    }
  }

  // ---------- Lattice telecom mast on the block roof ----------
  const mx0 = 7.0, mx1 = 8.6, mz0 = 11.6, mz1 = 13.2, my = H, mt = 32, t = 0.11;
  caja(mx0 - 0.2, mx1 + 0.2, my, my + 0.25, mz0 - 0.2, mz1 + 0.2, 'concreto', 0x8f8b84);
  for (const x of [mx0, mx1 - t]) for (const z of [mz0, mz1 - t])
    caja(x, x + t, my, mt, z, z + t, 'metal', ACERO);
  const ns = 12, sh = (mt - my) / ns, w = 0.09;
  for (let i = 0; i < ns; i++) {
    const y0 = my + i * sh, y1 = y0 + sh;
    caja(mx0, mx1, y1 - 0.07, y1, mz0, mz0 + 0.07, 'metal', ACERO);
    caja(mx0, mx1, y1 - 0.07, y1, mz1 - 0.07, mz1, 'metal', ACERO);
    caja(mx0, mx0 + 0.07, y1 - 0.07, y1, mz0, mz1, 'metal', ACERO);
    caja(mx1 - 0.07, mx1, y1 - 0.07, y1, mz0, mz1, 'metal', ACERO);
    const f = i % 2 === 0;
    const ya = f ? y0 : y1 - w, yb = f ? y1 - w : y0;
    for (const z of [mz0 + 0.04, mz1 - 0.04])
      cuad([mx0, ya, z], [mx1, yb, z], [mx1, yb + w, z], [mx0, ya + w, z], 'metal', ACERO);
    for (const x of [mx0 + 0.04, mx1 - 0.04])
      cuad([x, ya, mz0], [x, yb, mz1], [x, yb + w, mz1], [x, ya + w, mz0], 'metal', ACERO);
  }
  const mcx = (mx0 + mx1) / 2, mcz = (mz0 + mz1) / 2;
  caja(mx0, mx1, mt - 0.08, mt, mcz - 0.05, mcz + 0.05, 'metal', ACERO);
  caja(mcx - 0.04, mcx + 0.04, mt - 0.08, 34, mcz - 0.04, mcz + 0.04, 'metal', ACERO);
  // side arms and panel antennas
  for (const [y, pan] of [[22.2, 1], [25.4, 0], [28, 0], [30.2, 1]]) {
    for (const yy of [y, y + 1.1]) {
      caja(mx0 - 0.7, mx1 + 0.7, yy, yy + 0.07, mcz - 0.035, mcz + 0.035, 'metal', ACERO);
      caja(mcx - 0.035, mcx + 0.035, yy, yy + 0.07, mz0 - 0.7, mz1 + 0.7, 'metal', ACERO);
    }
    const e = pan ? 0.15 : 0.04, m = pan ? BLANCO : ACERO;
    for (const x of [mx0 - 0.7, mx1 + 0.7])
      caja(x - e, x + e, y - 0.3, y + 1.4, mcz - e, mcz + e, 'metal', m);
    for (const z of [mz0 - 0.7, mz1 + 0.7])
      caja(mcx - e, mcx + e, y - 0.3, y + 1.4, z - e, z + e, 'metal', m);
  }

  // ---------- Antenna cluster on the tower roof ----------
  const ax = 7.6, az = 4.2, ay = TH - 0.4;
  caja(ax - 0.06, ax + 0.06, ay, ay + 3.6, az - 0.06, az + 0.06, 'metal', ACERO);
  for (const y of [ay + 0.8, ay + 1.6]) {
    caja(ax - 0.9, ax + 0.9, y, y + 0.07, az - 0.04, az + 0.04, 'metal', ACERO);
    caja(ax - 0.04, ax + 0.04, y, y + 0.07, az - 0.9, az + 0.9, 'metal', ACERO);
  }
  for (const [dx, dz] of [[-0.9, 0], [0.9, 0], [0, -0.9], [0, 0.9], [-0.45, 0], [0.45, 0]]) {
    caja(ax + dx - 0.14, ax + dx + 0.14, ay, ay + 2.1, az + dz - 0.1, az + dz + 0.1, 'metal', BLANCO);
  }
}

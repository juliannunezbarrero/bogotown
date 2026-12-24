export const medidas = { ancho: 24, fondo: 23.1, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CL = 0xcbb087, OS = 0x94806a, EST = 0xc9aa6c, NEG = 0x1d1f22;
  const CLs = 0xbd9f76, OSs = 0x84715d, BL = 0xd6d5cf, GRIS = 0x8b8a86;
  const V = 0xa9b5bb, VO = 0x39434a;
  const S = 2.8, R = 14.6, T = 15.5, H = 2.75, F = 1.3;

  // ---------- Upper massing ----------
  caja(0, 0.3, S, R, 0.05, 10, 'liso', EST);
  caja(0.3, 24, S, R, F, 10, 'ladrillo', CL);
  caja(3.9, 20.1, 0, R, 10, 13.9, 'liso', EST);
  caja(0.1, 24, 0, R, 13.9, 23, 'liso', EST);

  // ---------- Ground floor, set back ----------
  caja(0, 17.2, 0, S, 3, 10, 'ladrillo', CLs);
  caja(17.2, 21.3, 0, S, 5.5, 10, 'ladrillo', CL);
  caja(21.3, 24, 0, S, 0.9, 10, 'ladrillo', CL);
  cuad([0, S - 0.01, 0.02], [24, S - 0.01, 0.02], [24, S - 0.01, 5.5], [0, S - 0.01, 5.5], 'liso', BL);

  // ---------- Front layer: piers ----------
  caja(0, 3.7, S, R, 0, 0.05, 'ladrillo', CL);
  caja(0.3, 3.7, S, R, 0.05, F, 'ladrillo', CL);
  caja(7.0, 13.7, S, R, 0, F, 'ladrillo', OS);
  caja(16.9, 17.2, S, R, 0, F, 'ladrillo', OS);
  caja(17.2, 17.32, S, R, 0, F, 'ladrillo', CL);
  caja(20.45, 24, S, R, 0, F, 'ladrillo', CL);

  // ---------- Balconies ----------
  const balcones = [
    { a: 3.7, b: 7.0, d0: 3.8, d1: 6.5, c: CL, cs: CLs },
    { a: 13.7, b: 16.9, d0: 14.3, d1: 16.82, c: OS, cs: OSs },
    { a: 17.32, b: 20.45, d0: 17.4, d1: 19.9, c: CL, cs: CLs }
  ];
  for (const q of balcones) {
    let y = S;
    for (let k = 0; k < 4; k++) {
      const f = 3.55 + k * H, t = 5.7 + k * H;
      caja(q.a, q.b, y, f, 0, F, 'ladrillo', q.c);
      y = t;
      cuad([q.a, t, 0], [q.b, t, 0], [q.b, t, F], [q.a, t, F], 'liso', BL);
      pano('frente', q.a, q.b, f, t, F - 0.01, 'ladrillo', q.c);
      ventana('frente', q.d0, q.d1, f + 0.03, t - 0.05, F - 0.02, { vidrio: V, marco: NEG, nx: 3, ny: 1 });
      pano('frente', q.a, q.b, t, t + 0.22, -0.01, 'ladrillo', q.cs);
      pano('frente', q.a, q.b, f - 0.2, f, -0.01, 'ladrillo', q.cs);
      // Projecting railing with horizontal bars
      const r0 = q.a - 0.14, r1 = q.b + 0.12, z = -0.32;
      for (let i = 0; i < 6; i++) {
        const yb = f + 0.05 + i * 0.19, g = i === 5 ? 0.05 : 0.025;
        caja(r0, r1, yb, yb + g, z, z + 0.035, 'metal', NEG);
        caja(r0, r0 + 0.03, yb, yb + g, z, 0, 'metal', NEG);
        caja(r1 - 0.03, r1, yb, yb + g, z, 0, 'metal', NEG);
      }
      caja(r0, r0 + 0.045, f, f + 1.05, z, z + 0.045, 'metal', NEG);
      caja(r1 - 0.045, r1, f, f + 1.05, z, z + 0.045, 'metal', NEG);
      for (const u of [0.33, 0.67]) {
        const xp = r0 + (r1 - r0) * u;
        caja(xp, xp + 0.045, f - 0.2, f + 1.05, z, z + 0.045, 'metal', NEG);
        caja(xp, xp + 0.045, f - 0.2, f - 0.15, z, 0, 'metal', NEG);
      }
    }
    caja(q.a, q.b, y, R, 0, F, 'ladrillo', q.c);
  }

  // ---------- Facade windows ----------
  const vent = [[0.75, 3.05, CLs], [7.35, 9.75, OSs], [10.6, 13.0, OSs], [21.0, 23.3, CLs]];
  for (let k = 0; k < 4; k++) {
    const y0 = 4.0 + k * H, y1 = y0 + 1.7;
    vent.forEach((v, i) => {
      const oscuro = i === 0 && k === 0;
      ventana('frente', v[0], v[1], y0, y1, 0, { vidrio: oscuro ? 0x3a3532 : V, marco: NEG, nx: 2, ny: 1, saliente: 0.04 });
      caja(v[0], v[1], y0 + 0.3, y0 + 0.37, -0.04, 0, 'metal', NEG);
      if (oscuro) for (let j = 1; j < 7; j++)
        caja(v[0], v[1], y0 + 0.37 + j * 0.18, y0 + 0.4 + j * 0.18, -0.035, 0, 'metal', 0x4a4440);
      pano('frente', v[0] - 0.08, v[1] + 0.08, y1, y1 + 0.22, -0.01, 'ladrillo', v[2]);
      pano('frente', v[0] - 0.08, v[1] + 0.08, y0 - 0.12, y0, -0.01, 'ladrillo', v[2]);
    });
  }
  // Soldier course along the overhang
  pano('frente', 0, 7, S, S + 0.24, -0.012, 'ladrillo', CLs);
  pano('frente', 7, 17.2, S, S + 0.24, -0.012, 'ladrillo', OSs);
  pano('frente', 17.2, 24, S, S + 0.24, -0.012, 'ladrillo', CLs);

  // ---------- Ground floor details ----------
  caja(0, 0.6, 0, S, 0.3, 1.1, 'ladrillo', CL);
  caja(6.2, 7.0, 0, S, 0.3, 1.1, 'ladrillo', CL);
  caja(10.0, 10.8, 0, S, 0.3, 1.1, 'ladrillo', OS);
  caja(16.75, 17.2, 0, S, 0.3, 1.1, 'ladrillo', OS);
  ventana('frente', 0.9, 2.9, 0.7, 2.6, 3, { vidrio: VO, marco: NEG, nx: 3 });
  ventana('frente', 3.4, 5.0, 0.9, 2.6, 3, { vidrio: VO, marco: NEG, nx: 1, ny: 6 });
  // Garage door
  caja(5.5, 8.9, 0, 2.55, 2.93, 3, 'metal', 0x25262a);
  for (let i = 0; i <= 8; i++)
    caja(5.5 + i * 0.417, 5.54 + i * 0.417, 0, 2.55, 2.9, 2.93, 'metal', 0x3a3b3f);
  ventana('frente', 9.7, 11.3, 0.8, 2.6, 3, { vidrio: 0x59433e, marco: NEG, nx: 2 });
  ventana('frente', 11.8, 13.5, 0.1, 2.6, 3, { vidrio: VO, marco: NEG, nx: 2 });
  ventana('frente', 14.6, 17.0, 0.1, 2.6, 3, { vidrio: VO, marco: NEG, nx: 3, ny: 2 });
  ventana('frente', 17.45, 19.2, 0.25, 2.65, 5.5, { vidrio: 0x66757c, marco: NEG, nx: 2 });
  caja(17.45, 19.2, 0.75, 0.81, 5.44, 5.5, 'metal', NEG);
  ventana('frente', 19.55, 21.0, 0.6, 2.65, 5.5, { vidrio: VO, marco: NEG, nx: 3 });
  caja(19.3, 21.3, 0, 0.5, 4.8, 5.5, 'ladrillo', CL);
  caja(19.45, 21.3, 0.5, 0.95, 4.95, 5.4, 'liso', 0x2f4526);
  ventana('izq', 2.2, 2.9, 0.9, 2.6, 21.3, { vidrio: VO, marco: NEG });
  ventana('izq', 3.6, 4.4, 0.9, 2.6, 21.3, { vidrio: VO, marco: NEG });

  // ---------- Front planters and name monument ----------
  caja(9.0, 17.2, 0, 0.7, -1.4, 2.0, 'ladrillo', 0xa98e6b);
  techo(9.15, 17.05, -1.25, 1.9, 0.72, 'liso', 0x4d6a34);
  caja(21.3, 24, 0, 0.5, -0.6, 0.9, 'ladrillo', CL);
  caja(21.45, 23.9, 0.5, 0.85, -0.45, 0.6, 'liso', 0x9aa638);
  caja(10.9, 13.3, 0.7, 2.15, -1.15, -0.7, 'ladrillo', 0xb79c78);
  caja(11.2, 13.0, 1.05, 1.98, -1.19, -1.15, 'metal', GRIS);
  aviso('frente', 11.23, 12.97, 1.45, 1.95, -1.2, 'PORTAL 50.2', { fondo: GRIS, tinta: 0x242424 });
  aviso('frente', 11.23, 12.97, 1.1, 1.42, -1.2, 'CRA. 50 No. 106-17/21', { fondo: GRIS, tinta: 0x242424 });

  // ---------- Roof and parapets ----------
  techo(0.2, 23.8, 0.2, 9.8, R + 0.02, 'concreto', 0x96918a);
  techo(4.1, 19.9, 9.8, 14.1, R + 0.02, 'concreto', 0x96918a);
  techo(0.3, 23.8, 14.1, 22.8, R + 0.02, 'concreto', 0x96918a);
  caja(0, 7, R, T, 0, 0.2, 'ladrillo', CL);
  caja(7, 17.2, R, T, 0, 0.2, 'ladrillo', OS);
  caja(17.2, 24, R, T, 0, 0.2, 'ladrillo', CL);
  caja(0, 0.2, R, T, 0.2, 10, 'liso', EST);
  caja(23.8, 24, R, T, 0.2, 10, 'ladrillo', CL);
  caja(0.2, 4.1, R, T, 9.8, 10, 'liso', EST);
  caja(19.9, 23.8, R, T, 9.8, 10, 'liso', EST);
  caja(3.9, 4.1, R, T, 10, 13.9, 'liso', EST);
  caja(19.9, 20.1, R, T, 10, 13.9, 'liso', EST);
  caja(0.1, 4.1, R, T, 13.9, 14.1, 'liso', EST);
  caja(19.9, 24, R, T, 13.9, 14.1, 'liso', EST);
  caja(0.1, 0.3, R, T, 14.1, 22.8, 'liso', EST);
  caja(23.8, 24, R, T, 14.1, 22.8, 'liso', EST);
  caja(0.1, 24, R, T, 22.8, 23, 'liso', EST);

  // Glass balustrade with steel posts
  const vb = { alto: 0.8, vidrio: 0xb9d3d8, color: 0x8d9698 };
  baranda('frente', 0.1, 23.9, T, 0.1, vb);
  baranda('izq', 0.1, 9.9, T, 0.1, vb);
  baranda('der', 0.1, 9.9, T, 23.9, vb);
  baranda('izq', 14, 22.9, T, 0.2, vb);
  baranda('der', 14, 22.9, T, 23.9, vb);
  baranda('fondo', 0.2, 23.9, T, 22.9, vb);
  for (let i = 0; i <= 22; i++) {
    const x = 0.08 + i * 1.08;
    caja(x, x + 0.05, T, T + 0.92, 0.06, 0.12, 'metal', 0x6c7476);
  }
  for (let i = 1; i <= 8; i++) {
    const z = 0.1 + i * 1.15;
    caja(0.06, 0.12, T, T + 0.92, z, z + 0.05, 'metal', 0x6c7476);
    caja(23.88, 23.94, T, T + 0.92, z, z + 0.05, 'metal', 0x6c7476);
  }
  // Stair and lift housing
  caja(9.8, 14.2, R, 16.8, 10.5, 15, 'liso', EST);
  caja(9.7, 14.3, 16.75, 16.9, 10.4, 15.1, 'concreto', 0xa7a29a);
  caja(11.4, 12.4, R, 16.6, 10.45, 10.5, 'metal', 0x55585a);

  // ---------- Rear facade and light wells ----------
  for (let k = 0; k < 4; k++) {
    const y0 = 4.0 + k * H, y1 = y0 + 1.7;
    for (const x of [1.2, 4.9, 8.6, 13.1, 16.8, 20.5])
      ventana('fondo', x, x + 2.3, y0, y1, 23, { vidrio: V, marco: NEG, nx: 2 });
    ventana('izq', 11, 12.8, y0 + 0.3, y1, 3.9, { vidrio: V, marco: NEG, nx: 2 });
    ventana('der', 11, 12.8, y0 + 0.3, y1, 20.1, { vidrio: V, marco: NEG, nx: 2 });
  }
  for (const x of [1.2, 4.9, 16.8, 20.5])
    ventana('fondo', x, x + 2.3, 0.9, 2.5, 23, { vidrio: VO, marco: NEG, nx: 2 });
  caja(11.4, 12.6, 0, 2.3, 23, 23.05, 'metal', 0x33363a);
}

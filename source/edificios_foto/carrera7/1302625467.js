export const medidas = { ancho: 21.2, fondo: 35.2, alto: 31.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa95c3f, LAD2 = 0x934c35, LADOSC = 0x7d3f2d;
  const CON = 0x8d8b7c, CONC = 0x9c998c, BLANCO = 0xe4e4df, PUERTA = 0xb4b8b8;
  const VID = 0x5d6b73, VIDOSC = 0x3a4247, MARCO = 0xd6d8d6, MARCOOSC = 0x4a4540;
  const VERDE = 0x7f8a35, VERDE2 = 0x9a9a3c, SETO = 0x46602c;
  const H = 2.8, P = 3.9, T = 12.3, TOP = 29.1;
  const W = 0.75; // street wall plane

  // ---------- STREET PODIUM ----------
  caja(8.6, 20.98, 0, P, W, 29.9, 'ladrillo', LAD2);
  caja(0.05, 8.6, 0, P, 1.8, 29.9, 'ladrillo', LAD2);
  caja(0.05, 8.6, 2.65, P, W, 1.8, 'concreto', CON);
  techo(0.05, 20.98, W, 29.9, P + 0.01, 'concreto', 0x85837a);

  // concrete beams and brick parapet
  caja(0.05, 8.75, 2.65, 3.5, 0.1, W, 'concreto', CONC);
  caja(8.75, 21.1, 2.9, 3.5, 0.5, W, 'concreto', CON);
  caja(8.75, 21.1, 3.5, 3.62, 0.4, W, 'concreto', 0x77766a);
  caja(0.05, 20.98, 3.5, 4.2, W - 0.1, 1.0, 'ladrillo', LAD2);
  caja(0.05, 20.98, 4.2, 4.26, W - 0.14, 1.04, 'ladrillo', LADOSC);
  // conduit along the beam
  caja(13.2, 20.7, 3.4, 3.45, 0.44, 0.5, 'metal', 0x77766a);
  caja(20.7, 20.76, 3.4, 4.3, 0.36, 0.42, 'metal', 0x9b9b94);
  caja(20.7, 20.76, 3.4, 3.46, 0.36, 0.5, 'metal', 0x9b9b94);
  caja(20.7, 20.76, 4.2, 4.26, 0.36, 0.7, 'metal', 0x9b9b94);

  // garages
  const piers = [[0.05, 0.3], [2.95, 3.2], [5.85, 6.1], [8.6, 8.75]];
  for (const q of piers) caja(q[0], q[1], 0, 2.65, W, 1.8, 'concreto', CON);
  for (let g = 0; g < 3; g++) {
    const a = 0.3 + g * 2.9, b = a + 2.65;
    caja(a, b, 0, 2.65, 1.7, 1.8, 'liso', PUERTA);
    rejilla(a + 0.05, b - 0.05, 0.05, 2.2, 4, 5, (x0, x1, y0, y1) => {
      caja(x0, x1, y0, y1, 1.665, 1.7, 'liso', 0xc3c7c7);
    }, { margenX: 0.07, margenY: 0.08 });
    rejilla(a + 0.05, b - 0.05, 2.25, 2.6, 2, 1, (x0, x1, y0, y1) => {
      caja(x0, x1, y0, y1, 1.665, 1.7, 'liso', 0xa6abab);
    }, { margenX: 0.06, margenY: 0.04 });
  }

  // concrete columns and plinth
  caja(12.0, 12.25, 0, 2.9, 0.62, W, 'concreto', CON);
  caja(16.95, 17.3, 0, 2.9, 0.62, W, 'concreto', CON);
  caja(20.65, 21.1, 0, 2.9, 0.55, W, 'concreto', CON);
  caja(12.25, 15.6, 0, 0.14, 0.66, W, 'concreto', CON);
  caja(17.3, 20.65, 0, 0.14, 0.66, W, 'concreto', CON);
  caja(10.05, 12.0, 0, 0.14, 0.66, W, 'concreto', CON);

  // barred high windows
  const reja = (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, W, { vidrio: 0x23282b, marco: 0xb5b5ad, grosor: 0.05, saliente: 0.05 });
    const n = Math.round((b - a) / 0.17);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.018, x + 0.018, y0, y1, 0.67, W, 'metal', 0xd0d0c8);
    }
    caja(a, b, y0 - 0.16, y0, 0.65, W, 'ladrillo', LADOSC);
  };
  reja(10.1, 11.95, 2.25, 2.87);
  reja(12.3, 13.35, 2.25, 2.87);
  reja(17.35, 20.6, 2.1, 2.87);

  // narrow service door
  caja(9.25, 10.0, 0, 2.3, 0.68, W, 'metal', 0xc9ccca);
  caja(9.32, 9.93, 0.08, 2.22, 0.65, 0.68, 'liso', 0xd8dad7);
  caja(8.95, 9.08, 1.25, 1.5, 0.69, W, 'liso', BLANCO);

  // white louvred double door
  caja(15.6, 16.95, 0, 2.88, 0.69, W, 'metal', 0xc8c9c3);
  for (let h = 0; h < 2; h++) {
    const a = 15.65 + h * 0.63, b = a + 0.61;
    caja(a, a + 0.08, 0.08, 2.83, 0.62, 0.69, 'liso', BLANCO);
    caja(b - 0.08, b, 0.08, 2.83, 0.62, 0.69, 'liso', BLANCO);
    caja(a + 0.08, b - 0.08, 0.08, 0.25, 0.62, 0.69, 'liso', BLANCO);
    caja(a + 0.08, b - 0.08, 2.72, 2.83, 0.62, 0.69, 'liso', BLANCO);
    pano('frente', a + 0.08, b - 0.08, 0.25, 2.72, 0.685, 'liso', 0x55564f);
    for (let i = 0; i < 20; i++) {
      const y = 0.29 + i * 0.122;
      caja(a + 0.08, b - 0.08, y, y + 0.07, 0.64, 0.69, 'liso', BLANCO);
    }
  }
  caja(16.25, 16.31, 1.1, 1.3, 0.59, 0.62, 'metal', 0x444444);
  // intercom
  caja(17.0, 17.22, 1.5, 1.85, 0.5, 0.62, 'metal', 0xc4c6c2);
  pano('frente', 17.05, 17.17, 1.66, 1.8, 0.495, 'liso', 0x3b4240);
  // small name plate
  aviso('frente', 9.3, 9.95, 3.02, 3.36, 0.49, 'EDIFICIO', { fondo: 0xd9d9d2, tinta: 0x333333 });

  // hedge over the street wall
  for (let i = 0; i < 38; i++) {
    const x = 0.1 + i * 0.548;
    const t = 4.52 + 0.13 * Math.sin(i * 2.3) + 0.07 * Math.sin(i * 5.1);
    caja(x, x + 0.56, P, t, 1.0, 1.55 + 0.08 * Math.sin(i * 1.7), 'liso', i % 3 === 1 ? VERDE2 : VERDE);
  }

  // ---------- LOWER BLOCK (3 storeys over the podium) ----------
  caja(3.1, 18.1, 0, T, 9, 34.1, 'ladrillo', LAD);
  techo(3.1, 18.1, 9, 34.1, T + 0.01, 'concreto', 0x8b8078);
  for (let k = 0; k < 3; k++) {
    const f = P + k * H;
    // windows left of the bay
    const y0 = f + 0.85, y1 = f + 2.4, v = k === 2 ? 0x7d8a8d : VIDOSC;
    ventana('frente', 4.9, 6.65, y0, y1, 9, { vidrio: v, marco: MARCOOSC, grosor: 0.05 });
    ventana('frente', 6.65, 7.35, y0, y1, 9, { vidrio: v, marco: MARCO, grosor: 0.08, nx: 2 });
    ventana('frente', 7.35, 9.1, y0, y1, 9, { vidrio: v, marco: MARCOOSC, grosor: 0.05 });
    caja(4.8, 9.2, y0 - 0.08, y0, 8.9, 9, 'ladrillo', LADOSC);
    caja(3.1, 10.3, f + 2.55, f + 2.62, 8.95, 9, 'concreto', 0x86705f);
  }

  // projecting bay
  const bx0 = 10.3, bx1 = 17.7, bz = 7.7, ins = 0.14;
  caja(bx0 + ins, bx1 - ins, P, T, bz + ins, 9, 'liso', 0x4a4038);
  for (let k = 0; k < 3; k++) {
    const f = P + k * H, y0 = f + 0.8, y1 = f + 2.45;
    caja(bx0, bx1, k === 0 ? P : f - 0.27, y0, bz, 9, 'ladrillo', LAD);
    caja(bx0 - 0.05, bx1 + 0.05, y1, y1 + 0.08, bz - 0.06, 9, 'concreto', 0x7c7063);
    caja(bx0 - 0.03, bx1 + 0.03, y0 - 0.06, y0, bz - 0.04, 9, 'concreto', 0x7c5a49);
    const v = k === 0 ? 0x7b888c : (k === 1 ? VIDOSC : 0x4c575c);
    const cortes = [[bx0 + ins, 12.0, 0], [12.0, 12.5, 1], [12.5, 15.2, 0], [15.2, 15.7, 1], [15.7, bx1 - ins, 0]];
    for (const c of cortes)
      ventana('frente', c[0], c[1], y0, y1, bz + ins, { vidrio: v, marco: c[2] ? MARCO : MARCOOSC, grosor: c[2] ? 0.08 : 0.045 });
    ventana('izq', bz + ins, 9, y0, y1, bx0 + ins, { vidrio: v, marco: MARCO, grosor: 0.06, nx: 2 });
    ventana('der', bz + ins, 9, y0, y1, bx1 - ins, { vidrio: v, marco: MARCO, grosor: 0.06, nx: 2 });
  }
  caja(bx0, bx1, T - 0.27, T + 0.12, bz, 9, 'ladrillo', LAD);
  techo(bx0, bx1, bz, 9, T + 0.13, 'concreto', 0x8b8078);
  baranda('frente', bx0 + 0.05, bx1 - 0.05, T + 0.12, bz + 0.08, { alto: 0.95, color: BLANCO, cada: 0.17 });
  baranda('der', bz + 0.08, 9, T + 0.12, bx1 - 0.08, { alto: 0.95, color: BLANCO, cada: 0.17 });
  baranda('izq', bz + 0.08, 9, T + 0.12, bx0 + 0.08, { alto: 0.95, color: BLANCO, cada: 0.17 });

  // terrace planter and hanging hedge
  caja(3.1, bx0, T, T + 0.25, 9, 9.25, 'ladrillo', LAD);
  for (let i = 0; i < 14; i++) {
    const x = 3.12 + i * 0.51;
    caja(x, x + 0.52, T - 0.12 - 0.08 * Math.sin(i * 1.9), T + 0.62 + 0.12 * Math.sin(i * 2.7), 8.82, 9.65, 'liso', i % 2 ? SETO : 0x52692f);
  }

  // ---------- RECESSED SIDE WINGS ----------
  const wz = 11;
  caja(18.1, 20.95, 0, T, wz, 29.9, 'ladrillo', LAD);
  caja(0.05, 3.1, 0, T, wz, 29.9, 'ladrillo', LAD);
  techo(18.1, 20.95, wz, 29.9, T + 0.01, 'concreto', 0x8b8078);
  techo(0.05, 3.1, wz, 29.9, T + 0.01, 'concreto', 0x8b8078);
  // right wing: balcony with door, large window, planted terrace
  caja(18.1, 20.95, P, P + H + 0.05, 9.9, wz, 'ladrillo', LADOSC);
  baranda('frente', 18.15, 20.9, P + H + 0.05, 9.97, { alto: 0.95, color: BLANCO, cada: 0.16 });
  baranda('der', 9.97, wz, P + H + 0.05, 20.88, { alto: 0.95, color: BLANCO, cada: 0.16 });
  ventana('frente', 18.35, 19.25, P + H + 0.05, P + 2 * H - 0.4, wz, { vidrio: VIDOSC, marco: BLANCO, grosor: 0.1 });
  ventana('frente', 19.25, 20.75, P + H + 0.6, P + 2 * H - 0.4, wz, { vidrio: VIDOSC, marco: MARCOOSC });
  ventana('frente', 18.3, 20.75, P + 2 * H + 0.55, P + 3 * H - 0.4, wz, { vidrio: 0x66757a, marco: MARCO });
  caja(18.1, 20.95, T - 0.1, T + 0.1, wz - 0.08, wz + 0.2, 'concreto', 0x86705f);
  baranda('frente', 18.15, 20.9, T + 0.1, wz + 0.05, { alto: 0.9, color: BLANCO, cada: 0.17 });
  for (let i = 0; i < 5; i++)
    caja(18.2 + i * 0.53, 18.75 + i * 0.53, T, T + 1.0 + 0.25 * Math.sin(i * 2.1), wz + 0.3, wz + 0.95, 'liso', i % 2 ? SETO : 0x3f552b);
  // left wing: two balconies and an upper window
  for (let k = 0; k < 3; k++) {
    const f = P + k * H;
    if (k < 2) {
      caja(0.05, 3.1, f - (k ? 0.2 : 0), f + 0.15, 10.1, wz, 'concreto', 0x8a6a58);
      baranda('frente', 0.1, 3.05, f + 0.15, 10.17, { alto: 0.95, color: BLANCO, cada: 0.16 });
      baranda('izq', 10.17, wz, f + 0.15, 0.12, { alto: 0.95, color: BLANCO, cada: 0.16 });
    }
    ventana('frente', 0.3, 2.9, f + (k < 2 ? 0.2 : 0.7), f + 2.4, wz, { vidrio: k === 1 ? VID : 0x8b9496, marco: MARCO, nx: 3 });
    caja(0.05, 3.1, f + 2.5, f + 2.6, wz - 0.06, wz, 'concreto', 0x86705f);
  }

  // ---------- TOWER (6 storeys) ----------
  const tx0 = 3.1, tx1 = 18.1, tz = 12.4, tb = 32, tf = 11.95;
  caja(tx0, tx1, T, TOP, tz, tb, 'ladrillo', LAD2);
  for (let k = 0; k < 6; k++) {
    const f = T + k * H;
    const y0 = f + (k ? 0.95 : 0.35), y1 = f + 2.55;
    // projecting brick spandrel with thin concrete edges
    caja(tx0, tx1, k ? f - 0.12 : f, y0, tf, tz, 'ladrillo', LAD);
    if (k) caja(tx0 - 0.04, tx1 + 0.04, f - 0.25, f - 0.12, tf - 0.05, tz, 'concreto', 0x7b7469);
    caja(tx0, tx1, y0, y0 + 0.05, tf - 0.03, tz, 'concreto', 0x6f655b);
    // three glazed bays, each with a narrow sliding pair
    const v = [0x79868a, 0x8b9799, 0x6c7a80][k % 3];
    const paneles = [[3.12, 6.3, 0], [6.3, 7.15, 1], [7.5, 11.7, 0], [11.7, 12.55, 1], [12.9, 13.75, 1], [13.75, 18.08, 0]];
    for (const q of paneles)
      ventana('frente', q[0], q[1], y0 + 0.05, y1, tz, { vidrio: v, marco: q[2] ? MARCO : 0x8f918c, grosor: 0.06, nx: q[2] ? 2 : 1 });
    caja(7.15, 7.5, y0, f + H - 0.25, tz - 0.25, tz, 'concreto', CONC);
    caja(12.55, 12.9, y0, f + H - 0.25, tz - 0.25, tz, 'concreto', CONC);
    // side windows
    const zs = [[15.2, 16.4], [18.4, 19.2], [21.4, 22.9], [25.2, 26.0], [28.4, 29.9]];
    for (const s of zs) {
      ventana('der', s[0], s[1], f + 1.0, f + 2.35, tx1, { vidrio: VIDOSC, marco: MARCO, grosor: 0.06 });
      ventana('izq', s[0], s[1], f + 1.0, f + 2.35, tx0, { vidrio: VIDOSC, marco: MARCO, grosor: 0.06 });
    }
    // rear
    rejilla(tx0 + 0.6, tx1 - 0.6, f + 0.95, f + 2.4, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, tb, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.5, margenY: 0 });
    if (k) caja(tx0, tx1, f - 0.1, f + 0.05, tb, tb + 0.06, 'concreto', 0x7b7469);
  }

  // rear of the lower block and wings
  for (let k = 0; k < 3; k++) {
    const f = P + k * H;
    rejilla(tx0 + 0.6, tx1 - 0.6, f + 0.95, f + 2.4, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 34.1, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.5, margenY: 0 });
    ventana('fondo', 0.8, 2.3, f + 1.0, f + 2.35, 29.9, { vidrio: VID, marco: MARCO });
    ventana('fondo', 18.8, 20.3, f + 1.0, f + 2.35, 29.9, { vidrio: VID, marco: MARCO });
  }
  baranda('fondo', tx0 + 0.05, tx1 - 0.05, T, 34.0, { alto: 0.95, color: BLANCO, cada: 0.25 });

  // ---------- ROOF ----------
  caja(tx0 - 0.05, tx1 + 0.1, TOP - 0.25, TOP + 0.25, tf - 0.2, tz, 'concreto', 0x6f6c66);
  caja(tx0, tx1, TOP, TOP + 0.12, tz, tb, 'concreto', 0x77736c);
  techo(tx0, tx1, tz, tb, TOP + 0.13, 'concreto', 0x85817a);
  caja(tx0, tx0 + 0.2, TOP + 0.12, TOP + 0.45, tz, tb, 'ladrillo', LAD2);
  caja(tx1 - 0.2, tx1, TOP + 0.12, TOP + 0.45, tz, tb, 'ladrillo', LAD2);
  caja(tx0, tx1, TOP + 0.12, TOP + 0.45, tb - 0.2, tb, 'ladrillo', LAD2);
  // lift and stair housing
  caja(8.4, 13.0, TOP + 0.1, 31.3, 20, 25.5, 'ladrillo', LAD2);
  caja(8.25, 13.15, 31.3, 31.45, 19.85, 25.65, 'concreto', 0x77736c);
  ventana('frente', 9.4, 10.6, 30.0, 30.8, 20, { vidrio: VIDOSC, marco: MARCO });
  caja(11.6, 12.4, TOP + 0.1, 31.0, 25.5, 25.56, 'metal', 0x7d807e);
  // chimney near the front edge and aerial
  caja(14.6, 15.2, TOP + 0.1, TOP + 1.0, 13.2, 13.8, 'concreto', 0x6f6c66);
  caja(3.5, 3.55, TOP + 0.1, 31.6, 13.0, 13.05, 'metal', 0x55585a);
}

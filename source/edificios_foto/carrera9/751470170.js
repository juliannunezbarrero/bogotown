export const medidas = { ancho: 31.4, fondo: 31.5, alto: 19.4 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9684a, BR2 = 0x985a40, CON = 0xa39e92, LOSA = 0xb5b0a4;
  const VID = 0x39444a, MAR = 0x3b342f, MAD = 0x8a4526, MAD2 = 0x6b331c;
  const VERDE = 0x2c3a33, REJA = 0x6b5640, OSC = 0x2b2623;
  const H = 16.2;
  // underside of overhanging volumes
  const bajo = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- MAIN MASS ----------
  caja(2.9, 30.8, 0, H, 4, 31, 'ladrillo', BR);
  techo(3.2, 30.5, 4.3, 30.7, H + 0.02, 'concreto', 0x8b8780);

  // ---------- LEFT BLOCK (entrance street), wall with real openings ----------
  const XI = 1.7, XV = 2.05, Z0 = 16, Z1 = 31;
  caja(XV, 2.9, 3.3, H, Z0, Z1, 'ladrillo', BR);
  const filas = [
    { y0: 4.4, y1: 5.5, op: [[26.7, 27.9]] },
    { y0: 5.6, y1: 6.6, op: [[16.6, 25.1]], tira: true },
    { y0: 7.9, y1: 9.7, op: [[18.9, 22], [23.4, 25.4]] },
    { y0: 10.9, y1: 12.7, op: [[18.9, 22], [23.4, 25.4]] },
    { y0: 13.9, y1: 15.2, op: [[16.6, 25.4], [26.7, 27.9]], tira: true }
  ];
  let yy = 3.3;
  for (const f of filas) {
    caja(XI, XV, yy, f.y0, Z0, Z1, 'ladrillo', BR);
    let z = Z0;
    for (const [a, b] of f.op) {
      caja(XI, XV, f.y0, f.y1, z, a, 'ladrillo', BR);
      bajo(XI, XV, a, b, f.y1, 'ladrillo', BR2);
      if (f.tira && b - a > 4) {
        // strip: three panes separated by concrete piers
        const w = b - a;
        caja(XI + 0.08, XV, f.y0, f.y1, a, a + 0.7, 'concreto', CON);
        caja(XI + 0.08, XV, f.y0, f.y1, a + w * 0.4, a + w * 0.45, 'concreto', CON);
        caja(XI + 0.08, XV, f.y0, f.y1, a + w * 0.67, a + w * 0.77, 'concreto', CON);
        ventana('izq', a + 0.7, a + w * 0.4, f.y0, f.y1, XV, { vidrio: VID, marco: MAR, nx: 2 });
        ventana('izq', a + w * 0.45, a + w * 0.67, f.y0, f.y1, XV, { vidrio: VID, marco: MAR, nx: 2 });
        ventana('izq', a + w * 0.77, b, f.y0, f.y1, XV, { vidrio: VID, marco: MAR });
      } else {
        ventana('izq', a, b, f.y0, f.y1, XV, { vidrio: VID, marco: MAR, nx: b - a > 2.5 ? 2 : 1 });
      }
      z = b;
    }
    caja(XI, XV, f.y0, f.y1, z, Z1, 'ladrillo', BR);
    yy = f.y1;
  }
  caja(XI, XV, yy, H, Z0, Z1, 'ladrillo', BR);
  baranda('izq', Z0, Z1, H, 1.85, { alto: 0.9, color: 0x3a3835, cada: 0.3 });
  baranda('fondo', 1.85, 8, H, 30.9, { alto: 0.9, color: 0x3a3835, cada: 0.3 });
  caja(1.62, XI, 4.0, 4.3, 19.4, 19.8, 'metal', 0x5a4032);
  caja(1.62, XI, 13.2, 13.45, 21.6, 21.9, 'metal', 0x5a4032);

  // canopy slab over the ground floor
  caja(0.8, 2.9, 3.0, 3.3, 11, 31, 'concreto', LOSA);
  bajo(0.8, 2.9, 11, 31, 3.0, 'concreto', 0x8f8a80);

  // recessed ground floor: timber garage, marble column, lobby
  caja(1.7, 2.9, 0, 3.0, 29.8, 31, 'ladrillo', BR);
  pano('izq', 22, 29.8, 0, 3.0, 2.88, 'liso', MAD2);
  for (let i = 0; i < 32; i++) {
    const z = 22.05 + i * 0.242;
    caja(2.76, 2.9, 0.08, 2.92, z, z + 0.15, 'liso', MAD);
  }
  caja(2.72, 2.9, 1.45, 1.55, 22, 29.8, 'liso', MAD2);
  caja(1.7, 2.9, 0, 3.0, 20.7, 22, 'liso', VERDE);
  caja(1.0, 2.9, 0, 0.15, 13, 21.6, 'concreto', LOSA);
  caja(1.35, 2.9, 0.15, 0.3, 13, 21.6, 'concreto', LOSA);
  ventana('izq', 18.1, 20.65, 0.3, 2.95, 2.88, { vidrio: 0x2a3134, marco: MAD, grosor: 0.14 });
  caja(2.78, 2.9, 0.3, 2.95, 16.7, 18.1, 'liso', MAD);
  pano('izq', 17.3, 17.48, 0.6, 2.7, 2.76, 'vidrio', 0x22282b);
  caja(2.68, 2.78, 1.3, 1.5, 17.86, 18.0, 'metal', 0xc9c5bc);
  ventana('izq', 16.05, 16.7, 0.3, 2.95, 2.88, { vidrio: 0x2a3134, marco: MAD });

  // sign wall beside the door
  caja(2.2, 2.9, 0, 3.0, 10, 15.9, 'ladrillo', BR);
  ventana('izq', 11, 15.6, 2.2, 2.8, 2.2, { vidrio: 0x26302c, marco: MAR, nx: 3 });
  caja(2.12, 2.2, 1.2, 2.0, 12.6, 15.2, 'concreto', 0xbdb5a2);
  aviso('izq', 12.7, 15.1, 1.25, 1.95, 2.1, 'EDIFICIO AZAHARA', { fondo: 0xbdb5a2, tinta: 0x6c6455 });

  // ---------- GLAZED BALCONY BAY WITH CONCRETE BANDS (left side) ----------
  const bandas = [3.3, 6.5, 9.6, 12.7];
  for (let i = 0; i < 4; i++) {
    const b0 = i === 0 ? 3.3 : bandas[i];
    const b1 = i === 0 ? 3.8 : bandas[i] + 0.85;
    const t = i < 3 ? bandas[i + 1] : 15.4;
    caja(1.95, 2.9, b0, b1, 10, 16, 'concreto', CON);
    bajo(1.95, 2.9, 10, 16, b0, 'concreto', 0x85817a);
    ventana('izq', 10.05, 15.95, b1, t, 2.88, { vidrio: VID, marco: 0x77756f, nx: 4 });
    for (let k = 1; k <= 4; k++) {
      const y = b1 + (t - b1) * k / 5;
      caja(2.0, 2.05, y, y + 0.05, 10, 16, 'metal', 0xa8a69f);
    }
    baranda('izq', 10, 16, b1, 2.2, { alto: 0.8, color: 0x55534e, cada: 0.25 });
  }
  caja(1.95, 2.9, 15.4, H, 10, 16, 'concreto', CON);
  bajo(1.95, 2.9, 10, 16, 15.4, 'concreto', 0x85817a);

  // ---------- FRONT LEFT CORNER BLOCK ----------
  caja(1.7, 2.9, 0, H, 2.8, 10, 'ladrillo', BR);
  caja(2.9, 11.8, 0, H, 2.8, 4, 'ladrillo', BR);
  const pisos = [3.0, 6.1, 9.2, 12.3]; // underside of each projecting band
  for (const y of pisos) {
    ventana('izq', 4.2, 7.8, y + 1.2, y + 2.85, 1.7, { vidrio: VID, marco: MAR, nx: 3 });
    ventana('frente', 2.8, 5.6, y + 1.2, y + 2.85, 2.8, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('frente', 7.3, 10.1, y + 1.2, y + 2.85, 2.8, { vidrio: 0x59646a, marco: 0x4a443e, nx: 2 });
    caja(7.2, 10.2, y + 2.85, y + 3.0, 2.68, 2.8, 'ladrillo', BR2);
  }
  // projecting pier with concrete foot
  caja(10.3, 11.8, 2.9, H, 2.2, 2.8, 'ladrillo', BR);
  caja(10.25, 11.3, 2.8, 2.9, 2.15, 2.8, 'concreto', LOSA);
  bajo(10.25, 11.3, 2.15, 2.8, 2.8, 'concreto', LOSA);
  bajo(10.3, 11.8, 2.2, 2.8, 2.9, 'ladrillo', BR2);

  // ---------- RECESSED BALCONIES WITH PLANTERS ----------
  caja(11.8, 14.3, 0, 3.0, 2.8, 4, 'ladrillo', BR);
  for (let k = 0; k < 7; k++) {
    caja(12.1, 13.4, 2.0 + k * 0.13, 2.07 + k * 0.13, 2.74, 2.8, 'metal', 0xc5c5bf);
  }
  for (const y of pisos) {
    caja(11.8, 14.3, y, y + 1.2, 2.6, 4, 'ladrillo', BR);
    bajo(11.8, 14.3, 2.6, 4, y, 'ladrillo', BR2);
    caja(11.95, 14.15, y + 1.2, y + 1.38, 2.75, 3.1, 'liso', 0x3f5a30);
    ventana('frente', 12.2, 14.1, y + 1.2, y + 2.8, 4, { vidrio: VID, marco: MAR, nx: 2 });
  }
  caja(11.8, 14.3, 15.4, H, 2.8, 4, 'ladrillo', BR);
  bajo(11.8, 14.3, 2.8, 4, 15.4, 'ladrillo', BR2);

  // ---------- CENTRAL SLOT: garden door, glass and concrete ----------
  ventana('frente', 14.4, 16.1, 0.1, 2.9, 4, { vidrio: 0x4a4f4c, marco: 0x8b7b5d, nx: 4, ny: 6, grosor: 0.05 });
  for (const y of pisos) {
    caja(14.3, 16.2, y, y + 0.9, 3.2, 4, 'concreto', LOSA);
    bajo(14.3, 16.2, 3.2, 4, y, 'concreto', CON);
    ventana('frente', 14.35, 16.15, y + 0.9, y + 3.05, 4, { vidrio: 0x5d6a70, marco: 0x8d8b85, nx: 2 });
  }
  caja(14.3, 16.2, 15.4, H, 3.2, 4, 'concreto', LOSA);
  bajo(14.3, 16.2, 3.2, 4, 15.4, 'concreto', CON);

  // ---------- BRICK PIER RIGHT OF THE SLOT ----------
  caja(16.2, 19, 0, H, 2.8, 4, 'ladrillo', BR);
  caja(17.9, 19, 2.9, H, 2.3, 2.8, 'ladrillo', BR);
  caja(17.85, 19, 2.8, 2.9, 2.25, 2.8, 'concreto', LOSA);
  bajo(17.85, 19, 2.25, 2.8, 2.8, 'concreto', LOSA);
  for (const y of pisos) {
    caja(16.2, 17.9, y, y + 1.2, 2.4, 2.8, 'ladrillo', BR);
    bajo(16.2, 17.9, 2.4, 2.8, y, 'ladrillo', BR2);
    caja(16.3, 17.8, y + 1.2, y + 1.38, 2.5, 2.75, 'liso', 0x3f5a30);
    ventana('frente', 16.4, 17.7, y + 1.4, y + 2.85, 2.8, { vidrio: VID, marco: MAR });
  }

  // ---------- RIGHT SIDE: recessed windows and long projecting bays ----------
  const BX0 = 20.6, BX1 = 30.8, BZ = 2.4;
  for (const y of pisos) {
    ventana('frente', 19.1, 20.55, y + 1.1, y + 2.9, 4, { vidrio: 0x1f2528, marco: OSC, nx: 2 });
    // brick apron with darker soldier courses
    caja(BX0, BX1, y, y + 1.3, BZ, 4, 'ladrillo', BR);
    caja(BX0 - 0.04, BX1, y + 1.2, y + 1.32, BZ - 0.05, 4, 'ladrillo', BR2);
    caja(BX0 + 0.05, BX1, y - 0.1, y, BZ + 0.1, 4, 'liso', 0x6d3c2a);
    bajo(BX0 + 0.05, BX1, BZ + 0.1, 4, y - 0.1, 'liso', 0x6d3c2a);
    bajo(BX0, BX1, BZ, 4, y, 'ladrillo', BR2);
    // glazed box, slightly set back, turning the corner
    caja(BX0 + 0.15, BX1 - 0.1, y + 1.3, y + 3.1, BZ + 0.2, 4, 'vidrio', 0x2b3337);
    ventana('frente', BX0 + 0.15, 25.6, y + 1.32, y + 3.0, BZ + 0.2, { vidrio: 0x2b3337, marco: 0x6a655d, nx: 3 });
    caja(25.6, 26.1, y + 1.3, y + 3.1, BZ + 0.1, 4, 'ladrillo', BR);
    ventana('frente', 26.1, BX1 - 0.1, y + 1.32, y + 3.0, BZ + 0.2, { vidrio: 0x2b3337, marco: 0x6a655d, nx: 3 });
    ventana('izq', BZ + 0.2, 3.95, y + 1.32, y + 3.0, BX0 + 0.15, { vidrio: 0x2b3337, marco: 0x6a655d });
  }
  caja(BX0, BX1, 15.4, H, BZ, 4, 'ladrillo', BR);
  bajo(BX0, BX1, BZ, 4, 15.4, 'ladrillo', BR2);
  // floodlights on the first apron
  for (const x of [21.6, 25.0, 28.4]) {
    caja(x, x + 0.2, 3.8, 3.95, BZ - 0.14, BZ, 'metal', 0xd8d8d2);
  }
  // ground floor openings under the bays
  ventana('frente', 21.6, 24.6, 0.9, 2.5, 4, { vidrio: 0x1f2528, marco: OSC, nx: 3 });
  ventana('frente', 26.4, 30, 0.2, 2.5, 4, { vidrio: 0x1f2528, marco: OSC, nx: 4 });

  // ---------- GARDEN FENCE ON LOW BRICK WALL ----------
  caja(0.9, 31.2, 0, 0.45, 0.8, 1.05, 'ladrillo', BR2);
  baranda('frente', 0.9, 31.2, 0.45, 0.92, { alto: 1.95, color: REJA, cada: 0.2 });
  caja(0.9, 31.2, 1.85, 1.91, 0.89, 0.95, 'metal', REJA);
  for (let i = 0; i <= 12; i++) {
    const x = 0.9 + i * 2.518;
    caja(x, x + 0.08, 0.45, 2.55, 0.88, 0.96, 'metal', REJA);
  }
  caja(1.7, 1.95, 0, 0.45, 1.05, 2.8, 'ladrillo', BR2);
  baranda('izq', 1.0, 2.8, 0.45, 1.8, { alto: 1.95, color: REJA, cada: 0.2 });
  caja(30.55, 30.8, 0, 2.2, 1.05, 4, 'ladrillo', BR2);

  // ---------- BACK ----------
  rejilla(3.2, 30.2, 3.6, 16.0, 6, 4, (a0, a1, y0, y1, i) => {
    const m = i % 2 ? 0.7 : 1.2;
    ventana('fondo', a0 + m, a1 - m, y0 + 0.9, y1 - 0.5, 31, { vidrio: VID, marco: MAR, nx: 2 });
  });
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 5 + i * 6.3, 7.6 + i * 6.3, 0.9, 2.4, 31, { vidrio: VID, marco: MAR, nx: 2 });
  }

  // ---------- RIGHT SIDE: mostly blank, a few small windows ----------
  for (const y of pisos) {
    for (const z of [8, 15.5, 23]) {
      ventana('der', z, z + 1.6, y + 1.3, y + 2.7, 30.8, { vidrio: VID, marco: MAR });
    }
  }

  // ---------- ROOF ----------
  caja(30.55, 30.8, H, H + 0.5, 4, 31, 'ladrillo', BR);
  caja(8, 30.55, H, H + 0.5, 30.75, 31, 'ladrillo', BR);
  caja(1.7, 30.8, H, H + 0.12, 2.8, 3.1, 'concreto', LOSA);
  baranda('frente', 1.8, 30.7, H + 0.12, 2.95, { alto: 0.85, color: 0x3a3835, cada: 0.35 });
  baranda('izq', 3.0, 16, H, 2.1, { alto: 0.95, color: 0x3a3835, cada: 0.35 });
  // set-back penthouse
  caja(5, 27, H, 19.1, 6, 24, 'ladrillo', BR);
  caja(4.8, 27.2, 19.1, 19.3, 5.8, 24.2, 'concreto', LOSA);
  bajo(4.8, 27.2, 5.8, 24.2, 19.1, 'concreto', CON);
  techo(5.1, 26.9, 6.1, 23.9, 19.32, 'concreto', 0x8b8780);
  for (let i = 0; i < 4; i++) {
    const x = 6.2 + i * 5.2;
    ventana('frente', x, x + 3.6, 16.4, 18.6, 6, { vidrio: VID, marco: MAR, nx: 3 });
    ventana('fondo', x, x + 3, 17, 18.5, 24, { vidrio: VID, marco: MAR, nx: 2 });
  }
  for (let i = 0; i < 3; i++) {
    const z = 7.5 + i * 5.4;
    ventana('izq', z, z + 3.4, 16.5, 18.6, 5, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', z, z + 2, 17, 18.5, 27, { vidrio: VID, marco: MAR });
  }
}

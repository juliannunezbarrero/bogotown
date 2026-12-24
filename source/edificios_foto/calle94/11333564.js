export const medidas = { ancho: 30.1, fondo: 30.5, alto: 21.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x9a5d43, ST = 0x8a8876, DK = 0x24272b, GL = 0x46525e, GB = 0x323d49, RF = 0x7d7a74, COP = 0x5a4038, GR = 0x4f7a2c;
  const TOP = 19.6, HC = 21.6, SOF = 2.9, LOW = 9.35, MID = 14.55;
  const sill = i => 4.2 + 2.6 * i, WH = 1.35;
  const S = 30.2; // mirror axis x = 15.1
  // mirrored helpers: s = 0 left, s = 1 right
  const box = (s, x0, x1, y0, y1, z0, z1, m, c) => s ? caja(S - x1, S - x0, y0, y1, z0, z1, m, c) : caja(x0, x1, y0, y1, z0, z1, m, c);
  const winF = (s, x0, x1, y0, y1, z, o) => s ? ventana('frente', S - x1, S - x0, y0, y1, z, o) : ventana('frente', x0, x1, y0, y1, z, o);
  const winL = (s, z0, z1, y0, y1, x, o) => ventana(s ? 'der' : 'izq', z0, z1, y0, y1, s ? S - x : x, o);
  const panF = (s, x0, x1, y0, y1, z, m, c) => s ? pano('frente', S - x1, S - x0, y0, y1, z, m, c) : pano('frente', x0, x1, y0, y1, z, m, c);
  const panL = (s, z0, z1, y0, y1, x, m, c) => pano(s ? 'der' : 'izq', z0, z1, y0, y1, s ? S - x : x, m, c);
  const W2 = { vidrio: GL, marco: DK, nx: 2, ny: 1 };

  // ---------- main massing ----------
  caja(2.8, 27.4, SOF, TOP, 4.5, 11.5, 'ladrillo', BR);
  caja(0.2, 30.0, 0, TOP, 11, 21.5, 'ladrillo', BR);
  caja(1.2, 29.0, 0, TOP, 21.4, 30.3, 'ladrillo', BR);
  caja(1.5, 28.7, LOW, TOP, 0.7, 5, 'ladrillo', BR);
  caja(9.1, 21.1, SOF, HC, 0.3, 9, 'ladrillo', BR);
  // ground floor core and podium
  caja(1.1, 29.1, 0, SOF, 3, 11, 'ladrillo', BR2);
  // soffit of the overhang
  cuad([1.1, SOF, 0], [29.1, SOF, 0], [29.1, SOF, 3], [1.1, SOF, 3], 'liso', 0x7a5344);

  for (let s = 0; s < 2; s++) {
    // stepped front volumes
    box(s, 1.1, 11.1, SOF, LOW, 0, 5, 'ladrillo', BR);
    box(s, 5.4, 9.1, LOW, MID, 0, 0.8, 'ladrillo', BR);
    box(s, 9.1, 11.1, LOW, HC, 0, 0.3, 'ladrillo', BR);
    // dark copings on the steps
    box(s, 1.1, 5.4, LOW, LOW + 0.07, -0.05, 0.7, 'liso', COP);
    box(s, 1.1, 1.5, LOW, LOW + 0.07, 0.7, 5, 'liso', COP);
    box(s, 5.4, 9.1, MID, MID + 0.07, -0.05, 0.7, 'liso', COP);

    // front windows
    for (let i = 0; i < 6; i++) {
      const y = sill(i);
      winF(s, 2.8, 4.45, y, y + WH, i < 2 ? 0 : 0.7, W2);
      winF(s, 7.2, 8.8, i === 4 ? y + 0.05 : y, y + WH, i < 4 ? 0 : 0.7, W2);
    }
    // stone panel between the two lower outer windows
    panF(s, 2.8, 4.45, sill(0) + WH, sill(1), -0.02, 'concreto', ST);

    // podium terrace beside the front block
    box(s, 1.1, 2.9, SOF, 4.0, 5, 11, 'ladrillo', BR2);
    baranda(s ? 'der' : 'izq', 5, 11, 4.0, s ? S - 1.2 : 1.2, { alto: 1.3, color: 0x1d1d1f, cada: 0.2 });
    for (let k = 0; k < 3; k++) {
      winL(s, 5.7 + k * 1.7, 6.5 + k * 1.7, 1.3, 2.5, 1.1, { vidrio: 0x2a2f35, marco: DK, saliente: 0.04 });
    }

    // recessed side bay: stone parapets and long windows
    for (let i = 0; i < 6; i++) {
      const y = sill(i);
      if (i > 0) box(s, 2.2, 2.8, y - 1.0, y, 5, 11, 'concreto', ST);
      winL(s, 5.2, 10.8, y + 0.05, y + 1.5, 2.8, { vidrio: GL, marco: DK, nx: 4, ny: 1 });
    }

    // rear side volume: glazed corners with stone bands, then regular windows
    for (let i = 0; i < 6; i++) {
      const y = sill(i);
      winF(s, 0.22, 1.7, y, y + 1.45, 11, { vidrio: GL, marco: DK });
      winL(s, 11.02, 12.7, y, y + 1.45, 0.2, { vidrio: GL, marco: DK });
      panF(s, 0.2, 1.7, y - 1.1, y, 10.98, 'concreto', ST);
      panL(s, 11, 12.7, y - 1.1, y, 0.18, 'concreto', ST);
      winL(s, 14.4, 15.8, y, y + WH, 0.2, W2);
      winL(s, 17.6, 19.0, y, y + WH, 0.2, W2);
      winL(s, 23.4, 24.9, y, y + WH, 1.2, W2);
      winL(s, 27.0, 28.5, y, y + WH, 1.2, W2);
    }
  }

  // ---------- great arched window ----------
  const cx = 15.1, cy = 16.2, R = 4;
  caja(11.1, 19.1, SOF, 4.2, 0, 0.3, 'ladrillo', BR);
  ventana('frente', 11.1, 19.1, 4.2, cy, 0.3, { vidrio: GB, marco: DK, grosor: 0.1, saliente: 0.08, nx: 4, ny: 9 });
  const N = 20;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * (1 - i / N), b = Math.PI * (1 - (i + 1) / N);
    const xa = cx + R * Math.cos(a), ya = cy + R * Math.sin(a);
    const xb = cx + R * Math.cos(b), yb = cy + R * Math.sin(b);
    const r = R - 0.12;
    const ua = cx + r * Math.cos(a), va = cy + r * Math.sin(a);
    const ub = cx + r * Math.cos(b), vb = cy + r * Math.sin(b);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, HC, 0], [xa, HC, 0], 'ladrillo', BR);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.3], [xa, ya, 0.3], 'ladrillo', BR2);
    cuad([xa, cy, 0.27], [xb, cy, 0.27], [xb, yb, 0.27], [xa, ya, 0.27], 'vidrio', GB);
    cuad([ua, va, 0.21], [ub, vb, 0.21], [xb, yb, 0.21], [xa, ya, 0.21], 'metal', DK);
  }
  for (let k = -1; k <= 1; k++) {
    const h = Math.sqrt(R * R - 4 * k * k);
    caja(cx + 2 * k - 0.05, cx + 2 * k + 0.05, cy, cy + h - 0.04, 0.2, 0.3, 'metal', DK);
  }
  for (let j = 0; j < 3; j++) {
    const d = j * 1.33, h = Math.sqrt(R * R - d * d) - 0.05;
    caja(cx - h, cx + h, cy + d - 0.05, cy + d + 0.05, 0.2, 0.3, 'metal', DK);
  }
  // thin secondary mullions
  const rh = (cy - 4.2) / 9;
  for (let j = 0; j < 9; j++) {
    for (let k = 0; k < 4; k++) {
      if ((j + k) % 2 === 0) {
        const x = 12.1 + 2 * k;
        caja(x - 0.03, x + 0.03, 4.2 + j * rh, 4.2 + (j + 1) * rh, 0.22, 0.3, 'metal', DK);
      }
    }
  }

  // ---------- ground floor ----------
  caja(8.6, 12.7, 0, SOF, 0.9, 3, 'ladrillo', BR2);
  caja(14.9, 21.6, 0, SOF, 0.9, 3, 'ladrillo', BR2);
  caja(12.7, 14.9, 0, SOF, 1.6, 3, 'ladrillo', BR2);
  ventana('frente', 12.75, 14.85, 0, 2.75, 1.6, { vidrio: 0x3a4148, marco: 0x5a3a2c, grosor: 0.1, nx: 3, ny: 1 });
  caja(14.0, 14.05, 0.8, 1.7, 1.45, 1.6, 'metal', 0xb8b8b8);
  // stone name panel
  caja(15.3, 18.2, 0, SOF, 0.82, 0.9, 'concreto', ST);
  aviso('frente', 15.7, 17.9, 2.05, 2.5, 0.8, 'VANGUARDIA 94', { fondo: ST, tinta: 0x2b2622 });
  aviso('frente', 16.3, 17.3, 1.55, 1.92, 0.8, '13-49', { fondo: ST, tinta: 0x2b2622 });

  // garages, symmetric
  for (let s = 0; s < 2; s++) {
    box(s, 4.6, 8.6, 0, SOF, 1.6, 3, 'ladrillo', BR2);
    panF(s, 5.7, 8.55, 0, 2.6, 1.57, 'metal', 0x1c1d20);
    for (let j = 1; j < 11; j++) panF(s, 5.7, 8.55, j * 0.235, j * 0.235 + 0.03, 1.55, 'metal', 0x34363a);
    const g0 = s ? S - 8.55 : 5.7, g1 = s ? S - 5.7 : 8.55;
    aviso('frente', g0, g1, 2.6, 2.88, 1.54, s ? 'PARQUEADERO 1' : 'PARQUEADERO', { fondo: 0xd9a23a, tinta: 0x1a1a1a });
    const n0 = s ? 22.4 : 7.2;
    pano('frente', n0, n0 + 0.5, 1.6, 2.0, 1.53, 'liso', 0xe6ddd0);
    pano('frente', n0, n0 + 0.5, 1.9, 2.0, 1.52, 'liso', 0xc23a2c);
  }

  // brick planters with clipped hedges
  caja(8.7, 11.9, 0, 0.5, 0.1, 0.9, 'ladrillo', 0xa35f49);
  caja(8.8, 11.8, 0.5, 1.0, 0.15, 0.9, 'liso', GR);
  caja(14.9, 21.5, 0, 0.5, 0.1, 0.9, 'ladrillo', 0xa35f49);
  caja(15.0, 21.4, 0.5, 1.0, 0.15, 0.9, 'liso', GR);

  // small V mark on the facade
  cuad([9.62, 3.8, -0.02], [9.67, 3.8, -0.02], [9.77, 3.45, -0.02], [9.72, 3.45, -0.02], 'liso', DK);
  cuad([9.87, 3.8, -0.02], [9.82, 3.8, -0.02], [9.72, 3.45, -0.02], [9.77, 3.45, -0.02], 'liso', DK);

  // left side basement parking entrance
  pano('izq', 13.4, 17.4, 0, 2.2, 0.17, 'metal', 0x1c1d20);
  aviso('izq', 13.4, 17.4, 2.2, 2.65, 0.17, 'PARQUEADERO', { fondo: 0xc9bfae, tinta: 0x222222 });

  // ---------- back facade ----------
  rejilla(2.2, 28.0, 0, 1, 8, 1, (a0, a1) => {
    const c = (a0 + a1) / 2;
    for (let i = 0; i < 6; i++) ventana('fondo', c - 0.8, c + 0.8, sill(i), sill(i) + WH, 30.3, W2);
  }, { margenX: 0.2, margenY: 0 });
  ventana('fondo', 13.6, 16.6, 0, 2.4, 30.3, { vidrio: 0x3a4148, marco: DK, nx: 3, ny: 1 });

  // ---------- roof ----------
  techo(1.8, 28.4, 9, 11, TOP + 0.02, 'concreto', RF);
  techo(0.5, 29.7, 11.3, 21.2, TOP + 0.02, 'concreto', RF);
  techo(1.5, 28.7, 21.7, 30.0, TOP + 0.02, 'concreto', RF);
  techo(9.4, 20.8, 0.4, 8.7, HC + 0.02, 'concreto', RF);
  // copings
  caja(9.1, 21.1, HC, HC + 0.1, 0, 0.35, 'ladrillo', BR2);
  caja(9.1, 9.4, HC, HC + 0.1, 0.35, 9, 'ladrillo', BR2);
  caja(20.8, 21.1, HC, HC + 0.1, 0.35, 9, 'ladrillo', BR2);
  caja(9.4, 20.8, HC, HC + 0.1, 8.7, 9, 'ladrillo', BR2);
  for (let s = 0; s < 2; s++) {
    box(s, 1.5, 9.1, TOP, TOP + 0.1, 0.7, 1.0, 'ladrillo', BR2);
    box(s, 1.5, 1.8, TOP, TOP + 0.1, 1.0, 5, 'ladrillo', BR2);
    box(s, 0.2, 0.5, TOP, TOP + 0.1, 11, 21.5, 'ladrillo', BR2);
    box(s, 1.2, 1.5, TOP, TOP + 0.1, 21.5, 30.3, 'ladrillo', BR2);
  }
  caja(1.5, 28.7, TOP, TOP + 0.1, 30.0, 30.3, 'ladrillo', BR2);
  // lift and stair housing
  caja(12.1, 18.1, TOP, 21.4, 13.5, 18.5, 'ladrillo', BR2);
  techo(12.3, 17.9, 13.7, 18.3, 21.42, 'concreto', RF);
  pano('fondo', 14.5, 15.5, TOP, 21.2, 18.52, 'metal', 0x55585c);
}

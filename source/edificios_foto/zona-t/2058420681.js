export const medidas = { ancho: 20, fondo: 34, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96604a, BANDA = 0xa56a50, OSC = 0x7c4b3a, JUNTA = 0x80503f;
  const VID = 0x46525a, MARCO = 0x3b3632, SOF = 0x8d8780, CONC = 0xa9a399, NEGRO = 0x26211f;
  const TEJA = 0x4d3a35, REJA = 0x4a332a, METAL = 0xb9bbb8;
  const Y0 = 3.7, PISO = 2.8, AB = 1.3, NP = 6, TOP = 21.8;
  const XI = 2.62, XD = 19.98, ZT = 26, ZW = 0.1, ZN = 0.4;
  const BX0 = 4.6, BX1 = 16.5, ZB = -0.5;

  // box with a visible underside
  const bloque = (x0, x1, y0, y1, z0, z1, m, c, cs) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, cs === undefined ? c : cs);
  };
  // front wall skin with real openings; holes = [x0, x1, y0, y1]
  const muro = (x0, x1, y0, y1, holes) => {
    const xs = [x0, x1];
    holes.forEach(h => { xs.push(h[0]); xs.push(h[1]); });
    xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i], b = xs[i + 1];
      if (b - a < 0.01) continue;
      const mid = (a + b) / 2;
      const hs = holes.filter(h => h[0] < mid && h[1] > mid).sort((p, q) => p[2] - q[2]);
      let y = y0;
      hs.forEach(h => {
        if (h[2] - y > 0.01) bloque(a, b, y, h[2], ZW, ZN + 0.02, 'ladrillo', LAD);
        y = h[3];
      });
      if (y1 - y > 0.01) bloque(a, b, y, y1, ZW, ZN + 0.02, 'ladrillo', LAD);
    }
    holes.forEach(h => {
      pano('frente', h[0] - 0.1, h[1] + 0.1, h[3], h[3] + 0.24, ZW - 0.012, 'ladrillo', OSC);
      pano('frente', h[0] - 0.05, h[1] + 0.05, h[2] - 0.1, h[2], ZW - 0.012, 'ladrillo', OSC);
    });
  };

  // ---------- MASSING ----------
  caja(XI, XD, Y0, TOP, ZN, ZT, 'ladrillo', LAD);            // tower
  caja(0.02, XI, Y0, 10.7, ZN, 4.85, 'ladrillo', LAD);       // low left wing
  caja(0.02, XI, 0, Y0, 0.16, 4.85, 'ladrillo', LAD);        // ground floor, left
  caja(XI, 4.9, 0, Y0, 0.16, 5.2, 'ladrillo', LAD);
  caja(XI, XD, 0, Y0, 5.2, ZT, 'ladrillo', LAD);             // ground floor, set back
  caja(18.6, XD, 0, Y0, ZW, 5.2, 'ladrillo', LAD);           // right pier
  caja(2.7, XD, 0, 3.9, ZT, 33.8, 'ladrillo', LAD);          // rear podium
  techo(2.9, 19.8, ZT, 33.6, 3.92, 'concreto', 0x8a8680);
  cuad([4.9, 3.69, 0.1], [18.6, 3.69, 0.1], [18.6, 3.69, 5.2], [4.9, 3.69, 5.2], 'liso', SOF);

  // ---------- FRONT WALL SKINS ----------
  const hIzq = [];
  for (let k = 0; k < 2; k++) {
    const y = Y0 + AB + k * PISO;
    hIzq.push([0.65, 2.05, y - 0.05, y + 1.5]);
    hIzq.push([3.25, 3.95, y + 0.7, y + 1.45]);
  }
  muro(0.02, 4.7, Y0, 10.7, hIzq);
  muro(XI, 4.7, 10.7, TOP, []);
  for (let k = 0; k < 2; k++) {
    const y = Y0 + AB + k * PISO;
    ventana('frente', 0.65, 1.72, y - 0.05, y + 1.5, 0.36, {vidrio: VID, marco: MARCO});
    ventana('frente', 1.72, 2.05, y - 0.05, y + 1.5, 0.36, {vidrio: VID, marco: MARCO});
    ventana('frente', 3.25, 3.95, y + 0.7, y + 1.45, 0.36, {vidrio: 0x8b979c, marco: MARCO, nx: 2});
  }
  const hDer = [];
  for (let k = 0; k < NP; k++) {
    const y = Y0 + AB + k * PISO;
    hDer.push([16.9, 18.45, y, y + 1.55]);
  }
  muro(16.4, XD, Y0, TOP, hDer);
  hDer.forEach(h => {
    ventana('frente', h[0], h[1] - 0.35, h[2], h[3], 0.36, {vidrio: VID, marco: MARCO});
    ventana('frente', h[1] - 0.35, h[1], h[2], h[3], 0.36, {vidrio: VID, marco: MARCO});
  });

  // soldier course above the left ground floor
  bloque(0.02, 4.6, Y0 - 0.02, Y0 + 0.24, 0.03, 0.2, 'ladrillo', BANDA);

  // ---------- PROJECTING BRICK BANDS + RIBBON WINDOWS ----------
  for (let k = 0; k <= NP; k++) {
    const y = Y0 + k * PISO;
    bloque(BX0, BX1, y, y + AB, ZB, ZN + 0.02, 'ladrillo', BANDA, OSC);
    for (let j = 1; j < 5; j++) {
      const yy = y + j * AB / 5;
      pano('frente', BX0, BX1, yy - 0.012, yy + 0.012, ZB - 0.01, 'liso', JUNTA);
    }
    if (k < NP) {
      const a = y + AB, b = y + PISO;
      ventana('frente', 4.7, 8.4, a, b, 0.34, {vidrio: VID, marco: MARCO, nx: k < 2 ? 2 : 1});
      ventana('frente', 8.4, 8.8, a, b, 0.3, {vidrio: VID, marco: 0x5b544d});
      ventana('frente', 8.8, 12.25, a, b, 0.34, {vidrio: VID, marco: MARCO});
      ventana('frente', 12.25, 12.65, a, b, 0.3, {vidrio: VID, marco: 0x5b544d});
      ventana('frente', 12.65, 16.4, a, b, 0.34, {vidrio: VID, marco: MARCO});
    }
  }

  // ---------- SIGNS ----------
  aviso('frente', 13.4, 16.2, 4.42, 4.76, ZB - 0.025, 'RETIRO 92', {fondo: BANDA, tinta: 0x2b211d});
  aviso('frente', 13.0, 16.4, 4.06, 4.4, ZB - 0.025, 'CALLE 92 Nº 9-79/81', {fondo: BANDA, tinta: 0x2b211d});
  aviso('frente', 1.3, 2.1, 3.36, 3.62, 0.13, '←', {fondo: 0x1c1c1c, tinta: 0xf2f2f2});
  aviso('frente', 3.6, 4.05, 4.02, 4.26, 0.07, 'CL 92', {fondo: 0x1d6b45, tinta: 0xffffff});

  // louvred vent on the left ground floor
  pano('frente', 0.6, 2.2, 2.0, 2.6, 0.14, 'metal', NEGRO);
  for (let i = 0; i < 6; i++) caja(0.6, 2.2, 2.03 + i * 0.1, 2.07 + i * 0.1, 0.1, 0.16, 'metal', 0x4a4440);

  // ---------- GROUND FLOOR: GARAGE ----------
  pano('frente', 4.95, 8.9, 0, 2.15, 5.17, 'liso', NEGRO);
  for (let i = 0; i < 20; i++) {
    const x = 5.0 + i * 0.195;
    caja(x, x + 0.11, 0, 2.1, 5.08, 5.2, 'liso', REJA);
  }
  caja(4.9, 8.9, 2.1, 2.24, 5.04, 5.2, 'metal', 0x3a2a24);
  ventana('frente', 5.3, 8.0, 2.5, 3.45, 5.17, {vidrio: 0x23292d, marco: NEGRO, nx: 2});
  caja(8.9, 9.2, 0, 2.0, 0.1, 5.2, 'ladrillo', LAD);

  // ---------- GROUND FLOOR: ENTRANCE PLATFORM ----------
  caja(9.2, 18.6, 0, 1.2, 1.2, 5.2, 'concreto', CONC);
  caja(9.2, 13.6, 0, 1.4, 0.1, 1.3, 'ladrillo', LAD);
  techo(9.4, 13.4, 0.25, 1.15, 1.42, 'liso', 0x3d5230);
  caja(12.7, 13.5, 0, Y0, 0.3, 1.1, 'ladrillo', LAD);
  for (let i = 0; i < 7; i++) {
    caja(13.6, 15.6, i * 0.171, (i + 1) * 0.171, -1.3 + i * 0.36, 1.25, 'concreto', 0xb9b3a6);
  }
  ventana('frente', 9.5, 13.6, 1.2, 3.5, 5.17, {vidrio: 0x2a3135, marco: NEGRO, nx: 4});
  pano('frente', 14.0, 18.4, 1.2, 3.5, 5.17, 'liso', NEGRO);
  for (let i = 0; i < 22; i++) {
    const x = 14.05 + i * 0.198;
    caja(x, x + 0.1, 1.2, 3.45, 5.1, 5.2, 'liso', REJA);
  }

  // access ramp rising to the right, with brick parapets
  cuad([15.7, 0.12, -0.9], [18.6, 1.2, -0.9], [18.6, 1.2, 1.2], [15.7, 0.12, 1.2], 'concreto', CONC);
  cuad([15.6, 0, -1.1], [18.8, 0, -1.1], [18.8, 1.6, -1.1], [15.6, 0.85, -1.1], 'ladrillo', LAD);
  cuad([15.6, 0, -0.9], [18.8, 0, -0.9], [18.8, 1.6, -0.9], [15.6, 0.85, -0.9], 'ladrillo', LAD);
  cuad([15.6, 0.85, -1.1], [18.8, 1.6, -1.1], [18.8, 1.6, -0.9], [15.6, 0.85, -0.9], 'ladrillo', BANDA);
  cuad([15.6, 0, -1.1], [15.6, 0, -0.9], [15.6, 0.85, -0.9], [15.6, 0.85, -1.1], 'ladrillo', LAD);
  caja(18.6, 18.8, 0, 1.6, -1.1, 0.12, 'ladrillo', LAD);
  cuad([15.6, 0, 1.18], [18.6, 0, 1.18], [18.6, 2.15, 1.18], [15.6, 1.3, 1.18], 'ladrillo', LAD);
  cuad([15.6, 1.2, 1.38], [18.6, 1.2, 1.38], [18.6, 2.15, 1.38], [15.6, 1.3, 1.38], 'ladrillo', LAD);
  cuad([15.6, 1.3, 1.18], [18.6, 2.15, 1.18], [18.6, 2.15, 1.38], [15.6, 1.3, 1.38], 'ladrillo', BANDA);
  pano('frente', 18.15, 18.5, 0.75, 1.05, -1.115, 'metal', NEGRO);

  // ---------- LOW WING ROOF ----------
  techo(0.2, XI, 0.4, 4.7, 10.72, 'concreto', 0x8a8680);
  caja(0.02, XI, 10.7, 10.85, ZW, 0.3, 'ladrillo', OSC);
  caja(0.02, 0.22, 10.7, 10.85, 0.3, 4.85, 'ladrillo', OSC);
  baranda('frente', 0.05, 2.6, 10.85, 0.2, {alto: 0.65, color: 0x77797a, cada: 1.2});
  baranda('izq', 0.2, 4.8, 10.85, 0.12, {alto: 0.65, color: 0x77797a, cada: 1.2});

  // ---------- LEFT SIDE ----------
  for (let k = 0; k < 2; k++) {
    const y = Y0 + AB + k * PISO;
    ventana('izq', 6.6, 8.2, y, y + 1.5, XI, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (let k = 0; k < NP; k++) {
    const y = Y0 + AB + k * PISO;
    [10.5, 14.5, 18.5, 22.5].forEach((z, i) => {
      const w = i % 2 ? 0.9 : 1.8;
      ventana('izq', z, z + w, y, y + 1.5, XI, {vidrio: VID, marco: MARCO, nx: i % 2 ? 1 : 2});
      pano('izq', z - 0.1, z + w + 0.1, y + 1.5, y + 1.74, XI - 0.015, 'ladrillo', OSC);
    });
  }

  // ---------- BACK ----------
  for (let k = 0; k <= NP; k++) {
    const y = Y0 + k * PISO;
    if (k > 0) bloque(4.6, 18.0, y, y + AB, ZT - 0.05, ZT + 0.4, 'ladrillo', BANDA, OSC);
    if (k < NP) {
      rejilla(4.7, 17.9, y + AB, y + PISO, 4, 1, (a0, a1, b0, b1) => {
        ventana('fondo', a0, a1, b0, b1, ZT, {vidrio: VID, marco: MARCO, nx: 2});
      }, {margenX: 0.04, margenY: 0});
    }
  }
  rejilla(4, 19, 0.9, 2.9, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 33.8, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.6, margenY: 0});
  baranda('fondo', 2.8, 19.9, 3.9, 33.7, {alto: 1.0, color: NEGRO, cada: 0.4});

  // ---------- MAIN ROOF ----------
  techo(2.8, 19.8, 1.2, ZT - 0.2, TOP + 0.02, 'concreto', 0x86827c);
  caja(XI, XI + 0.2, TOP, TOP + 0.4, 1.1, ZT, 'ladrillo', LAD);
  caja(XD - 0.2, XD, TOP, TOP + 0.4, ZW, ZT, 'ladrillo', LAD);
  caja(XI, XD, TOP, TOP + 0.4, ZT - 0.2, ZT, 'ladrillo', LAD);
  caja(16.5, XD, TOP, TOP + 0.4, ZW, 0.3, 'ladrillo', LAD);
  // clay tile eaves along the front
  caja(XI, 16.5, TOP, TOP + 0.45, 0.9, 1.1, 'ladrillo', LAD);
  inclinado(BX0, BX1, TOP + 0.06, ZB - 0.06, TOP + 0.48, 0.95, 'liso', TEJA);
  inclinado(XI, BX0, TOP + 0.06, ZW - 0.06, TOP + 0.48, 0.95, 'liso', TEJA);
  cuad([BX0, TOP, ZB], [BX0, TOP + 0.06, ZB - 0.06], [BX0, TOP + 0.48, 0.95], [BX0, TOP, 0.95], 'liso', TEJA);
  cuad([BX1, TOP, ZB], [BX1, TOP + 0.06, ZB - 0.06], [BX1, TOP + 0.48, 0.95], [BX1, TOP, 0.95], 'liso', TEJA);
  for (let i = 0; i < 48; i++) {
    const x = BX0 + 0.03 + i * 0.248;
    caja(x, x + 0.14, TOP - 0.02, TOP + 0.13, ZB - 0.08, ZB + 0.12, 'liso', TEJA);
    inclinado(x, x + 0.14, TOP + 0.13, ZB - 0.08, TOP + 0.54, 0.95, 'liso', 0x5e463e);
  }
  for (let i = 0; i < 8; i++) {
    const x = XI + 0.03 + i * 0.245;
    caja(x, x + 0.14, TOP - 0.02, TOP + 0.13, ZW - 0.08, ZW + 0.12, 'liso', TEJA);
    inclinado(x, x + 0.14, TOP + 0.13, ZW - 0.08, TOP + 0.54, 0.95, 'liso', 0x5e463e);
  }
  // small brick piers on the eaves
  caja(4.5, 4.75, TOP - 0.1, TOP + 0.75, -0.3, 0.3, 'ladrillo', LAD);
  caja(15.2, 15.6, TOP, TOP + 0.85, 0.2, 0.9, 'ladrillo', LAD);
  caja(15.8, 16.3, TOP, TOP + 1.0, 0.4, 1.1, 'ladrillo', LAD);

  // stair / lift core set back on the roof
  caja(8, 14, TOP, 24.1, 9, 16, 'ladrillo', LAD);
  techo(7.99, 14.01, 8.99, 16.01, 24.12, 'concreto', 0x86827c);
  ventana('frente', 9, 11.5, TOP + 0.7, 23.6, 9, {vidrio: VID, marco: MARCO, nx: 3});

  // corner pergola on the right roof terrace
  const PX0 = 16.6, PX1 = 19.9, PZ0 = 0.15, PZ1 = 5.4, PY = 23.6;
  [PX0, PX1 - 0.1].forEach(x => {
    [PZ0, (PZ0 + PZ1) / 2, PZ1 - 0.1].forEach(z => {
      caja(x, x + 0.1, TOP, PY, z, z + 0.1, 'metal', METAL);
    });
    bloque(x, x + 0.1, PY, PY + 0.16, PZ0, PZ1, 'metal', METAL);
  });
  bloque(PX0, PX1, PY, PY + 0.16, PZ0, PZ0 + 0.1, 'metal', METAL);
  bloque(PX0, PX1, PY, PY + 0.16, PZ1 - 0.1, PZ1, 'metal', METAL);
  for (let i = 0; i < 11; i++) {
    const z = PZ0 + 0.05 + i * 0.505;
    bloque(PX0, PX1, PY + 0.14, PY + 0.26, z, z + 0.08, 'metal', METAL);
  }
  baranda('frente', 16.6, 19.9, TOP + 0.4, 0.2, {alto: 0.6, color: 0x55585a, cada: 0.5});
  baranda('der', 0.2, 5.4, TOP + 0.4, 19.88, {alto: 0.6, color: 0x55585a, cada: 0.5});
}

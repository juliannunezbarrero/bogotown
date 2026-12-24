export const medidas = { ancho: 33.7, fondo: 19.8, alto: 19.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb06c50, BR2 = 0x9a5a43, CO = 0x9d9686, MA = 0x4b453f;
  const VI = 0xa3b2b7, VI2 = 0x7f9097, OSC = 0x38353c, PU = 0x7d7468;
  const TOP = 17.8, AZ = 17.0;
  const op = { vidrio: VI, marco: MA };
  const pisos = [0, 1, 2, 3].map(k => [6.3 + 2.8 * k, 8.0 + 2.8 * k]);
  // spandrel heights between window rows
  const antep = [[5.3, 6.3], [8.2, 9.1], [11.0, 11.9], [13.8, 14.7], [16.6, TOP]];

  // ---------- Ground levels (garage + first floor), set back under the slab ----------
  caja(0.3, 32.7, 0, 2.2, 0.9, 19.5, 'ladrillo', BR);
  caja(0.3, 33.1, 2.2, 5.0, 0.5, 19.5, 'ladrillo', BR);

  // front: solid brick between openings
  const vf = [[0.6, 6.8], [10.5, 14.6], [15.4, 17.2], [20.0, 25.4]];
  let c = 0.3;
  for (const v of vf) { caja(c, v[0], 0, 2.2, 0.5, 0.9, 'ladrillo', BR); c = v[1]; }
  caja(c, 33.1, 0, 2.2, 0.5, 0.9, 'ladrillo', BR);
  // right side: solid brick between openings
  const vd = [[1.2, 3.1], [3.9, 9.3], [10.0, 15.0], [15.8, 19.1]];
  c = 0.9;
  for (const v of vd) { caja(32.7, 33.1, 0, 2.2, c, v[0], 'ladrillo', BR); c = v[1]; }
  caja(32.7, 33.1, 0, 2.2, c, 19.5, 'ladrillo', BR);

  // concrete lintels over the garages
  caja(0.3, 26.2, 2.2, 2.42, 0.4, 0.5, 'concreto', CO);
  caja(33.1, 33.2, 2.2, 2.42, 0.5, 19.5, 'concreto', CO);

  // front garage doors with horizontal slats
  for (const i of [0, 2, 3]) {
    const a = vf[i][0], b = vf[i][1];
    pano('frente', a, b, 0, 2.2, 0.88, 'metal', PU);
    for (let k = 1; k < 9; k++) caja(a, b, k * 0.24, k * 0.24 + 0.03, 0.84, 0.9, 'metal', 0x5b544b);
  }
  // entrance with white metal grille
  pano('frente', 10.5, 14.6, 0, 2.2, 0.88, 'liso', 0x2b2826);
  for (let k = 0; k <= 16; k++) {
    const x = 10.5 + k * 0.25;
    caja(x, x + 0.04, 0, 2.2, 0.7, 0.74, 'metal', 0xb9b4a8);
  }
  for (let k = 0; k < 9; k++) caja(10.5, 14.6, 0.1 + k * 0.25, 0.13 + k * 0.25, 0.72, 0.76, 'metal', 0xb9b4a8);
  // side garage doors
  for (const v of vd) {
    pano('der', v[0], v[1], 0, 2.2, 32.72, 'metal', PU);
    for (let k = 1; k < 9; k++) caja(32.7, 32.76, k * 0.24, k * 0.24 + 0.03, v[0], v[1], 'metal', 0x5b544b);
  }

  // first floor windows, front
  const y0 = 2.95, y1 = 4.65;
  const bajas = [[0.6, 2.6, 2], [5.0, 8.8, 2], [10.3, 12.9, 2], [12.9, 15.7, 2], [17.4, 20.6, 2], [20.6, 24.6, 2], [28.6, 31.4, 2], [31.4, 32.1, 1]];
  for (const b of bajas) ventana('frente', b[0], b[1], y0, y1, 0.5, { vidrio: VI2, marco: MA, nx: b[2], ny: 1 });
  for (const s of [[0.5, 2.7], [4.9, 8.9], [10.2, 15.8], [17.3, 24.7], [28.5, 32.2]])
    caja(s[0], s[1], y0 - 0.12, y0, 0.4, 0.5, 'ladrillo', BR2);
  // white security bars
  for (const r of [[20.7, 24.5], [28.7, 31.3]]) {
    const n = Math.round((r[1] - r[0]) / 0.2);
    for (let k = 0; k <= n; k++) {
      const x = r[0] + (r[1] - r[0]) * k / n;
      pano('frente', x - 0.012, x + 0.012, y0, y1, 0.43, 'metal', 0xd5d5cf);
    }
    for (let k = 1; k < 4; k++) pano('frente', r[0], r[1], y0 + k * 0.42, y0 + k * 0.42 + 0.025, 0.43, 'metal', 0xd5d5cf);
  }
  // first floor windows, right side
  for (const s of [[4.1, 8.1], [11.1, 15.1]]) {
    ventana('der', s[0], s[1], y0, y1, 33.1, { vidrio: VI2, marco: MA, nx: 4, ny: 1 });
    caja(33.1, 33.2, y0 - 0.12, y0, s[0] - 0.1, s[1] + 0.1, 'ladrillo', BR2);
  }
  for (let k = 0; k <= 20; k++) {
    const z = 4.2 + k * 0.19;
    pano('der', z - 0.012, z + 0.012, y0, y1, 33.17, 'metal', 0xcfc8b4);
  }

  // signs
  aviso('frente', 10.8, 12.6, 2.5, 2.82, 0.46, 'olympus', { fondo: BR, tinta: 0x4a4038 });
  aviso('frente', 32.25, 33.0, 3.8, 4.15, 0.46, 'Av Carrera 11 Calle 114', { fondo: 0x1d5a48, tinta: 0xffffff });

  // ---------- Perimeter concrete slab ----------
  caja(0, 33.7, 5.0, 5.3, -0.1, 19.8, 'concreto', CO);
  for (const s of [[0, 4.7], [14.1, 18.5], [24.9, 29.0]])
    caja(s[0], s[1], 4.95, 5.3, -0.62, -0.1, 'concreto', CO);

  // ---------- Upper core ----------
  caja(0.2, 33.1, 5.3, AZ, 1.2, 19.5, 'ladrillo', BR);
  caja(0.2, 32.8, 5.3, AZ, 0.3, 1.2, 'ladrillo', BR);
  techo(0.2, 33.1, 1.2, 19.5, AZ + 0.02, 'concreto', 0x8f8a80);

  // ---------- Projecting brick piers ----------
  caja(14.2, 18.4, 5.3, TOP, -0.5, 0.3, 'ladrillo', BR);
  const pilar = (a, b, s0, s1) => {
    const b0 = 6.1, b1 = 16.8;
    caja(a, s0, 5.3, TOP, -0.5, 0.3, 'ladrillo', BR);
    caja(s1, b, 5.3, TOP, -0.5, 0.3, 'ladrillo', BR);
    caja(s0, s1, 5.3, b0, -0.5, 0.3, 'ladrillo', BR);
    caja(s0, s1, b1, TOP, -0.5, 0.3, 'ladrillo', BR);
    caja(s0, s1, b0, b1, -0.25, 0.3, 'liso', 0x2e2a2c);
    ventana('frente', s0, s1, b0, b1, -0.25, { vidrio: OSC, marco: MA, grosor: 0.05, nx: 1, ny: 8 });
    // open top-hung sashes
    for (const y of [10.9, 13.7, 16.5]) {
      cuad([s0, y, -0.5], [s1, y, -0.5], [s1, y - 0.55, -0.82], [s0, y - 0.55, -0.82], 'vidrio', 0xb9c3c4);
      caja(s0, s1, y, y + 0.05, -0.52, -0.25, 'metal', 0x8a857b);
    }
  };
  pilar(0, 4.6, 2.5, 3.0);
  pilar(25.0, 28.9, 26.5, 27.05);

  // ---------- Recessed window bays ----------
  const bahia = (a, b, hojas) => {
    for (const s of antep) caja(a, b, s[0], s[1], 0, 0.3, 'ladrillo', BR);
    for (const p of pisos) {
      caja(a, b, p[1], p[1] + 0.2, -0.12, 0.3, 'concreto', CO);
      caja(a, b, p[0] - 0.08, p[0], -0.05, 0, 'ladrillo', BR2);
      for (const h of hojas) ventana('frente', h[0], h[1], p[0], p[1], 0.3, { vidrio: h[3] || VI, marco: MA, nx: h[2], ny: 1 });
    }
  };
  bahia(4.6, 14.2, [[4.6, 9.2, 2, VI2], [9.2, 13.0, 2], [13.0, 14.2, 1]]);
  bahia(18.4, 25.0, [[18.4, 19.0, 1], [19.0, 20.9, 1, VI2], [20.9, 25.0, 2]]);

  // ---------- Glazed corner bay ----------
  for (const s of antep) caja(28.9, 33.1, s[0], s[1], 0, 1.2, 'ladrillo', BR);
  for (const p of pisos) {
    caja(28.9, 33.25, p[1], p[1] + 0.2, -0.15, 1.2, 'concreto', CO);
    caja(28.9, 33.15, p[0] - 0.08, p[0], -0.05, 0, 'ladrillo', BR2);
    ventana('frente', 28.9, 29.6, p[0], p[1], 0.3, op);
    ventana('frente', 29.6, 32.8, p[0], p[1], 0.3, { vidrio: 0xb4c0c2, marco: MA, nx: 2, ny: 1 });
    ventana('der', 0.3, 1.2, p[0], p[1], 32.8, { vidrio: VI, marco: MA, nx: 2, ny: 1 });
  }

  // ---------- Right side facade ----------
  caja(33.1, 33.4, 5.3, TOP, 1.2, 5.8, 'ladrillo', BR);
  caja(32.8, 33.1, AZ, TOP, 1.2, 19.5, 'ladrillo', BR);
  caja(33.1, 33.7, 5.3, TOP, 15.6, 19.8, 'ladrillo', BR);
  for (const s of antep) caja(33.1, 33.4, s[0], s[1], 5.8, 15.6, 'ladrillo', BR);
  for (const p of pisos) {
    caja(33.1, 33.52, p[1], p[1] + 0.2, 5.8, 15.6, 'concreto', CO);
    caja(33.4, 33.45, p[0] - 0.08, p[0], 5.8, 15.6, 'ladrillo', BR2);
    ventana('der', 5.8, 7.3, p[0], p[1], 33.1, op);
    ventana('der', 7.3, 10.9, p[0], p[1], 33.1, { vidrio: VI2, marco: MA, nx: 2, ny: 1 });
    ventana('der', 10.9, 15.0, p[0], p[1], 33.1, { vidrio: VI, marco: MA, nx: 2, ny: 1 });
    ventana('der', 15.0, 15.6, p[0], p[1], 33.1, op);
  }

  // ---------- Left side (inferred: mostly blank) ----------
  caja(0, 0.2, 5.3, TOP, 0.3, 19.5, 'ladrillo', BR);
  for (const p of pisos) {
    for (const z of [[6.0, 8.0], [12.0, 15.0]]) {
      ventana('izq', z[0], z[1], p[0], p[1], 0, { vidrio: VI2, marco: MA, nx: 2, ny: 1 });
    }
  }

  // ---------- Back (inferred, same rhythm) ----------
  caja(0, 33.1, 5.3, TOP, 19.5, 19.8, 'ladrillo', BR);
  for (const p of pisos) {
    for (const v of [[2.0, 7.0], [9.5, 14.5], [19.0, 24.0], [26.5, 31.5]]) {
      ventana('fondo', v[0], v[1], p[0], p[1], 19.8, { vidrio: VI2, marco: MA, nx: 3, ny: 1 });
    }
    ventana('fondo', 16.2, 17.4, p[0] + 0.5, p[1], 19.8, { vidrio: VI2, marco: MA });
  }
  for (const v of [[2.0, 7.0], [9.5, 14.5], [19.0, 24.0], [26.5, 31.5]])
    ventana('fondo', v[0], v[1], y0, y1, 19.5, { vidrio: VI2, marco: MA, nx: 3, ny: 1 });

  // ---------- Roof ----------
  // glass balustrade behind the parapet of the central bay
  caja(18.4, 25.0, AZ, TOP, 0.3, 0.42, 'ladrillo', BR);
  baranda('frente', 18.4, 25.0, TOP, 0.25, { alto: 0.6, color: 0x33353a, vidrio: 0x9fb0b8 });
  // stair and lift housing
  caja(13.0, 17.5, AZ, 18.9, 9.5, 14.0, 'ladrillo', BR);
  caja(12.9, 17.6, 18.9, 19.0, 9.4, 14.1, 'concreto', CO);
  ventana('der', 11.0, 12.0, 17.05, 18.7, 17.5, { vidrio: OSC, marco: MA });
  // metal pergola on the terrace, rear right
  for (const x of [26.0, 29.4, 32.7])
    for (const z of [10.5, 14.8, 19.1]) caja(x, x + 0.1, AZ, 18.7, z, z + 0.1, 'metal', 0x6a6c6c);
  for (const z of [10.5, 14.8, 19.1]) caja(26.0, 32.8, 18.7, 18.82, z, z + 0.1, 'metal', 0x6a6c6c);
  for (let k = 0; k <= 17; k++) {
    const x = 26.0 + k * 0.395;
    caja(x, x + 0.07, 18.82, 18.92, 10.4, 19.3, 'metal', 0x85888a);
  }
}

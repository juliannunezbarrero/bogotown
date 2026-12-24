export const medidas = { ancho: 27.0, fondo: 14.1, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MAD = 0x6b6152, MAD2 = 0x4d453a, LONA = [0xe3e1d2, 0xdad8c8], BORDE = 0xc9c58f;
  const r = n => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  let sem = 1;

  // ---------- ground: L-shaped base ----------
  caja(12.02, 26.98, 0, 0.06, 0.02, 14.05, 'concreto', 0x85775f);
  caja(0.15, 12.02, 0, 0.06, 6.45, 14.05, 'concreto', 0x7d705a);

  // ---------- helpers ----------
  // oblique timber made of two crossed strips
  const viga = (p, q, w, c) => {
    cuad([p[0], p[1] - w, p[2]], [q[0], q[1] - w, q[2]], [q[0], q[1], q[2]], [p[0], p[1], p[2]], 'liso', c);
    const alongX = Math.abs(q[0] - p[0]) > Math.abs(q[2] - p[2]);
    const dx = alongX ? 0 : w / 2, dz = alongX ? w / 2 : 0;
    cuad([p[0] - dx, p[1] - w / 2, p[2] - dz], [q[0] - dx, q[1] - w / 2, q[2] - dz],
         [q[0] + dx, q[1] - w / 2, q[2] + dz], [p[0] + dx, p[1] - w / 2, p[2] + dz], 'liso', c);
  };

  // clipped hedge: solid core plus leafy relief on its outer face and top
  const seto = (x0, x1, z0, z1, h, cara, pal) => {
    const g = 0.17;
    caja(x0 + g, x1 - g, 0, h, z0 + g, z1 - g, 'liso', pal[0]);
    const enX = cara === 'frente' || cara === 'fondo';
    const a = enX ? x0 : z0, b = enX ? x1 : z1;
    const n = Math.max(1, Math.round((b - a) / 0.5)), m = Math.round(h / 0.45);
    const du = (b - a) / n, dv = h / m;
    for (let i = 0; i < n; i++) for (let j = 0; j <= m; j++) {
      sem++;
      const top = j === m;
      const u = a + (i + 0.5) * du + (r(sem) - 0.5) * 0.16;
      const s = 0.22 + r(sem + 300) * 0.09;
      const out = r(sem + 700) * 0.14;
      const y0 = top ? h - 0.12 : Math.max(0, j * dv + (r(sem + 90) - 0.5) * 0.14);
      const y1 = top ? h + 0.04 + r(sem + 50) * 0.17 : Math.min(h + 0.05, y0 + dv * 0.98);
      const c = pal[1 + Math.floor(r(sem + 1100) * (pal.length - 1))];
      let X0, X1, Z0, Z1;
      if (enX) {
        X0 = u - s; X1 = u + s;
        if (top) { Z0 = z0 + out; Z1 = z1 - 0.05; }
        else if (cara === 'frente') { Z0 = z0 + out; Z1 = z0 + 0.3; }
        else { Z0 = z1 - 0.3; Z1 = z1 - out; }
      } else {
        Z0 = u - s; Z1 = u + s;
        if (top) { X0 = x0 + out; X1 = x1 - 0.05; }
        else if (cara === 'izq') { X0 = x0 + out; X1 = x0 + 0.3; }
        else { X0 = x1 - 0.3; X1 = x1 - out; }
      }
      caja(lim(X0, x0, x1), lim(X1, x0, x1), y0, y1, lim(Z0, z0, z1), lim(Z1, z0, z1), 'liso', c);
    }
  };

  // tensioned white membrane on timber posts, ridge parallel to the street
  const carpa = (x0, x1, bays, z0, zr, z1, e0, yr, e1) => {
    const n = bays * 2, dx = (x1 - x0) / n;
    const filas = i => {
      const d = i % 2 ? 0.12 : 0;
      return [
        [z0, e0 - d], [(z0 + zr) / 2, (e0 + yr) / 2 - 0.1 - d * 0.6], [zr, yr - d],
        [(zr + z1) / 2, (yr + e1) / 2 - 0.1 - d * 0.6], [z1, e1 - d]
      ];
    };
    for (let i = 0; i < n; i++) {
      const A = filas(i), B = filas(i + 1), xa = x0 + i * dx, xb = xa + dx;
      const c = LONA[Math.floor(i / 2) % 2];
      for (let k = 0; k < 4; k++)
        cuad([xa, A[k][1], A[k][0]], [xb, B[k][1], B[k][0]],
             [xb, B[k + 1][1], B[k + 1][0]], [xa, A[k + 1][1], A[k + 1][0]], 'liso', c);
      // hem along both eaves
      for (const k of [0, 4])
        cuad([xa, A[k][1] - 0.09, A[k][0]], [xb, B[k][1] - 0.09, B[k][0]],
             [xb, B[k][1], B[k][0]], [xa, A[k][1], A[k][0]], 'liso', BORDE);
    }
    for (let b = 0; b <= bays; b++) {
      const x = lim(x0 + b * 2 * dx, x0 + 0.1, x1 - 0.1);
      const F = filas(0);
      caja(x - 0.07, x + 0.07, 0, e0 - 0.01, z0 + 0.04, z0 + 0.18, 'liso', MAD);
      caja(x - 0.08, x + 0.08, 0, yr - 0.03, zr - 0.08, zr + 0.08, 'liso', MAD);
      caja(x - 0.07, x + 0.07, 0, e1 - 0.01, z1 - 0.18, z1 - 0.04, 'liso', MAD);
      for (let k = 0; k < 4; k++)
        viga([x, F[k][1] - 0.02, F[k][0]], [x, F[k + 1][1] - 0.02, F[k + 1][0]], 0.12, MAD);
      viga([x, 2.95, z0 + 0.1], [x, 2.95, z1 - 0.1], 0.1, MAD2);
      viga([x, 2.6, zr], [x, (e0 + yr) / 2 - 0.12, (z0 + zr) / 2], 0.09, MAD);
      viga([x, 2.6, zr], [x, (e1 + yr) / 2 - 0.12, (z1 + zr) / 2], 0.09, MAD);
    }
    caja(x0 + 0.05, x1 - 0.05, 2.93, 3.03, z0 + 0.06, z0 + 0.16, 'liso', MAD);
    caja(x0 + 0.05, x1 - 0.05, 2.88, 2.98, z1 - 0.16, z1 - 0.06, 'liso', MAD);
    caja(x0 + 0.05, x1 - 0.05, yr - 0.3, yr - 0.2, zr - 0.05, zr + 0.05, 'liso', MAD);
  };

  // ---------- roofs ----------
  carpa(12.05, 26.95, 3, 0.12, 3.7, 7.25, 3.3, 5.0, 3.15);
  carpa(0.18, 26.95, 5, 7.25, 10.7, 14.02, 3.15, 4.6, 3.1);

  // ---------- glazed greenhouse room at the back of the yard ----------
  caja(13.4, 25.6, 0, 2.85, 7.7, 13.2, 'liso', 0x59604f);
  rejilla(13.6, 25.4, 0.75, 2.65, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 7.7, { vidrio: 0x7f918b, marco: MAD, nx: 2, ny: 2 });
  }, { margenX: 0.1, margenY: 0.05 });
  // left wing enclosure
  caja(1.3, 13.4, 0, 2.8, 8.0, 13.2, 'liso', 0x4b5545);
  rejilla(1.5, 11.8, 1.0, 2.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 8.0, { vidrio: 0x7f918b, marco: MAD, nx: 2 });
  }, { margenX: 0.12, margenY: 0.05 });

  // ---------- clear strip above the right hedge ----------
  caja(20.3, 26.0, 0, 3.0, 1.12, 1.22, 'liso', MAD2);
  ventana('frente', 20.4, 25.9, 2.3, 2.97, 1.12, { vidrio: 0xa9b3ab, marco: MAD, nx: 6 });

  // ---------- perimeter hedges ----------
  const ROJIZO = [0x33301f, 0x4c4a2c, 0x5a4a30, 0x414526, 0x64503a, 0x3b3d22];
  const VERDE = [0x26301b, 0x38472a, 0x435330, 0x2f3c22, 0x4d5a33];
  const OSCURO = [0x23251c, 0x303824, 0x3b3329, 0x2b2f20, 0x43492e];
  seto(20.2, 26.95, 0.06, 1.1, 2.5, 'frente', ROJIZO);
  seto(26.0, 26.95, 1.1, 14.0, 2.4, 'der', VERDE);
  seto(0.17, 12.1, 6.46, 7.3, 2.4, 'frente', VERDE);
  seto(0.17, 1.1, 7.3, 14.0, 2.4, 'izq', VERDE);
  seto(12.06, 13.0, 0.45, 6.6, 2.75, 'izq', OSCURO);

  // ---------- rear fence: weathered boards ----------
  caja(0.2, 26.9, 0, 2.5, 13.88, 13.98, 'liso', 0x6a6558);
  for (let i = 0; i <= 18; i++) {
    const x = 0.25 + i * 1.46;
    caja(x, x + 0.1, 0, 2.6, 13.96, 14.04, 'liso', MAD2);
  }
  caja(0.2, 26.9, 1.9, 2.0, 13.96, 14.03, 'liso', MAD2);

  // ---------- VIVERO sign and lattice fence below ----------
  caja(12.35, 12.47, 0, 2.6, 0.2, 0.32, 'liso', MAD2);
  caja(13.9, 14.02, 0, 3.0, 0.2, 0.32, 'liso', MAD2);
  caja(15.45, 15.6, 0, 3.05, 0.2, 0.35, 'liso', MAD);
  caja(12.2, 15.6, 1.3, 2.62, 0.13, 0.21, 'liso', 0xd3cb3d);
  aviso('frente', 12.2, 15.6, 1.3, 2.62, 0.115, 'VIVERO', { fondo: 0xd8d043, tinta: 0x8a5a24 });
  caja(12.4, 15.5, 0.12, 0.2, 0.22, 0.29, 'liso', MAD2);
  caja(12.4, 15.5, 1.0, 1.07, 0.22, 0.29, 'liso', MAD2);
  for (let i = 0; i < 13; i++) {
    const x = 12.55 + i * 0.23;
    caja(x, x + 0.04, 0, 1.32, 0.2, 0.24, 'liso', 0x5a4c3e);
  }
  caja(14.5, 15.45, 0, 1.32, 0.3, 0.34, 'liso', 0x2f6660);
  caja(13.0, 14.5, 0, 0.95, 0.32, 0.55, 'liso', 0x2c3720);
  // side return of the entrance and trough
  caja(15.45, 15.55, 0, 1.4, 0.35, 1.6, 'liso', 0x47695f);
  caja(15.6, 16.2, 0, 0.38, 0.4, 1.5, 'concreto', 0x8b877a);
  caja(15.68, 16.12, 0.36, 0.58, 0.48, 1.42, 'liso', 0x3d5029);

  // ---------- green shade nets under the canopy ----------
  const RED = 0x1f5a45;
  cuad([15.6, 3.02, 0.24], [18.0, 2.98, 0.24], [18.4, 2.45, 1.0], [17.0, 2.75, 1.5], 'liso', RED);
  cuad([18.0, 2.98, 0.24], [21.9, 3.0, 0.24], [21.2, 2.7, 1.3], [18.4, 2.45, 1.0], 'liso', 0x24664e);
  cuad([13.0, 2.55, 3.7], [17.0, 2.6, 3.7], [17.0, 2.95, 7.1], [13.0, 2.95, 7.1], 'liso', 0x2c7a62);
  cuad([17.0, 2.6, 3.7], [22.0, 2.6, 3.7], [22.0, 2.95, 7.1], [17.0, 2.95, 7.1], 'liso', 0x286f59);
  caja(13.0, 22.05, 2.54, 2.62, 3.65, 3.73, 'liso', MAD);

  // ---------- plant benches either side of the driveway ----------
  const HOJA = [0x3a5228, 0x4b6632, 0x2d4323, 0x5b7439, 0x3f5a35];
  const FLOR = [0xb52a35, 0xd05b7c, 0xc23a2c, 0xd98a9a];
  const planta = (x, y, z, s, h, flor) => {
    sem++;
    caja(x - 0.1, x + 0.1, y - 0.02, y + 0.18, z - 0.1, z + 0.1, 'liso', 0x8a4a32);
    caja(x - s, x + s, y + 0.16, y + 0.16 + h * 0.6, z - s, z + s, 'liso', HOJA[Math.floor(r(sem) * 5)]);
    caja(x - s * 0.6, x + s * 0.6, y + 0.15 + h * 0.6, y + 0.16 + h, z - s * 0.6, z + s * 0.6, 'liso',
      flor ? FLOR[Math.floor(r(sem + 40) * 4)] : HOJA[Math.floor(r(sem + 80) * 5)]);
  };
  const banco = (x0, x1, z0, z1, y) => {
    caja(x0, x1, y - 0.07, y, z0, z1, 'liso', MAD);
    for (const x of [x0 + 0.05, x1 - 0.13]) for (const z of [z0 + 0.03, z1 - 0.11])
      caja(x, x + 0.08, 0, y - 0.05, z, z + 0.08, 'liso', MAD2);
    const n = Math.floor((x1 - x0) / 0.48);
    for (let i = 0; i < n; i++)
      planta(x0 + (i + 0.5) * (x1 - x0) / n, y, (z0 + z1) / 2,
        0.17 + r(sem + 9) * 0.07, 0.35 + r(sem + 19) * 0.35, r(sem + 29) > 0.55);
  };
  banco(13.2, 17.0, 2.0, 2.6, 0.45);
  banco(13.2, 17.2, 2.9, 3.5, 0.85);
  banco(13.2, 17.4, 4.1, 4.7, 1.15);
  banco(13.2, 17.6, 5.4, 6.0, 1.4);
  banco(20.6, 25.6, 2.2, 2.8, 0.55);
  banco(20.4, 25.6, 3.9, 4.5, 0.9);
  banco(20.2, 25.6, 5.4, 6.0, 1.25);
  for (let i = 0; i < 6; i++) planta(16.5 + (i % 2) * 0.35, 0.06, 1.6 + i * 0.75, 0.22, 0.55 + r(i) * 0.3, i % 3 === 0);
  for (let i = 0; i < 5; i++) planta(20.1, 0.06, 1.7 + i * 0.95, 0.2, 0.6 + r(i + 7) * 0.3, i % 2 === 0);

  // ---------- concrete planter by the entrance ----------
  caja(20.9, 22.5, 0, 0.62, -0.6, 0.28, 'concreto', 0x9a9688);
  caja(20.98, 22.42, 0.6, 0.68, -0.52, 0.2, 'liso', 0x3c3524);
  for (let i = 0; i < 14; i++) {
    const x = 21.08 + i * 0.095, z = -0.3 + r(i + 60) * 0.3;
    const dx = (r(i + 20) - 0.5) * 0.7, h = 0.95 + r(i + 33) * 0.25;
    cuad([x - 0.03, 0.64, z], [x + 0.03, 0.64, z], [x + dx + 0.03, h, z - 0.18], [x + dx - 0.03, h, z - 0.18],
      'liso', i % 2 ? 0x5f8a3a : 0x4b7430);
  }
}

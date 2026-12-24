export const medidas = { ancho: 17.9, fondo: 44.8, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = 0xd3c5a3, P2 = 0xc4b48f, P3 = 0xdfd4b8, P4 = 0xc9ad7c, MOL = 0xd9ceb2;
  const TEJA = 0xa65a44, OSC = 0x24221f, HIERRO = 0x2b2c2e, BL = 0xece9df, VID = 0x56636b;
  const T = 4.8;            // terrace level
  const F = 0.3;            // lower front plane
  const G = 1.3;            // upper gabled front plane
  const gx0 = 8.1, gx1 = 14.2, gc = 11.15, ge = 10.9, ga = 12.4, gz = 24;

  // ---------- podium with garage arches ----------
  caja(0, 14.2, 0, T, 2.3, 31, 'concreto', P);
  const arcos = [
    { a: 1.6, b: 4.8, s: 1.9, t: 2.9 },
    { a: 8.75, b: 12.05, s: 2.75, t: 4.3 }
  ];
  caja(0, 1.6, 0, T, F, 2.3, 'concreto', P);
  caja(4.8, 8.75, 0, T, F, 2.3, 'concreto', P);
  caja(12.05, 14.2, 0, T, F, 2.3, 'concreto', P);
  for (const A of arcos) {
    const c = (A.a + A.b) / 2, r = (A.b - A.a) / 2, h = A.t - A.s, n = 14;
    const X = i => c - r * Math.cos(Math.PI * i / n);
    const Y = i => A.s + h * Math.sin(Math.PI * i / n);
    const Xo = i => c - (r + 0.3) * Math.cos(Math.PI * i / n);
    const Yo = i => A.s + (h + 0.3) * Math.sin(Math.PI * i / n);
    for (let i = 0; i < n; i++) {
      const xa = X(i), xb = X(i + 1), ya = Y(i), yb = Y(i + 1);
      cuad([xa, ya, F], [xb, yb, F], [xb, T, F], [xa, T, F], 'concreto', P);
      cuad([xa, ya, F], [xb, yb, F], [xb, yb, 2.3], [xa, ya, 2.3], 'concreto', 0x8f8367);
      // voussoirs
      cuad([xa, ya, F - 0.03], [xb, yb, F - 0.03], [Xo(i + 1), Yo(i + 1), F - 0.03], [Xo(i), Yo(i), F - 0.03], 'concreto', i % 2 ? P3 : P2);
    }
    pano('frente', A.a, A.b, 0, A.t, 2.27, 'liso', OSC);
    techo(A.a, A.b, F, 2.3, 0.02, 'concreto', 0x6d6a64);
    // iron gate
    const nb = 15, zg = 0.75;
    for (let i = 1; i < nb; i++) {
      const x = A.a + (A.b - A.a) * i / nb, u = (x - c) / r;
      const top = A.s + h * Math.sqrt(Math.max(0, 1 - u * u));
      caja(x - 0.02, x + 0.02, 0, top, zg, zg + 0.04, 'metal', HIERRO);
    }
    for (const y of [0.12, A.s * 0.5, A.s]) caja(A.a, A.b, y, y + 0.06, zg - 0.01, zg + 0.05, 'metal', HIERRO);
  }
  // open leaf of the main gate
  {
    const px = t => 8.78 + 0.35 * t, pz = t => 0.3 - 1.4 * t;
    const alt = t => 2.75 + 1.4 * Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t)));
    for (let i = 0; i <= 9; i++) {
      const t = i / 9 * 0.97, u = t + 0.03;
      cuad([px(t), 0, pz(t)], [px(u), 0, pz(u)], [px(u), alt(t), pz(u)], [px(t), alt(t), pz(t)], 'metal', HIERRO);
    }
    for (const y of [0.1, 1.3, 2.65])
      cuad([px(0), y, pz(0)], [px(1), y, pz(1)], [px(1), y + 0.09, pz(1)], [px(0), y + 0.09, pz(0)], 'metal', HIERRO);
  }
  // plinth and cornice
  caja(0, 1.3, 0, 0.45, F - 0.08, F + 0.1, 'concreto', P2);
  caja(5.1, 8.45, 0, 0.45, F - 0.08, F + 0.1, 'concreto', P2);
  caja(12.35, 14.2, 0, 0.45, F - 0.08, F + 0.1, 'concreto', P2);
  caja(0, 14.25, T - 0.17, T + 0.06, 0.08, 2.4, 'concreto', MOL);

  // ---------- stone balustrade ----------
  const y0 = T + 0.05;
  const balX = (a, b, z) => {
    caja(a, b, y0, y0 + 0.12, z, z + 0.24, 'concreto', MOL);
    caja(a, b, y0 + 0.72, y0 + 0.88, z - 0.03, z + 0.27, 'concreto', MOL);
    const n = Math.round((b - a) / 0.3);
    for (let i = 0; i < n; i++) {
      const x = a + (i + 0.5) * (b - a) / n;
      caja(x - 0.065, x + 0.065, y0 + 0.1, y0 + 0.74, z + 0.05, z + 0.18, 'concreto', P3);
    }
  };
  const balZ = (a, b, x) => {
    caja(x, x + 0.24, y0, y0 + 0.12, a, b, 'concreto', MOL);
    caja(x, x + 0.26, y0 + 0.72, y0 + 0.88, a, b, 'concreto', MOL);
    const n = Math.max(1, Math.round((b - a) / 0.3));
    for (let i = 0; i < n; i++) {
      const z = a + (i + 0.5) * (b - a) / n;
      caja(x + 0.05, x + 0.18, y0 + 0.1, y0 + 0.74, z - 0.065, z + 0.065, 'concreto', P3);
    }
  };
  balX(0.05, 14.2, 0.2);
  for (const x of [0.02, 2.8, 5.5, 8.1, 11.0, 13.85])
    caja(x, x + 0.36, y0, y0 + 0.95, 0.13, 0.5, 'concreto', MOL);
  balZ(0.5, 5.5, 0.02);
  balZ(0.5, G, 13.94);

  // ---------- main gabled volume ----------
  caja(gx0, gx1, T, ge, G, gz, 'concreto', P);
  for (const z of [G, gz])
    cuad([gx0, ge, z], [gx1, ge, z], [gc, ga, z], [(gx0 + gc) / 2, (ge + ga) / 2, z], 'concreto', P);
  cuad([gx0, ge, G], [gc, ga, G], [gc, ga, gz], [gx0, ge, gz], 'liso', TEJA);
  cuad([gx1, ge, G], [gc, ga, G], [gc, ga, gz], [gx1, ge, gz], 'liso', TEJA);
  // raking stone coping, front and back
  const rake = (za, zb) => {
    for (const s of [0, 1]) {
      const xe = s ? gx1 : gx0, d = 0.05, h = 0.25;
      cuad([xe, ge - d, za], [gc, ga - d, za], [gc, ga + h, za], [xe, ge + h, za], 'concreto', MOL);
      cuad([xe, ge - d, zb], [gc, ga - d, zb], [gc, ga + h, zb], [xe, ge + h, zb], 'concreto', MOL);
      cuad([xe, ge + h, za], [gc, ga + h, za], [gc, ga + h, zb], [xe, ge + h, zb], 'concreto', 0x77705f);
      cuad([xe, ge - d, za], [gc, ga - d, za], [gc, ga - d, zb], [xe, ge - d, zb], 'concreto', P2);
      cuad([xe, ge - d, za], [xe, ge + h, za], [xe, ge + h, zb], [xe, ge - d, zb], 'concreto', MOL);
    }
  };
  rake(G - 0.15, G + 0.3);
  rake(gz - 0.3, gz + 0.12);
  // shoulders at the eaves
  caja(gx0 - 0.08, gx0 + 0.45, ge - 0.22, ge + 0.02, G - 0.12, G + 0.3, 'concreto', MOL);
  caja(gx1 - 0.45, gx1, ge - 0.22, ge + 0.02, G - 0.12, G + 0.3, 'concreto', MOL);
  caja(gx0 - 0.1, gx0 + 0.1, ge - 0.15, ge + 0.02, G + 0.3, gz, 'concreto', MOL);

  // varied ashlar blocks
  const tonos = [P2, P3, P4, 0xccbd99, 0xd8c79c];
  const sillares = (xa, xb, ya, yb, z, libres) => {
    const h = 0.42, w = 0.95;
    let j = 0;
    for (let y = ya; y + h <= yb; y += h, j++) {
      let i = 0;
      for (let x = xa + (j % 2) * w / 2; x + w <= xb; x += w, i++) {
        const k = (i * 7 + j * 5 + i * j * 3) % 11;
        if (k > 4) continue;
        if (libres.some(r => x < r[1] && x + w > r[0] && y < r[3] && y + h > r[2])) continue;
        pano('frente', x + 0.015, x + w - 0.015, y + 0.015, y + h - 0.015, z - 0.015, 'concreto', tonos[k]);
      }
    }
  };
  sillares(gx0 + 0.05, gx1 - 0.05, 5.0, 10.6, G, [[9.4, 12.95, 4.8, 7.5], [9.4, 12.95, 7.9, 10.25]]);
  sillares(0.05, 14.15, 0.48, 4.6, F, [[1.25, 5.15, 0, 3.25], [8.4, 12.4, 0, 4.65]]);

  // upper group: three tall windows
  for (let i = 0; i < 3; i++) {
    const a = 9.72 + i * 1.0;
    ventana('frente', a, a + 0.84, 8.25, 9.85, G, { vidrio: VID, marco: BL, nx: 2, ny: 4, grosor: 0.07 });
  }
  for (const x of [9.55, 10.57, 11.57, 12.57]) caja(x, x + 0.14, 8.2, 9.9, G - 0.08, G + 0.05, 'concreto', MOL);
  caja(9.45, 12.82, 9.9, 10.05, G - 0.13, G + 0.05, 'concreto', MOL);
  caja(9.3, 12.97, 8.02, 8.2, G - 0.2, G + 0.05, 'concreto', MOL);
  // lower group: doors with transoms under a flattened arch
  for (let i = 0; i < 3; i++) {
    const a = 9.68 + i * 1.03, top = i === 1 ? 7.12 : 6.98;
    ventana('frente', a, a + 0.88, 4.95, 6.28, G, { vidrio: VID, marco: BL, nx: 3, ny: 3, grosor: 0.06 });
    ventana('frente', a, a + 0.88, 6.48, top, G, { vidrio: VID, marco: BL, nx: 3, ny: 2, grosor: 0.06 });
    caja(a - 0.08, a + 0.96, 6.3, 6.46, G - 0.07, G + 0.05, 'concreto', MOL);
  }
  for (let i = 0; i < 8; i++) {
    const f = t => 9.5 + 3.4 * t, g = t => 7.03 + 0.8 * t * (1 - t);
    const a = i / 8, b = (i + 1) / 8, z = G - 0.05;
    cuad([f(a), g(a), z], [f(b), g(b), z], [f(b), g(b) + 0.2, z], [f(a), g(a) + 0.2, z], 'concreto', i % 2 ? P3 : P2);
  }
  // carved relief in the pediment
  caja(10.1, 12.2, 10.62, 10.74, G - 0.07, G + 0.05, 'concreto', P2);
  caja(10.45, 11.85, 10.74, 10.88, G - 0.09, G + 0.05, 'concreto', MOL);
  caja(10.88, 11.42, 10.88, 11.12, G - 0.11, G + 0.05, 'concreto', P2);

  // left side of the gabled volume
  ventana('izq', 2.7, 3.7, 8.25, 9.85, gx0, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
  caja(gx0 - 0.12, gx0 + 0.05, 8.08, 8.22, 2.55, 3.85, 'concreto', MOL);
  ventana('izq', 2.7, 3.7, 5.2, 7.0, gx0, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
  // right side
  ventana('der', 5.2, 6.2, 8.3, 9.8, gx1, { vidrio: VID, marco: BL, nx: 2, ny: 4 });

  // ---------- recessed left wing ----------
  const wz = 5.5, wb = 20, we = 10.35;
  caja(0.25, gx0, T, we, wz, wb, 'concreto', P);
  caja(0, gx0, we - 0.12, we + 0.1, wz - 0.3, wb + 0.3, 'concreto', MOL);
  {
    const e = we + 0.1, r = 11.95, m = (wz + wb) / 2;
    const A = [0, e, wz - 0.3], B = [0, e, wb + 0.3], R1 = [4.6, r, m], R2 = [10.4, r, m];
    cuad(A, [gx0, e, wz - 0.3], R2, R1, 'liso', TEJA);
    cuad(B, [gx0, e, wb + 0.3], R2, R1, 'liso', TEJA);
    cuad(A, B, R1, [2.3, (e + r) / 2, (wz - 0.3 + m) / 2], 'liso', TEJA);
  }
  // balcony door
  ventana('frente', 3.6, 4.8, 7.75, 9.7, wz, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
  caja(3.4, 5.0, 9.75, 9.92, wz - 0.12, wz + 0.05, 'concreto', MOL);
  caja(3.0, 5.4, 7.5, 7.7, wz - 0.8, wz + 0.05, 'concreto', MOL);
  caja(3.4, 3.65, 7.1, 7.5, wz - 0.5, wz + 0.05, 'concreto', P2);
  caja(4.75, 5.0, 7.1, 7.5, wz - 0.5, wz + 0.05, 'concreto', P2);
  baranda('frente', 3.05, 5.35, 7.7, wz - 0.75, { alto: 0.85, color: BL, cada: 0.15 });
  baranda('izq', wz - 0.75, wz, 7.7, 3.05, { alto: 0.85, color: BL, cada: 0.15 });
  baranda('der', wz - 0.75, wz, 7.7, 5.35, { alto: 0.85, color: BL, cada: 0.15 });
  for (const x of [1.1, 3.6, 6.1]) {
    ventana('frente', x, x + 1.2, 4.95, 6.85, wz, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
    caja(x - 0.1, x + 1.3, 6.88, 7.02, wz - 0.08, wz + 0.05, 'concreto', MOL);
  }
  for (const z of [8, 12, 16]) {
    ventana('izq', z, z + 1.1, 7.9, 9.5, 0.25, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
    ventana('izq', z, z + 1.1, 5.2, 6.8, 0.25, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
  }
  for (const x of [1.4, 4.9]) {
    ventana('fondo', x, x + 1.2, 7.9, 9.5, wb, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
    ventana('fondo', x, x + 1.2, 5.2, 6.8, wb, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
  }

  // ---------- right wing, set back behind the stairs ----------
  const rz = 9.2, rb = 31, re = 9.6;
  caja(14.2, 17.6, 0, re, rz, rb, 'concreto', P);
  caja(14.2, 17.75, re - 0.12, re + 0.1, 9.02, rb + 0.15, 'concreto', MOL);
  {
    const e = re + 0.1, r = 10.8;
    const A = [17.75, e, 9.02], B = [17.75, e, rb + 0.15], C = [14.2, r, 11.6], D = [14.2, r, rb - 2.4];
    cuad(A, B, D, C, 'liso', TEJA);
    cuad([14.2, e, 9.02], A, [15.975, (e + r) / 2, 10.31], C, 'liso', TEJA);
    cuad([14.2, e, rb + 0.15], B, [15.975, (e + r) / 2, rb - 1.125], D, 'liso', TEJA);
    // wall closing the hip where it passes the main volume
    pano('izq', gz, rb - 2.4, re, r, 14.2, 'concreto', P);
  }
  ventana('frente', 14.95, 16.25, 7.0, 8.7, rz, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
  caja(14.75, 16.45, 6.75, 6.93, 9.02, rz + 0.05, 'concreto', MOL);
  caja(14.8, 16.4, 8.75, 8.9, 9.08, rz + 0.05, 'concreto', MOL);
  // arched doorway at the head of the stairs
  pano('frente', 14.45, 15.6, 4, 5.55, rz - 0.03, 'liso', OSC);
  for (let i = 0; i < 8; i++) {
    const a = Math.PI * i / 8, b = Math.PI * (i + 1) / 8, c = 15.025, z = rz - 0.03;
    const xa = c - 0.575 * Math.cos(a), xb = c - 0.575 * Math.cos(b);
    const ya = 5.55 + 0.5 * Math.sin(a), yb = 5.55 + 0.5 * Math.sin(b);
    cuad([xa, 5.54, z], [xb, 5.54, z], [xb, yb, z], [xa, ya, z], 'liso', OSC);
    cuad([xa, ya, z - 0.03], [xb, yb, z - 0.03],
      [c - 0.75 * Math.cos(b), 5.55 + 0.68 * Math.sin(b), z - 0.03],
      [c - 0.75 * Math.cos(a), 5.55 + 0.68 * Math.sin(a), z - 0.03], 'concreto', MOL);
  }
  for (const z of [12, 16, 20, 24, 28]) {
    ventana('der', z, z + 1.1, 7.0, 8.6, 17.6, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
    ventana('der', z, z + 1.1, 4.4, 5.9, 17.6, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
  }
  ventana('fondo', 15.2, 16.4, 7.0, 8.6, rb, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
  ventana('fondo', 15.2, 16.4, 4.4, 5.9, rb, { vidrio: VID, marco: BL, nx: 2, ny: 3 });

  // ---------- stone stairs ----------
  const ns = 20, zs = 3.8, dz = 0.225;
  for (let i = 0; i < ns; i++) {
    const h = 4 * (i + 1) / ns;
    caja(14.2, 15.75, 0, h, zs + i * dz, zs + (i + 1) * dz, 'concreto', i % 2 ? 0xb9ad92 : 0xc8bda2);
  }
  caja(14.2, 15.75, 0, 4, zs + ns * dz, rz, 'concreto', 0xc0b598);

  // ---------- rear ----------
  caja(10.7, 14.0, 0, 7.6, gz, 41.5, 'concreto', P);
  caja(10.6, 14.1, 7.6, 7.8, gz, 41.6, 'concreto', MOL);
  for (const z of [32.5, 35.5, 38.5]) {
    ventana('izq', z, z + 1.2, 5.2, 6.7, 10.7, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
    ventana('izq', z, z + 1.2, 1.2, 2.9, 10.7, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
    ventana('der', z, z + 1.2, 5.2, 6.7, 14.0, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
  }
  ventana('fondo', 11.7, 13.0, 5.2, 6.7, 41.5, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
  ventana('fondo', 11.7, 13.0, 1.2, 2.9, 41.5, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
  for (const x of [1.4, 4.4, 7.4])
    ventana('fondo', x, x + 1.3, 1.2, 3.0, 31, { vidrio: VID, marco: BL, nx: 2, ny: 3 });
  for (const x of [8.6, 9.0 + 2.6])
    ventana('fondo', x, x + 1.2, 8.3, 9.8, gz, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
}

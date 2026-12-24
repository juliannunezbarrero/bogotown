export const medidas = { ancho: 40.8, fondo: 28.7, alto: 39.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa8624a, L2 = 0x9c583f, L3 = 0x86492f, GRIS = 0x8b8580, BEIGE = 0xa08a78;
  const V = 0x2c3b52, VB = 0x20272e, M = 0x2b2623, LET = 0x6f7478;
  const X0 = 4.5, X1 = 28.5, F = 2.5, B = 28.5, R = 0.5;
  const TOP = 37.4, AZ = 36.6, PB = 7.2, YW = 33.2;
  const piso = k => 7.9 + 3.3 * k;
  const ov = { vidrio: V, marco: M, nx: 2, ny: 1 };
  const ob = { vidrio: VB, marco: M, nx: 2, ny: 1 };
  const os = { vidrio: V, marco: M };

  // ---------- main volume (core set behind the brick grid) ----------
  caja(X0 + R, X1, PB, AZ, F + R, B, 'ladrillo', L2);
  caja(X0 + R, X1, 0, PB, F + 1.6, B, 'ladrillo', L2);
  cuad([X0, PB - 0.01, F + 0.01], [X1, PB - 0.01, F + 0.01], [X1, PB - 0.01, F + 1.6], [X0, PB - 0.01, F + 1.6], 'ladrillo', L3);
  techo(X0 + R, X1 - 0.3, F + R, B - 0.3, AZ + 0.02, 'concreto', GRIS);
  caja(X1 - 0.3, X1, AZ, TOP, F + R, B, 'ladrillo', L);
  caja(X0 + R, X1 - 0.3, AZ, TOP, B - 0.3, B, 'ladrillo', L);

  // ---------- main facade: 7 bays ----------
  const nB = 7, bw = 3.25, xb = i => X0 + 0.625 + bw * i;
  for (let i = 0; i <= nB; i++) {
    const a = i === 0 ? X0 : xb(i - 1) + 2.775;
    const b = i === nB ? X1 : xb(i) + 0.475;
    caja(a, b, 0, PB, F, F + 1.6, 'ladrillo', L);
    caja(a, b, PB, YW, F, F + R, 'ladrillo', L);
    const a2 = i === 0 ? X0 : xb(i - 1) + 2.4;
    const b2 = i === nB ? X1 : xb(i) + 0.85;
    caja(a2, b2, 34.8, 36.0, F, F + R, 'ladrillo', L);
  }
  caja(X0, X1, YW, 34.8, F, F + R, 'ladrillo', L);
  caja(X0, X1, 36.0, TOP, F, F + R, 'ladrillo', L);
  for (let i = 0; i < nB; i++) {
    const a = xb(i) + 0.475, b = xb(i) + 2.775;
    // double-height colonnade: recessed ground floor glazing, panel, first floor
    ventana('frente', a, b, 0.1, 3.5, F + 1.6, { vidrio: 0x1b2024, marco: M, nx: 2, ny: i === 3 ? 1 : 2 });
    pano('frente', a, b, 3.55, 4.6, F + 1.57, 'liso', BEIGE);
    ventana('frente', a, b, 4.65, 7.0, F + 1.6, ob);
    let prev = PB;
    for (let k = 0; k < 8; k++) {
      const y = piso(k);
      caja(a, b, prev, y, F, F + R, 'ladrillo', L);
      ventana('frente', a, b, y, y + 2.2, F + R, k < 4 ? ob : ov);
      prev = y + 2.2;
    }
    ventana('frente', xb(i) + 0.85, xb(i) + 2.4, 34.8, 36.0, F + R, os);
  }

  // ---------- left facade: 8 bays ----------
  const nZ = 8, zw = 2.9, zb = j => 5.1 + zw * j;
  for (let j = 0; j <= nZ; j++) {
    const a = j === 0 ? F + R : zb(j - 1) + 2.55;
    const b = j === nZ ? B : zb(j) + 0.35;
    // the front pier closes the corner behind the deep colonnade
    if (j === 0) {
      caja(X0, X0 + R, 0, PB, F + 1.6, b, 'ladrillo', L);
      caja(X0, X0 + R, PB, YW, a, b, 'ladrillo', L);
    } else {
      caja(X0, X0 + R, 0, YW, a, b, 'ladrillo', L);
    }
    const a2 = j === 0 ? F + R : zb(j - 1) + 2.15;
    const b2 = j === nZ ? B : zb(j) + 0.75;
    caja(X0, X0 + R, 34.8, 36.0, a2, b2, 'ladrillo', L);
  }
  caja(X0, X0 + R, YW, 34.8, F + R, B, 'ladrillo', L);
  caja(X0, X0 + R, 36.0, TOP, F + R, B, 'ladrillo', L);
  for (let j = 0; j < nZ; j++) {
    const a = zb(j) + 0.35, b = zb(j) + 2.55;
    let prev = 0, k0 = 0;
    if (j < 5) {
      caja(X0, X0 + R, 0, 0.8, a, b, 'ladrillo', L);
      ventana('izq', a, b, 0.8, 3.3, X0 + R, ob);
      caja(X0, X0 + R, 3.3, 4.5, a, b, 'ladrillo', L);
      ventana('izq', a, b, 4.5, 6.8, X0 + R, ob);
      prev = 6.8;
    } else {
      k0 = 5;
    }
    for (let k = k0; k < 8; k++) {
      const y = piso(k);
      caja(X0, X0 + R, prev, y, a, b, 'ladrillo', L);
      ventana('izq', a, b, y, y + 2.2, X0 + R, k < 4 ? ob : ov);
      prev = y + 2.2;
    }
    ventana('izq', zb(j) + 0.75, zb(j) + 2.15, 34.8, 36.0, X0 + R, os);
  }

  // ---------- stepped volumes at the back of the left side ----------
  const pasos = [
    [3.0, 4.5, 24.0, 19.6, 3, 5],
    [1.6, 3.0, 17.4, 21.5, 1, 3],
    [0.2, 1.6, 10.8, 23.4, 0, 1]
  ];
  for (let s = 0; s < 3; s++) {
    const [a, b, h, z, kA, kB] = pasos[s];
    caja(a, b, 0, h, z, B, 'ladrillo', s === 1 ? L2 : L);
    techo(a + 0.15, b, z + 0.15, B - 0.15, h + 0.02, 'concreto', GRIS);
    for (let k = 0; k < kB; k++) {
      ventana('frente', a + 0.3, b - 0.3, piso(k) + 0.6, piso(k) + 1.8, z, os);
    }
    for (let k = kA; k < kB; k++) {
      ventana('izq', 23.8, 25.6, piso(k), piso(k) + 2.1, a, ob);
      ventana('izq', 26.2, 28.0, piso(k), piso(k) + 2.1, a, ob);
    }
  }
  ventana('izq', 23.9, 27.9, 0.3, 3.2, 0.2, { vidrio: VB, marco: M, nx: 4 });
  aviso('frente', 1.7, 4.4, 2.5, 3.4, 19.55 + 1.9, 'Banco Caja Social', { fondo: 0x123a78, tinta: 0xffffff });

  // ---------- link and stair tower on the right ----------
  caja(X1, 29.7, 0, 35.4, 5, 12, 'ladrillo', L3);
  caja(29.7, 34.3, 0, 38.2, 0, 9, 'ladrillo', L);
  techo(29.9, 34.1, 0.2, 8.8, 38.22 - 0.01, 'concreto', GRIS);
  caja(29.7, 34.3, 0, 32.2, 9, 12, 'ladrillo', L2);
  for (let k = 0; k < 10; k++) {
    const y = 5.4 + 3.3 * k;
    ventana('frente', 33.1, 33.75, y, y + 0.65, 0, { vidrio: 0x1b2024, marco: L3 });
  }

  // ---------- lower blind block at the right end ----------
  caja(34.3, 40.6, 0, 32.2, F, 13, 'ladrillo', L);
  techo(34.5, 40.4, F + 0.2, 12.8, 32.22, 'concreto', GRIS);
  ventana('frente', 36.7, 38.1, 28.9, 30.0, F, os);
  ventana('frente', 35.0, 39.9, 0.1, 2.5, F, { vidrio: VB, marco: M, nx: 4 });
  aviso('frente', 35.0, 39.9, 2.7, 3.6, F - 0.05, 'Banco Caja Social', { fondo: 0x1647a0, tinta: 0xffffff });
  for (let k = 0; k < 8; k++) {
    for (let j = 0; j < 3; j++) {
      const z = 3.4 + 3.2 * j, y = 4.8 + 3.3 * k;
      ventana('der', z, z + 2.1, y, y + 2.0, 40.6, os);
    }
  }

  // ---------- back and hidden right side (flat glass panes) ----------
  for (let k = -1; k < 8; k++) {
    const y = piso(k);
    for (let i = 0; i < nB; i++) {
      pano('fondo', xb(i) + 0.55, xb(i) + 2.7, y, y + 2.1, B + 0.04, 'vidrio', V);
    }
    for (let j = 0; j < 4; j++) {
      pano('der', 14.4 + 3.4 * j, 16.6 + 3.4 * j, y, y + 2.1, X1 + 0.04, 'vidrio', V);
    }
    if (k < 7) {
      pano('fondo', 35.4, 37.0, y, y + 1.8, 13.04, 'vidrio', V);
      pano('fondo', 38.0, 39.6, y, y + 1.8, 13.04, 'vidrio', V);
    }
  }
  for (let i = 0; i < nB; i++) {
    pano('fondo', xb(i) + 0.85, xb(i) + 2.4, 34.8, 36.0, B + 0.04, 'vidrio', V);
  }
  pano('fondo', 14, 17, 0.05, 2.7, B + 0.05, 'metal', 0x4a4a4a);

  // ---------- roof: curved brick volume and plant rooms ----------
  const ax0 = 4.6, ax1 = 12, az0 = 19, az1 = 27, nS = 10;
  caja(ax0, ax1, AZ, TOP, az0, az1, 'ladrillo', L2);
  for (let s = 0; s < nS; s++) {
    const t0 = Math.PI * s / nS, t1 = Math.PI * (s + 1) / nS;
    const c = (az0 + az1) / 2, r = (az1 - az0) / 2;
    const za = c - r * Math.cos(t0), zc = c - r * Math.cos(t1);
    const ya = TOP + 1.8 * Math.sin(t0), yc = TOP + 1.8 * Math.sin(t1);
    cuad([ax0, ya, za], [ax1, ya, za], [ax1, yc, zc], [ax0, yc, zc], 'ladrillo', L2);
    for (const x of [ax0, ax1]) {
      cuad([x, TOP - 0.02, za], [x, TOP - 0.02, zc], [x, yc, zc], [x, ya, za], 'ladrillo', L);
    }
  }
  caja(17, 24, AZ, 38.6, 15, 21, 'ladrillo', L2);
  techo(17.2, 23.8, 15.2, 20.8, 38.62, 'concreto', GRIS);
  caja(14, 15.8, AZ, 37.9, 22, 24, 'metal', 0x9a9d9e);
  caja(19, 21, AZ, 37.8, 23.5, 25.5, 'metal', 0x9a9d9e);

  // ---------- vertical raised lettering and sun emblem ----------
  const G = {
    B: ['110', '101', '110', '101', '110'],
    A: ['010', '101', '111', '101', '101'],
    N: ['101', '111', '111', '111', '101'],
    C: ['111', '100', '100', '100', '111'],
    O: ['111', '101', '101', '101', '111'],
    J: ['001', '001', '001', '101', '111'],
    S: ['111', '100', '111', '001', '111'],
    I: ['010', '010', '010', '010', '010'],
    L: ['100', '100', '100', '100', '111']
  };
  const cw = 0.16, rh = 0.18;
  // text climbs upwards; dir = +1 when the top of the letters points to +z
  const linea = (xa, xb2, txt, y0, zTop, dir) => {
    for (let n = 0; n < txt.length; n++) {
      const g = G[txt[n]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        let c = 0;
        while (c < 3) {
          if (g[r][c] === '1') {
            let e = c;
            while (e < 3 && g[r][e] === '1') e++;
            const y = y0 + n * 4 * cw;
            const zA = zTop - dir * r * rh, zB = zTop - dir * (r + 1) * rh;
            caja(xa, xb2, y + c * cw, y + e * cw, Math.min(zA, zB), Math.max(zA, zB), 'metal', LET);
            c = e;
          } else c++;
        }
      }
    }
  };
  const sol = (x, xa, xb2, yc, zc, rad) => {
    caja(xa, xb2, yc - rad * 0.2, yc + rad * 0.2, zc - rad * 0.2, zc + rad * 0.2, 'metal', LET);
    for (let n = 0; n < 16; n++) {
      const t = Math.PI * 2 * n / 16, d = 0.1;
      const r0 = rad * 0.32, r1 = rad * (n % 2 ? 0.78 : 1);
      const p = (r, u) => [x, yc + r * Math.sin(u), zc + r * Math.cos(u)];
      cuad(p(r0, t - d), p(r1, t - d), p(r1, t + d), p(r0, t + d), 'metal', LET);
    }
  };
  linea(X0 - 0.1, X0, 'BANCO', 28.2, 5.05, 1);
  linea(X0 - 0.1, X0, 'CAJA SOCIAL', 28.2, 3.85, 1);
  sol(X0 - 0.05, X0 - 0.1, X0, 26.6, 3.95, 1.35);

  linea(34.3, 34.4, 'BANCO', 28.2, 0.25, -1);
  linea(34.3, 34.4, 'CAJA SOCIAL', 28.2, 1.35, -1);
  sol(34.35, 34.3, 34.4, 26.8, 1.25, 1.1);
}

export const medidas = { ancho: 102.5, fondo: 40.6, alto: 36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5674a, WH = 0xdfe1e4, CO = 0x6a3e31, GL = 0x4a545c, MA = 0x25282b;
  const ROOF = 0x8b8780, ST = 0x9a9fa4, BD = 0x8c5039;
  const S = 3.1, N = 7, H = S * N, W = 92, K = 92 / 102.5;
  const lim = (v) => Math.max(0, Math.min(102.5, v));

  // ---------- main masses ----------
  caja(0, W, 0, H, 1.5, 15, 'ladrillo', BR);
  techo(0.1, W - 0.1, 1.6, 14.9, H + 0.03, 'concreto', ROOF);
  caja(0, W, 0, H, 23, 37.6, 'ladrillo', BR);
  techo(0.1, W - 0.1, 23.1, 37.5, H + 0.03, 'concreto', ROOF);

  // parapet with dark brick coping
  const pretil = (x0, x1, z0, z1, y, h) => {
    caja(x0, x1, y, y + h, z0, z1, 'ladrillo', BR);
    caja(lim(x0 - 0.08), lim(x1 + 0.08), y + h, y + h + 0.18, z0 - 0.08, z1 + 0.08, 'ladrillo', CO);
  };
  pretil(0, 0.3, 1.6, 14.7, H, 0.6);
  pretil(W - 0.3, W, 1.6, 14.7, H, 0.6);
  pretil(0, W, 14.7, 15, H, 0.6);
  pretil(0, W, 23, 23.3, H, 0.6);
  pretil(0, W, 37.3, 37.6, H, 0.6);
  pretil(0, 0.3, 23.4, 37.2, H, 0.6);
  pretil(W - 0.3, W, 23.4, 37.2, H, 0.6);

  // front skin: brick below, white above floor index f
  const piel = (x0, x1, z, f, top) => {
    const yb = f * S;
    if (f > 0) caja(x0, x1, 0, Math.min(yb, top), z, 1.5, 'ladrillo', BR);
    if (yb < top) caja(x0, x1, yb, top, z, 1.5, 'liso', WH);
  };
  const remate = (x0, x1, z, y) =>
    caja(lim(x0 - 0.1), x1 + 0.1, y, y + 0.22, z - 0.12, 1.6, 'ladrillo', CO);

  // ---------- circular pieces ----------
  const pt = (c, y, r, a, z) => [c + r * Math.cos(a), y + r * Math.sin(a), z];
  // ring sector between radii, extruded from z0 to z1
  const anillo = (c, y, r0, r1, a0, a1, n, z0, z1, mat, col, interior) => {
    for (let k = 0; k < n; k++) {
      const a = a0 + (a1 - a0) * k / n, b = a0 + (a1 - a0) * (k + 1) / n;
      cuad(pt(c, y, r0, a, z0), pt(c, y, r1, a, z0), pt(c, y, r1, b, z0), pt(c, y, r0, b, z0), mat, col);
      cuad(pt(c, y, r0, a, z1), pt(c, y, r1, a, z1), pt(c, y, r1, b, z1), pt(c, y, r0, b, z1), mat, col);
      cuad(pt(c, y, r1, a, z0), pt(c, y, r1, b, z0), pt(c, y, r1, b, z1), pt(c, y, r1, a, z1), mat, col);
      if (interior) cuad(pt(c, y, r0, a, z0), pt(c, y, r0, b, z0), pt(c, y, r0, b, z1), pt(c, y, r0, a, z1), mat, col);
    }
  };
  const disco = (c, y, r, z, n, mat, col) => {
    for (let k = 0; k < n; k += 2) {
      const a = Math.PI * 2 * k / n, b = Math.PI * 2 * (k + 1) / n, d = Math.PI * 2 * (k + 2) / n;
      cuad([c, y, z], pt(c, y, r, a, z), pt(c, y, r, b, z), pt(c, y, r, d, z), mat, col);
    }
  };

  // ---------- gabled white bays ----------
  const hastial = (x0, x1, idx) => {
    const c = (x0 + x1) / 2, z = 0.15, w = x1 - x0;
    piel(x0, x1, z, 2, H + 1);
    remate(x0, x1, z, H + 1);
    const s1 = w * 0.16, s2 = w * 0.29;
    caja(x0 + s1, x1 - s1, H + 1, H + 1.75, z, 0.7, 'liso', WH);
    caja(x0 + s1 - 0.1, x1 - s1 + 0.1, H + 1.75, H + 1.95, z - 0.12, 0.8, 'ladrillo', CO);
    caja(x0 + s2, x1 - s2, H + 1.75, H + 2.2, z, 0.7, 'liso', WH);
    caja(x0 + s2 - 0.1, c - 1.3, H + 2.2, H + 2.4, z - 0.12, 0.8, 'ladrillo', CO);
    caja(c + 1.3, x1 - s2 + 0.1, H + 2.2, H + 2.4, z - 0.12, 0.8, 'ladrillo', CO);
    const yc = H + 2.9;
    anillo(c, yc, 0.62, 1.5, 0, Math.PI * 2, 20, z - 0.03, 0.72, 'liso', WH, true);
    anillo(c, yc, 1.5, 1.74, -0.36, Math.PI + 0.36, 14, z - 0.12, 0.8, 'ladrillo', CO, false);
    anillo(c, yc, 0.6, 0.8, 0, Math.PI * 2, 16, z - 0.09, z, 'ladrillo', CO, false);
    if (idx < 2) disco(c, yc, 0.64, 0.3, 16, 'ladrillo', BR);

    // two wide windows per floor with projecting white sills
    const wins = [[x0 + 0.35, c - 0.4], [c + 0.4, x1 - 0.35]];
    for (let i = 0; i < N; i++) {
      const y = i * S;
      for (let k = 0; k < 2; k++) {
        const a = wins[k][0], b = wins[k][1];
        ventana('frente', a, b, y + 0.85, y + 2.6, z, {
          vidrio: (i * 3 + k * 2 + idx) % 4 === 0 ? 0x8b9498 : GL, marco: MA, nx: 2, ny: 1
        });
        if (i >= 2) caja(a - 0.12, b + 0.12, y - 0.3, y + 0.78, -0.2, z, 'liso', WH);
      }
    }
    caja(x0 + 0.2, x1 - 0.2, H - 0.3, H + 0.1, -0.2, z, 'liso', WH);

    // brick rooftop core with arched front
    const t = c - 0.3;
    caja(t - 2.4, t + 2.4, H, H + 2.7, 4.6, 11.5, 'ladrillo', BR);
    caja(t - 2.5, t + 2.5, H + 2.7, H + 2.85, 5.6, 11.6, 'ladrillo', CO);
    caja(t - 2.5, t - 1.6, H + 2.7, H + 2.85, 4.5, 5.6, 'ladrillo', CO);
    caja(t + 1.6, t + 2.5, H + 2.7, H + 2.85, 4.5, 5.6, 'ladrillo', CO);
    anillo(t, H + 2.7, 0, 1.6, 0, Math.PI, 12, 4.6, 5.6, 'ladrillo', BD, false);
    // link to the rear block
    caja(c - 4, c + 4, 0, H - 0.1, 15, 23, 'ladrillo', BR);
    techo(c - 4, c + 4, 15, 23, H - 0.07, 'concreto', ROOF);
    return t;
  };

  // ---------- recessed strips ----------
  const receso = (x0, x1, idx) => {
    const z = 1.2, c = (x0 + x1) / 2;
    piel(x0, x1, z, 4, H + 0.5);
    remate(x0 + 0.1, x1 - 0.1, z, H + 0.5);
    for (let i = 0; i < N; i++) {
      const y = i * S;
      if (i === 0 && idx % 2 === 1) {
        ventana('frente', c - 0.75, c + 0.75, 0.05, 2.5, z, { vidrio: GL, marco: MA, nx: 2 });
        caja(x0 + 0.05, x1 - 0.05, 2.62, 2.8, 0.3, z, 'concreto', 0xb9b4aa);
      } else {
        ventana('frente', c - 0.72, c + 0.72, y + 0.95, y + 2.5, z, { vidrio: GL, marco: MA });
      }
    }
  };

  // ---------- flat bays with one window per floor ----------
  const tramo = (x0, x1, blanco, idx, ww) => {
    const z = 0.55, c = (x0 + x1) / 2;
    piel(x0, x1, z, blanco ? 5 : N + 1, H + 0.8);
    for (let i = 0; i < N; i++) {
      const y = i * S;
      ventana('frente', c - ww / 2, c + ww / 2, y + 0.95, y + 2.5, z, {
        vidrio: (i * 2 + idx) % 3 === 0 ? 0x98a0a2 : GL, marco: MA, nx: 2
      });
    }
  };

  const X = (v) => v * K;
  // left end bay
  tramo(0, X(5.7), false, 0, 2.2);
  remate(0, X(5.7), 0.55, H + 0.8);

  const rec = [[5.7, 8], [19.8, 22.6], [31.2, 34], [45.6, 48.5], [57.1, 59.5], [71.6, 74], [81.8, 84.1], [95.7, 97.6]];
  for (let r = 0; r < rec.length; r++) receso(X(rec[r][0]), X(rec[r][1]), r);

  const gab = [[8, 19.8], [34, 45.6], [59.5, 71.6], [84.1, 95.7]];
  let torre = 0;
  for (let g = 0; g < gab.length; g++) torre = hastial(X(gab[g][0]), X(gab[g][1]), g);

  const pares = [[22.6, 27.3, 31.2, false], [48.5, 52.2, 57.1, true], [74, 78, 81.8, false]];
  for (let q = 0; q < pares.length; q++) {
    const p = pares[q];
    tramo(X(p[0]), X(p[1]), p[3], q + 1, 2.5);
    tramo(X(p[1]), X(p[2]), !p[3], q + 2, 2.5);
    remate(X(p[0]), X(p[2]), 0.55, H + 0.8);
  }
  // right end bay: white top corner, brick edge
  tramo(X(97.6), X(101.2), true, 2, 2.2);
  caja(X(101.2), W, 0, H + 0.8, 0.55, 1.5, 'ladrillo', BR);
  remate(X(97.6), W - 0.1, 0.55, H + 0.8);

  // ---------- set-back annex on the right ----------
  const HA = 18.6;
  caja(W, 100.5, 0, HA, 12, 32, 'ladrillo', BR);
  techo(W + 0.1, 100.4, 12.1, 31.9, HA + 0.03, 'concreto', ROOF);
  caja(W, 98.6, 9.3, HA - 0.5, 11.85, 12, 'liso', WH);
  pretil(W, 100.5, 12, 12.3, HA, 0.6);
  pretil(100.2, 100.5, 12.4, 31.6, HA, 0.6);
  pretil(W, 100.5, 31.7, 32, HA, 0.6);
  caja(94, 97, HA, HA + 2.4, 14, 18, 'ladrillo', BR);
  caja(93.9, 97.1, HA + 2.4, HA + 2.6, 13.9, 18.1, 'ladrillo', CO);
  caja(100.5, 102.4, 0, 10.4, 14, 30, 'ladrillo', BR);
  caja(100.5, 102.5, 10.4, 10.6, 13.9, 30.1, 'ladrillo', CO);
  for (let i = 0; i < 3; i++)
    ventana('frente', 94, 96.6, i * S + 0.95, i * S + 2.5, 12, { vidrio: GL, marco: MA, nx: 2 });
  for (let i = 0; i < 6; i++) {
    for (let k = 0; k < 3; k++) {
      const z = 16 + k * 5, low = i < 3;
      pano('der', z, z + 1.8, i * S + 0.95, i * S + 2.4, low ? 102.43 : 100.53, 'vidrio', GL);
    }
    pano('fondo', 94.5, 97.5, i * S + 0.95, i * S + 2.4, 32.03, 'vidrio', GL);
  }

  // ---------- side walls ----------
  for (let i = 0; i < N; i++) {
    const y0 = i * S + 0.95, y1 = i * S + 2.4;
    ventana('izq', 7.4, 8.8, y0, y1, 0, { vidrio: GL, marco: MA });
    ventana('izq', 29.4, 30.8, y0, y1, 0, { vidrio: GL, marco: MA });
    pano('der', 6, 7.4, y0, y1, W + 0.03, 'vidrio', GL);
  }

  // ---------- rear facade ----------
  for (let m = 0; m < 4; m++) {
    const x = 1 + m * 22.7;
    caja(x + 1.5, x + 12.5, 2 * S, H + 1, 37.6, 38, 'liso', WH);
    caja(x + 1.5, x + 12.5, 0, 2 * S, 37.6, 38, 'ladrillo', BR);
    caja(x + 1.4, x + 12.6, H + 1, H + 1.2, 37.2, 38.1, 'ladrillo', CO);
    for (let i = 0; i < N; i++) {
      const y0 = i * S + 0.9, y1 = i * S + 2.5;
      ventana('fondo', x + 2.2, x + 6.4, y0, y1, 38, { vidrio: GL, marco: MA });
      ventana('fondo', x + 7.6, x + 11.8, y0, y1, 38, { vidrio: GL, marco: MA });
      ventana('fondo', x + 15.5, x + 18.3, y0, y1, 37.6, { vidrio: GL, marco: MA });
    }
  }

  // ---------- inner courtyards ----------
  for (let g = 0; g < 3; g++) {
    const a = X((gab[g][0] + gab[g][1]) / 2) + 4;
    const b = X((gab[g + 1][0] + gab[g + 1][1]) / 2) - 4;
    rejilla(a, b, 0, H, 3, N, (a0, a1, y0) => {
      const c = (a0 + a1) / 2;
      pano('fondo', c - 1.1, c + 1.1, y0 + 0.95, y0 + 2.4, 15.03, 'vidrio', GL);
      pano('frente', c - 1.1, c + 1.1, y0 + 0.95, y0 + 2.4, 22.97, 'vidrio', GL);
    });
  }

  // ---------- telecom mast over the fourth gable ----------
  const yb = H + 2.7, hm = 10, zt = 8.5, q = 0.75;
  for (let sx = -1; sx <= 1; sx += 2)
    for (let sz = -1; sz <= 1; sz += 2)
      caja(torre + sx * q - 0.07, torre + sx * q + 0.07, yb, yb + hm, zt + sz * q - 0.07, zt + sz * q + 0.07, 'metal', ST);
  for (let k = 0; k < 8; k++) {
    const y0 = yb + k * hm / 8, y1 = yb + (k + 1) * hm / 8, d = k % 2 ? 1 : -1;
    const col = k % 2 ? 0xa9685e : ST;
    for (let s = -1; s <= 1; s += 2) {
      caja(torre - q, torre + q, y1 - 0.08, y1, zt + s * q - 0.04, zt + s * q + 0.04, 'metal', col);
      caja(torre + s * q - 0.04, torre + s * q + 0.04, y1 - 0.08, y1, zt - q, zt + q, 'metal', col);
      cuad([torre - d * q, y0, zt + s * q], [torre - d * q, y0 + 0.12, zt + s * q],
        [torre + d * q, y1, zt + s * q], [torre + d * q, y1 - 0.12, zt + s * q], 'metal', col);
      cuad([torre + s * q, y0, zt - d * q], [torre + s * q, y0 + 0.12, zt - d * q],
        [torre + s * q, y1, zt + d * q], [torre + s * q, y1 - 0.12, zt + d * q], 'metal', col);
    }
  }
  caja(torre - 1.3, torre + 1.3, yb + hm - 0.1, yb + hm, zt - 1.3, zt + 1.3, 'metal', ST);
  for (let s = -1; s <= 1; s += 2) {
    caja(torre + s * 1.2 - 0.14, torre + s * 1.2 + 0.14, yb + hm - 0.9, yb + hm + 0.9, zt - 1.35, zt - 1.15, 'metal', 0xc9ccce);
    caja(torre + s * 1.2 - 0.14, torre + s * 1.2 + 0.14, yb + hm - 0.9, yb + hm + 0.9, zt + 1.15, zt + 1.35, 'metal', 0xc9ccce);
    // mid-height panel antennas on arms
    const ym = yb + (s > 0 ? 4 : 6);
    caja(torre + Math.min(s * q, s * 1.3), torre + Math.max(s * q, s * 1.3), ym, ym + 0.1, zt - 0.8, zt - 0.7, 'metal', ST);
    caja(torre + s * 1.3 - 0.14, torre + s * 1.3 + 0.14, ym - 0.8, ym + 0.9, zt - 0.88, zt - 0.62, 'metal', 0xc9ccce);
  }
  caja(torre - 0.04, torre + 0.04, yb + hm, 36, zt - 0.04, zt + 0.04, 'metal', ST);
  // secondary antenna poles
  for (let k = 0; k < 2; k++) {
    const x = torre + 1.6 + k * 0.6, z = 6.6 + k * 3.4;
    caja(x - 0.05, x + 0.05, yb, yb + 3.8 - k * 0.8, z - 0.05, z + 0.05, 'metal', ST);
    caja(x - 0.16, x + 0.16, yb + 1.6, yb + 3.2 - k * 0.5, z - 0.2, z - 0.04, 'metal', 0xc9ccce);
  }
}

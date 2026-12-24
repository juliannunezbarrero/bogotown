export const medidas = { ancho: 26.3, fondo: 14.5, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x222327, NEGRO2 = 0x17181a, BORDE = 0x44484e, ACERO = 0xaeb4b6;
  const BLANCO = 0xdfe1e0, GRIS = 0xb4b8bd, VID = 0x50626e, VID2 = 0x647a84, LETRA = 0xf4f5f5;
  const yF = 7.3, yT = 9.4, yL = 0.9;
  const gx0 = 7.9, gx1 = 25.1, gz0 = 0.2, gz1 = 14.2;

  const P = (cara, a, y, p) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  const linea = (cara, a0, y0, a1, y1, p, g, col) => {
    const dx = a1 - a0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad(P(cara, a0 + nx, y0 + ny, p), P(cara, a1 + nx, y1 + ny, p),
         P(cara, a1 - nx, y1 - ny, p), P(cara, a0 - nx, y0 - ny, p), 'metal', col);
  };

  // ---------- base, floor slab, porch ----------
  caja(gx0, 24.5, 0, 0.55, 0.7, 14.0, 'concreto', 0x242528);
  caja(gx0, 26.1, 0.55, yL, -0.5, 14.3, 'concreto', GRIS);
  caja(0.05, gx0, 0, 0.6, 1.5, 14.3, 'concreto', 0xa3a39e);
  inclinado(0.05, 6.0, 0.02, -0.9, 0.6, 1.5, 'concreto', 0x9b998f);
  cuad([0.05, 0, -0.9], [0.05, 0, 1.5], [0.05, 0.6, 1.5], [0.05, 0.02, -0.9], 'concreto', 0x8d8b83);
  cuad([6.0, 0, -0.9], [6.0, 0, 1.5], [6.0, 0.6, 1.5], [6.0, 0.02, -0.9], 'concreto', 0x8d8b83);

  // ---------- main glazed hall ----------
  caja(gx0, gx1, yL, yF, gz0, gz1, 'liso', 0x39424a);

  const muro = (cara, a0, a1, n, p, col) => {
    const pv = fuera(cara, p, 0.03), pj = fuera(cara, p, 0.05), pt = fuera(cara, p, 0.06);
    const w = (a1 - a0) / n, h = (yF - yL) / 4;
    for (let i = 0; i < n; i++) {
      pano(cara, a0 + i * w, a0 + (i + 1) * w, yL, yF, pv, 'vidrio', col);
    }
    for (let j = 1; j < 4; j++) {
      pano(cara, a0, a1, yL + j * h - 0.012, yL + j * h + 0.012, pj, 'metal', 0x7c888e);
    }
    pano(cara, a0, a1, yL, yL + 0.07, pj, 'metal', 0x6d7478);
    pano(cara, a0, a1, yF - 0.12, yF, pj, 'metal', NEGRO2);
    // slender steel trusses behind every glass joint
    for (let i = 0; i <= n; i++) {
      const a = Math.min(a1 - 0.03, Math.max(a0 + 0.03, a0 + i * w));
      const b = i === 0 ? a + 0.34 : a - 0.34;
      pano(cara, a - 0.028, a + 0.028, yL, yF, pt, 'metal', ACERO);
      pano(cara, b - 0.018, b + 0.018, yL, yF, pt, 'metal', 0x8d9598);
      const m = 10, s = (yF - yL) / m;
      for (let k = 0; k < m; k++) {
        const ida = k % 2 === 0;
        linea(cara, ida ? a : b, yL + k * s, ida ? b : a, yL + (k + 1) * s, pt, 0.022, 0x8d9598);
      }
      for (let j = 1; j < 4; j++) {
        pano(cara, Math.max(a0, a - 0.09), Math.min(a1, a + 0.09), yL + j * h - 0.045, yL + j * h + 0.045, fuera(cara, p, 0.07), 'metal', 0xc8cccd);
      }
    }
  };
  muro('frente', gx0, gx1, 8, gz0, VID);
  muro('der', gz0, 12.0, 5, gx1, VID2);
  muro('izq', 0.6, 8.0, 4, gx0, VID2);
  muro('fondo', 18.0, 24.9, 3, gz1, VID2);

  // vinyl lettering on the shop window
  aviso('frente', 16.75, 18.2, 1.95, 2.3, 0.11, 'RENAULT ARKANA', {fondo: 0x3d4a53, tinta: LETRA});
  aviso('frente', 16.75, 18.2, 1.65, 1.95, 0.11, 'E-TECH HYBRID', {fondo: 0x3d4a53, tinta: LETRA});
  aviso('frente', 8.6, 9.65, 0.98, 1.45, 0.11, 'ARKANA', {fondo: 0x3d4a53, tinta: LETRA});

  // entrance on the porch side, with yellow blade
  ventana('izq', 5.1, 6.7, 0.9, 3.3, gx0 - 0.07, {vidrio: 0x36434b, marco: 0x2b2d30, nx: 2, ny: 1});
  caja(7.45, 7.9, 0.6, 3.6, 4.75, 4.95, 'liso', 0xd0cc26);

  // ---------- rear blank wall ----------
  pano('fondo', gx0, 18.0, yL, yF, gz1 + 0.03, 'liso', 0xcfd1cf);
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 8.7 + i * 2.3, 10.2 + i * 2.3, 4.7, 5.9, gz1 + 0.03, {vidrio: VID, marco: 0x33363a, nx: 2, ny: 1});
  }
  pano('fondo', 9.0, 10.1, yL, 3.0, gz1 + 0.05, 'metal', 0x55595d);

  // ---------- white two-storey block under the canopy ----------
  caja(3.2, gx0, 0.6, yF, 8.0, 14.2, 'liso', BLANCO);
  caja(2.6, gx0, 3.35, 3.9, 6.9, 14.2, 'liso', 0xe6e8e7);
  cuad([2.6, 3.34, 6.9], [7.9, 3.34, 6.9], [7.9, 3.34, 8.0], [2.6, 3.34, 8.0], 'liso', 0xc4c6c5);
  cuad([2.6, 3.34, 8.0], [3.2, 3.34, 8.0], [3.2, 3.34, 14.2], [2.6, 3.34, 14.2], 'liso', 0xc4c6c5);
  ventana('frente', 3.5, 7.7, 3.95, 6.2, 8.0, {vidrio: VID2, marco: 0x4a4f53, nx: 4, ny: 1});
  ventana('izq', 8.3, 11.0, 3.95, 6.2, 3.2, {vidrio: VID2, marco: 0x4a4f53, nx: 3, ny: 1});
  baranda('frente', 2.65, 7.8, 3.9, 6.97, {alto: 1.0, color: 0x8f9699, cada: 0.45});
  baranda('izq', 6.97, 14.1, 3.9, 2.67, {alto: 1.0, color: 0x8f9699, cada: 0.6});
  pano('frente', 4.3, 6.5, 0.95, 2.4, 7.97, 'liso', 0xa5c6d2);
  pano('frente', 4.3, 6.5, 0.95, 1.4, 7.96, 'liso', 0xb9a980);
  ventana('frente', 5.9, 6.4, 2.6, 3.0, 8.0, {vidrio: 0x2f383e, marco: 0x2b2d30});
  ventana('frente', 3.45, 3.8, 2.2, 2.9, 8.0, {vidrio: 0x2f383e, marco: 0x2b2d30});
  ventana('izq', 9.0, 10.2, 1.8, 2.9, 3.2, {vidrio: 0x2f383e, marco: 0x2b2d30, nx: 2, ny: 1});
  pano('izq', 11.4, 12.4, 0.6, 2.8, 3.17, 'metal', 0x55595d);
  ventana('fondo', 4.3, 6.8, 4.5, 5.9, 14.2, {vidrio: VID, marco: 0x33363a, nx: 3, ny: 1});

  // ---------- black pillar with QR ----------
  caja(5.85, 8.6, 0, 0.8, -0.85, 0.75, 'liso', 0x1d1f22);
  caja(6.0, 8.4, 0.8, yF, -0.7, 0.6, 'liso', 0x2a2c31);
  pano('frente', 6.0, 8.4, 5.0, yF, -0.72, 'metal', 0x4b5057);
  aviso('frente', 6.5, 7.9, 3.2, 3.4, -0.73, 'COTIZA AQUÍ', {fondo: 0x2a2c31, tinta: LETRA});
  aviso('frente', 6.4, 8.0, 1.48, 1.7, -0.73, 'TU NUEVO RENAULT', {fondo: 0x2a2c31, tinta: LETRA});
  const qx = 6.52, qy = 1.78, qs = 1.36, nq = 17, c = qs / (nq + 2);
  pano('frente', qx, qx + qs, qy, qy + qs, -0.73, 'liso', 0xf2f2f2);
  const modulo = (i, j, w, z, col) =>
    pano('frente', qx + (i + 1) * c, qx + (i + 1 + w) * c, qy + (j + 1) * c, qy + (j + 1 + w) * c, z, 'liso', col);
  for (const [i, j] of [[0, 0], [0, nq - 5], [nq - 5, nq - 5]]) {
    modulo(i, j, 5, -0.74, 0x151515);
    modulo(i + 1, j + 1, 3, -0.75, 0xf2f2f2);
    modulo(i + 1.5, j + 1.5, 2, -0.76, 0x151515);
  }
  for (let i = 0; i < nq; i++) for (let j = 0; j < nq; j++) {
    const esquina = (i < 6 && j < 6) || (i < 6 && j > nq - 7) || (i > nq - 7 && j > nq - 7);
    if (!esquina && (i * 7 + j * 11 + i * j * 3 + ((i * i + j) % 5)) % 7 < 3) modulo(i, j, 1, -0.74, 0x151515);
  }

  // ---------- canopy columns ----------
  caja(0.05, 0.75, 0, 1.15, -0.9, -0.1, 'liso', 0x1f2124);
  caja(0.15, 0.27, 1.15, yF, -0.75, -0.25, 'metal', NEGRO);
  caja(0.5, 0.62, 1.15, yF, -0.75, -0.25, 'metal', NEGRO);
  for (let k = 0; k < 14; k++) {
    caja(0.27, 0.5, 1.35 + k * 0.43, 1.43 + k * 0.43, -0.65, -0.35, 'metal', 0x303237);
  }
  caja(0.15, 0.6, 0.6, yF, 13.6, 14.1, 'metal', NEGRO);

  // dark totem pillar closing the right side
  caja(24.9, 25.95, yL, yF, 12.0, 14.2, 'liso', 0x25272b);
  aviso('der', 12.25, 13.95, 5.6, 6.1, 25.98, 'RENAULT', {fondo: 0x25272b, tinta: LETRA});
  pano('der', 12.35, 13.85, 2.2, 4.8, 25.98, 'liso', 0x59646d);

  // ---------- roof box / perforated black fascia ----------
  const rx0 = 0.05, rx1 = 26.2, rz0 = -1.0, rz1 = 14.4;
  caja(rx0, rx1, yF, 9.0, rz0, rz1, 'liso', NEGRO);
  techo(rx0 + 0.2, rx1 - 0.2, rz0 + 0.2, rz1 - 0.2, 9.02, 'concreto', 0x6f7173);
  caja(rx0, rx1, 9.0, yT, rz0, rz0 + 0.2, 'liso', NEGRO);
  caja(rx0, rx1, 9.0, yT, rz1 - 0.2, rz1, 'liso', NEGRO);
  caja(rx0, rx0 + 0.2, 9.0, yT, rz0 + 0.2, rz1 - 0.2, 'liso', NEGRO);
  caja(rx1 - 0.2, rx1, 9.0, yT, rz0 + 0.2, rz1 - 0.2, 'liso', NEGRO);

  const cenefa = (cara, a0, a1, n, p) => {
    const q = fuera(cara, p, 0.015), r = fuera(cara, p, 0.025), w = (a1 - a0) / n;
    // fine horizontal relief of the perforated sheet
    for (let k = 1; k < 14; k++) {
      pano(cara, a0, a1, yF + k * 0.15 - 0.02, yF + k * 0.15 + 0.02, fuera(cara, p, 0.008), 'liso', 0x292a2e);
    }
    for (let i = 1; i < n; i++) pano(cara, a0 + i * w - 0.015, a0 + i * w + 0.015, yF, yT, q, 'liso', 0x111214);
    pano(cara, a0, a1, yF, yF + 0.09, r, 'metal', BORDE);
    pano(cara, a0, a1, yT - 0.05, yT, r, 'metal', BORDE);
    pano(cara, a0, a0 + 0.05, yF, yT, r, 'metal', BORDE);
    pano(cara, a1 - 0.05, a1, yF, yT, r, 'metal', BORDE);
  };
  cenefa('frente', rx0, rx1, 12, rz0);
  cenefa('fondo', rx0, rx1, 12, rz1);
  cenefa('izq', rz0, rz1, 7, rx0);
  cenefa('der', rz0, rz1, 7, rx1);

  // ---------- soffit ----------
  const ys = yF - 0.015;
  cuad([rx0, ys, rz0], [8.4, ys, rz0], [8.4, ys, rz1], [rx0, ys, rz1], 'liso', 0x1b1b1d);
  cuad([8.4, ys, rz0], [rx1, ys, rz0], [rx1, ys, gz0], [8.4, ys, gz0], 'liso', 0x1e1512);
  cuad([gx1, ys, gz0], [rx1, ys, gz0], [rx1, ys, rz1], [gx1, ys, rz1], 'liso', 0x1e1512);
  for (let i = 0; i < 70; i++) {
    const x = 8.5 + i * 0.25;
    cuad([x, ys - 0.02, -0.85], [x + 0.1, ys - 0.02, -0.85], [x + 0.1, ys - 0.02, 0.12], [x, ys - 0.02, 0.12], 'liso', 0x6a3b28);
  }
  for (let i = 0; i < 46; i++) {
    const z = 0.4 + i * 0.25;
    cuad([25.2, ys - 0.02, z], [26.1, ys - 0.02, z], [26.1, ys - 0.02, z + 0.1], [25.2, ys - 0.02, z + 0.1], 'liso', 0x6a3b28);
  }
  // recessed downlights over the porch
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const x = 1.4 + i * 1.8, z = 1.2 + j * 2.2;
    cuad([x, ys - 0.02, z], [x + 0.3, ys - 0.02, z], [x + 0.3, ys - 0.02, z + 0.3], [x, ys - 0.02, z + 0.3], 'liso', 0xd9dbd8);
  }

  // ---------- signs ----------
  const rombo = (cara, a, y, p, rx, ry, g) => {
    const k = 1 - g, v = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    for (let i = 0; i < 4; i++) {
      const u = v[i], w = v[(i + 1) % 4];
      cuad(P(cara, a + u[0] * rx, y + u[1] * ry, p), P(cara, a + w[0] * rx, y + w[1] * ry, p),
           P(cara, a + w[0] * rx * k, y + w[1] * ry * k, p), P(cara, a + u[0] * rx * k, y + u[1] * ry * k, p), 'liso', LETRA);
    }
  };
  const logo = (cara, a, y, p) => {
    rombo(cara, a, y, p, 0.5, 0.78, 0.17);
    rombo(cara, a, y, p, 0.34, 0.53, 0.25);
  };
  logo('frente', 1.25, 8.36, rz0 - 0.045);
  aviso('frente', 1.95, 5.45, 8.02, 8.78, rz0 - 0.035, 'RENAULT', {fondo: NEGRO, tinta: LETRA});
  pano('frente', 22.25, 22.31, 8.05, 8.75, rz0 - 0.045, 'liso', LETRA);
  aviso('frente', 22.45, 25.5, 8.05, 8.6, rz0 - 0.035, 'Alianza Motor', {fondo: NEGRO, tinta: LETRA});

  logo('der', 0.4, 8.36, rx1 + 0.045);
  aviso('der', 1.1, 4.5, 8.02, 8.78, rx1 + 0.035, 'RENAULT', {fondo: NEGRO, tinta: LETRA});
  pano('der', 10.8, 10.86, 8.05, 8.75, rx1 + 0.045, 'liso', LETRA);
  aviso('der', 11.0, 13.9, 8.05, 8.6, rx1 + 0.035, 'Alianza Motor', {fondo: NEGRO, tinta: LETRA});

  // ---------- low roof equipment, hidden by the parapet ----------
  caja(10.0, 11.6, 9.0, 9.36, 9.5, 10.7, 'metal', 0x8b9093);
  caja(12.4, 14.0, 9.0, 9.36, 9.5, 10.7, 'metal', 0x8b9093);
  caja(18.0, 19.2, 9.0, 9.3, 6.0, 7.2, 'metal', 0x7b8083);
}

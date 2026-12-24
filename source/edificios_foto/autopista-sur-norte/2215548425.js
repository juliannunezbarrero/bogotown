export const medidas = { ancho: 14.6, fondo: 21.3, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 3.1, B = 3.4;            // street wall: front and back planes
  const BLANCO = 0xe6e4dc, GRIS = 0x9b9da3, TEJA = 0xa0694a, ZOCALO = 0x5a3a35;
  const MORTERO = 0xa2967a, PIEDRA = 0xc3b592;
  const tonos = [0xc6b996, 0xbfb08b, 0xcdc1a1, 0xb9aa84, 0xc9bb95, 0xc2b698, 0xb8a57a];
  const tejas = [0xa66f50, 0x94593f, 0xb07c5b, 0x86543e, 0x9f6a4d];

  // ---------- ground inside the lot (lawn and driveway) ----------
  caja(0, 14.6, 0, 0.04, F, 6.2, 'liso', 0x66803f);
  caja(0, 10.8, 0, 0.04, 6.2, 6.9, 'liso', 0x66803f);
  caja(0.2, 2.6, 0.04, 0.07, F, 6.8, 'concreto', 0x8f8a82);

  // ---------- street wall ----------
  const GX = 2.5;                    // right edge of the gate opening
  const R = 0.61, YB = 0.53, YS = 1.5, YT = 1.9, YL = 1.95;
  const centros = [];
  for (let i = 0; i < 6; i++) centros.push(3.95 + i * 1.9);

  caja(0, 14.6, 2.55, 3.45, F, B, 'concreto', MORTERO);
  caja(GX, 14.6, YL, 2.55, F, B, 'concreto', MORTERO);
  caja(GX, 14.6, 0, YB, F, B, 'concreto', PIEDRA);
  caja(GX, 14.6, 0, 0.4, F - 0.05, F, 'concreto', ZOCALO);
  caja(0, 0.1, 0, 2.55, F, B, 'concreto', PIEDRA);

  function bloques(x0, x1, y0, y1, fila, largo) {
    let x = x0, k = 0;
    while (x < x1 - 0.02) {
      let w = largo * (0.75 + 0.13 * ((k * 3 + fila * 5) % 5));
      if (k === 0 && fila % 2) w *= 0.55;
      let xf = x + w;
      if (x1 - xf < 0.25) xf = x1;
      pano('frente', x + 0.008, xf - 0.008, y0 + 0.008, y1 - 0.008, F - 0.012,
        'concreto', tonos[(k * 5 + fila * 3 + k * k) % tonos.length]);
      x = xf;
      k++;
    }
  }
  for (let j = 0; j < 5; j++) {
    const y0 = YL + j * 0.3;
    bloques(j < 2 ? GX : 0, 14.35, y0, y0 + 0.3, j, 0.85);
  }

  // piers between arches
  let xa = GX;
  for (let i = 0; i <= 6; i++) {
    const xb = i < 6 ? centros[i] - R : 14.6;
    caja(xa, xb, YB, YL, F, B, 'concreto', MORTERO);
    const h = (YL - YB) / 5;
    for (let j = 0; j < 5; j++) {
      bloques(xa, Math.min(xb, 14.35), YB + j * h, YB + (j + 1) * h, j + i, 0.62);
    }
    if (i < 6) xa = centros[i] + R;
  }

  // arches with their white ironwork
  function aro(cx, cy, rx, ry, g, z, n) {
    for (let k = 0; k < n; k++) {
      const a = 2 * Math.PI * k / n, b = 2 * Math.PI * (k + 1) / n;
      cuad([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
           [cx + (rx - g) * Math.cos(b), cy + (ry - g) * Math.sin(b), z],
           [cx + (rx - g) * Math.cos(a), cy + (ry - g) * Math.sin(a), z], 'metal', BLANCO);
    }
  }
  const curva = (d) => YS + (YT - YS) * Math.sqrt(Math.max(0, 1 - (d / R) * (d / R)));
  for (let i = 0; i < 6; i++) {
    const c = centros[i], N = 12;
    for (let k = 0; k < N; k++) {
      const d0 = -R * Math.cos(Math.PI * k / N), d1 = -R * Math.cos(Math.PI * (k + 1) / N);
      const y0 = curva(d0), y1 = curva(d1);
      cuad([c + d0, y0, F - 0.012], [c + d1, y1, F - 0.012], [c + d1, YL, F - 0.012], [c + d0, YL, F - 0.012], 'concreto', PIEDRA);
      cuad([c + d0, y0, B], [c + d1, y1, B], [c + d1, YL, B], [c + d0, YL, B], 'concreto', PIEDRA);
      cuad([c + d0, y0, F - 0.012], [c + d1, y1, F - 0.012], [c + d1, y1, B], [c + d0, y0, B], 'liso', 0xd9d4c4);
    }
    // pale reveals and sill
    caja(c - R, c - R + 0.03, YB, YS, F - 0.015, B, 'liso', 0xdcd8ca);
    caja(c + R - 0.03, c + R, YB, YS, F - 0.015, B, 'liso', 0xdcd8ca);
    caja(c - R, c + R, YB, YB + 0.03, F - 0.02, B, 'liso', 0xd2cdbd);
    // grille
    const z = F + 0.1;
    caja(c - R, c + R, 0.62, 0.65, z, z + 0.02, 'metal', BLANCO);
    caja(c - R, c + R, 0.8, 0.825, z, z + 0.02, 'metal', BLANCO);
    caja(c - R, c + R, 1.42, 1.445, z, z + 0.02, 'metal', BLANCO);
    const nb = 9, paso = 2 * R / (nb + 1);
    for (let k = 1; k <= nb; k++) {
      const x = c - R + k * paso;
      const top = Math.min(1.72, curva(x - c) - 0.05);
      caja(x - 0.011, x + 0.011, YB, top, z, z + 0.022, 'metal', BLANCO);
      cuad([x - 0.028, top - 0.07, z], [x, top - 0.1, z], [x + 0.028, top - 0.07, z], [x, top + 0.03, z], 'metal', BLANCO);
    }
    for (let k = 0; k <= nb; k++) aro(c - R + (k + 0.5) * paso, 0.725, 0.058, 0.075, 0.018, z - 0.004, 6);
    // central scrolls
    aro(c - 0.09, 1.28, 0.09, 0.11, 0.02, z - 0.006, 8);
    aro(c + 0.09, 1.28, 0.09, 0.11, 0.02, z - 0.006, 8);
    aro(c, 1.09, 0.08, 0.1, 0.02, z - 0.006, 8);
  }

  // whitewashed end pillar on the right
  caja(14.35, 14.6, 0, 3.45, F - 0.03, B + 0.02, 'liso', 0xdedbd2);

  // street number
  aviso('frente', 0.6, 0.9, 2.76, 2.9, F - 0.03, '58-18', { fondo: 0x1f4a42, tinta: 0xffffff });

  // ---------- clay tile coping ----------
  caja(0, 14.6, 3.45, 3.5, F - 0.1, B + 0.08, 'concreto', 0x8a6a55);
  const nt = 66, wt = 14.6 / nt, zf = 2.92, zr = 3.27, yf = 3.5, yr = 3.63;
  cuad([0, yf, zf], [14.6, yf, zf], [14.6, yr, zr], [0, yr, zr], 'liso', 0x6f4635);
  cuad([0, yr, zr], [14.6, yr, zr], [14.6, yf, B + 0.1], [0, yf, B + 0.1], 'liso', TEJA);
  for (let i = 0; i < nt; i++) {
    const x = i * wt, col = tejas[(i * 7 + i * i) % 5];
    const p = [[x + 0.015, 0], [x + 0.065, 0.07], [x + wt - 0.065, 0.07], [x + wt - 0.015, 0]];
    for (let k = 0; k < 3; k++) {
      cuad([p[k][0], yf + p[k][1], zf], [p[k + 1][0], yf + p[k + 1][1], zf],
           [p[k + 1][0], yr + p[k + 1][1], zr], [p[k][0], yr + p[k][1], zr], 'liso', col);
    }
    cuad([p[0][0], yf, zf], [p[3][0], yf, zf], [p[2][0], yf + 0.07, zf], [p[1][0], yf + 0.07, zf], 'liso', 0x5b3a2d);
  }

  // ---------- white metal gate ----------
  const gz = F + 0.1;
  caja(0.1, GX, 2.47, 2.55, gz, gz + 0.06, 'metal', BLANCO);
  caja(0.1, GX, 1.08, 1.13, gz, gz + 0.04, 'metal', BLANCO);
  caja(0.1, GX, 0.55, 0.61, gz, gz + 0.05, 'metal', BLANCO);
  caja(0.1, GX, 0, 0.55, gz + 0.01, gz + 0.04, 'metal', 0xcfd0cd);
  for (let i = 0; i < 4; i++) {
    const x = 0.1 + i * (GX - 0.16) / 3;
    caja(x, x + 0.06, 0, 2.5, gz - 0.01, gz + 0.06, 'metal', BLANCO);
  }
  for (let i = 1; i < 21; i++) {
    const x = 0.13 + i * (GX - 0.16) / 21;
    caja(x - 0.01, x + 0.01, 0.55, 2.38, gz + 0.01, gz + 0.03, 'metal', BLANCO);
    cuad([x - 0.028, 2.33, gz], [x, 2.28, gz], [x + 0.028, 2.33, gz], [x, 2.47, gz], 'metal', BLANCO);
    caja(x - 0.018, x + 0.018, 0.04, 0.53, gz - 0.005, gz + 0.01, 'metal', 0xe0e1de);
  }
  caja(0.55, 0.88, 1.32, 1.62, gz - 0.01, gz + 0.03, 'metal', 0xd9d8d0);
  caja(0.83, 0.88, 1.42, 1.5, gz - 0.03, gz - 0.01, 'metal', 0x2b2b2b);

  // ---------- side walls of the front yard ----------
  caja(0, 0.2, 0, 2.95, B, 6.8, 'liso', GRIS);
  caja(14.4, 14.6, 0, 3.3, B, 6.1, 'concreto', 0xd8d3c6);
  caja(10.6, 14.6, 0, 2.7, 5.9, 6.1, 'liso', BLANCO);
  caja(10.6, 10.8, 0, 2.7, 6.1, 6.8, 'liso', BLANCO);

  // ---------- low house behind the wall ----------
  const H = 3.0, zc = 12, yc = 4.5;
  const yt = (z) => z < zc ? H + (yc - H) * (z - 6.6) / (zc - 6.6) : yc - (yc - H) * (z - zc) / (17.55 - zc);
  caja(0, 10.8, 0, H, 6.8, 17.4, 'liso', BLANCO);
  caja(10.8, 14.6, 0, H, 9.6, 17.4, 'liso', BLANCO);
  pano('frente', 10.8, 14.6, H, yt(9.6), 9.6, 'liso', BLANCO);

  // grey left party wall, with its gable
  pano('izq', 6.8, 17.4, 0, H, 0, 'liso', GRIS);
  cuad([0, H, 6.8], [0, H, 17.4], [0, yc - 0.01, zc + 0.05], [0, yc - 0.01, zc - 0.05], 'liso', GRIS);
  cuad([14.6, H, 9.6], [14.6, H, 17.4], [14.6, yc, zc], [14.6, yt(9.6), 9.6], 'liso', 0xcfcabd);
  cuad([10.8, H, 6.8], [10.8, H, 9.6], [10.8, yt(9.6), 9.6], [10.8, yt(6.8), 6.8], 'liso', BLANCO);

  // tiled roof
  cuad([0, H, 6.6], [10.8, H, 6.6], [10.8, yc, zc], [0, yc, zc], 'liso', TEJA);
  cuad([10.8, yt(9.52), 9.52], [14.6, yt(9.52), 9.52], [14.6, yc, zc], [10.8, yc, zc], 'liso', TEJA);
  cuad([0, yc, zc], [14.6, yc, zc], [14.6, H, 17.55], [0, H, 17.55], 'liso', TEJA);
  const nr = 48, wr = 14.6 / nr;
  for (let i = 0; i < nr; i++) {
    const x0 = i * wr + 0.03, x1 = (i + 1) * wr - 0.07, xm = (x0 + x1) / 2;
    const z0 = x1 < 10.8 ? 6.6 : 9.52, y0 = yt(z0), col = tejas[(i * 3 + i * i) % 5], r = 0.07;
    cuad([x0, y0, z0], [xm, y0 + r, z0], [xm, yc + r, zc], [x0, yc, zc], 'liso', col);
    cuad([xm, y0 + r, z0], [x1, y0, z0], [x1, yc, zc], [xm, yc + r, zc], 'liso', col);
    cuad([x0, yc, zc], [xm, yc + r, zc], [xm, H + r, 17.55], [x0, H, 17.55], 'liso', col);
    cuad([xm, yc + r, zc], [x1, yc, zc], [x1, H, 17.55], [xm, H + r, 17.55], 'liso', col);
  }
  caja(0, 14.6, yc - 0.04, yc + 0.1, zc - 0.12, zc + 0.12, 'liso', 0x94593f);

  // house front, seen through the arches and the gate
  const vid = { vidrio: 0x6f828a, marco: 0xf0eee8, nx: 3, ny: 1 };
  ventana('frente', 0.35, 2.5, 0.1, 2.35, 6.8, { vidrio: 0x7c8b90, marco: 0xf0eee8, nx: 4, ny: 2 });
  ventana('frente', 3.1, 4.9, 0.75, 2.35, 6.8, vid);
  ventana('frente', 5.35, 6.25, 0.08, 2.35, 6.8, { vidrio: 0x5f6f75, marco: 0x6b4a35, nx: 1, ny: 3 });
  ventana('frente', 6.7, 8.4, 0.75, 2.35, 6.8, vid);
  ventana('frente', 8.75, 10.4, 0.75, 2.35, 6.8, vid);
  ventana('frente', 11.7, 13.7, 0.9, 2.3, 9.6, vid);

  // ---------- chimney with tiled cap ----------
  const cx0 = 0.95, cx1 = 1.65, cz0 = 10.2, cz1 = 10.9;
  caja(cx0, cx1, 3, 5.15, cz0, cz1, 'concreto', 0xd3cdbd);
  caja(cx0 - 0.06, cx1 + 0.06, 5.15, 5.22, cz0 - 0.06, cz1 + 0.06, 'liso', 0xa66f50);
  caja(cx0 + 0.14, cx1 - 0.14, 5.22, 5.45, cz0 + 0.14, cz1 - 0.14, 'liso', 0x2e2926);
  for (let i = 0; i < 3; i++) {
    const x = cx0 + i * 0.29;
    caja(x, x + 0.12, 5.22, 5.45, cz0, cz0 + 0.12, 'liso', 0xc9b79c);
    caja(x, x + 0.12, 5.22, 5.45, cz1 - 0.12, cz1, 'liso', 0xc9b79c);
  }
  caja(cx0 - 0.1, cx1 + 0.1, 5.45, 5.52, cz0 - 0.1, cz1 + 0.1, 'liso', 0x94593f);
  const cm = (cz0 + cz1) / 2;
  cuad([cx0 - 0.1, 5.52, cz0 - 0.1], [cx1 + 0.1, 5.52, cz0 - 0.1], [cx1 + 0.1, 5.72, cm], [cx0 - 0.1, 5.72, cm], 'liso', TEJA);
  cuad([cx0 - 0.1, 5.72, cm], [cx1 + 0.1, 5.72, cm], [cx1 + 0.1, 5.52, cz1 + 0.1], [cx0 - 0.1, 5.52, cz1 + 0.1], 'liso', TEJA);
  for (const x of [cx0 - 0.1, cx1 + 0.1]) {
    cuad([x, 5.52, cz0 - 0.1], [x, 5.52, cz1 + 0.1], [x, 5.72, cm + 0.01], [x, 5.72, cm - 0.01], 'liso', 0x94593f);
  }

  // ---------- rear service volumes ----------
  caja(0, 10, 0, 2.75, 17.4, 18.8, 'liso', 0xcac7be);
  caja(0, 3.85, 0, 2.75, 18.8, 21.2, 'liso', 0xcac7be);
  pano('izq', 17.4, 21.2, 0, 2.75, 0, 'liso', GRIS);
  caja(0, 10.05, 2.75, 2.85, 17.4, 18.85, 'concreto', 0x8d8a84);
  caja(0, 3.88, 2.75, 2.85, 18.85, 21.25, 'concreto', 0x8d8a84);
  const vt = { vidrio: 0x66777e, marco: 0xe4e2da, nx: 2, ny: 1 };
  ventana('fondo', 1.0, 2.8, 1.0, 2.2, 21.2, vt);
  ventana('fondo', 4.6, 6.2, 1.0, 2.2, 18.8, vt);
  ventana('fondo', 7.0, 7.9, 0.08, 2.2, 18.8, { vidrio: 0x5f6f75, marco: 0x6b4a35, nx: 1, ny: 2 });
  ventana('fondo', 11.2, 13.4, 0.9, 2.3, 17.4, vt);
}

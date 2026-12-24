export const medidas = { ancho: 27.4, fondo: 39.3, alto: 27 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9603f, BR2 = 0x9a5638, BR3 = 0xb98a5c, CR = 0xc4b698, CR2 = 0xd0c4a8;
  const DK = 0x2c2522, GL = 0x2b3640, GL2 = 0x8d9aa0, RF = 0x857a70, RED = 0x64302b;
  const G1 = 0x3c5229, G2 = 0x4c6632, MT = 0x55585a;
  const F = 0.15, R = 27.1, L = 0.1, RB = 26.9;
  const Y1 = 3.9, Y2 = 5.1, Y4 = 15.3, Y5 = 18.7, Y6 = 23;
  const filas = [[5.3, 7.2], [8.55, 10.45], [11.8, 13.7]];
  const fila5 = [15.05, 16.95], fila6 = [19.75, 21.6];

  function win(c, a0, a1, y0, y1, p, k) {
    ventana(c, a0, a1, y0, y1, p, { vidrio: k % 3 === 1 ? GL2 : GL, marco: DK, grosor: 0.11, saliente: 0.06 });
  }
  function parapeto(x0, x1, z0, z1, y, h, col) {
    const t = 0.25;
    caja(x0, x1, y, y + h, z0, z0 + t, 'ladrillo', col);
    caja(x0, x1, y, y + h, z1 - t, z1, 'ladrillo', col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'ladrillo', col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'ladrillo', col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.03, 'concreto', RF);
  }

  // ---------- GROUND FLOOR: recessed arcade ----------
  caja(L, 2.75, 0, Y1, 3, 8, 'liso', 0x6b5a4c);
  caja(2.75, 26.2, 0, Y1, 3, 17, 'liso', 0x6b5a4c);
  const pil = [0.65, 4.95, 9.1, 13.65, 17.9, 22.2, 26.5];
  for (let i = 0; i < pil.length; i++) {
    const a = Math.max(L, pil[i] - 0.55), b = Math.min(R, pil[i] + 0.6);
    caja(a, b, 0, Y1, F, 1.15, 'concreto', CR);
    caja(a, b, 3.45, Y1, 0.08, F, 'concreto', CR2);
    caja(a, b, 0, 0.4, 0.08, F, 'concreto', 0xa89b80);
  }
  for (let i = 0; i < 6; i++) {
    const a = pil[i] + 0.65, b = pil[i + 1] - 0.6;
    ventana('frente', a, b, 0.15, 3.3, 3, { vidrio: 0x20282e, marco: DK, grosor: 0.1, nx: 3, ny: 2 });
  }
  caja(22.95, 23.6, 0, 3.4, 2.85, 3, 'liso', 0x25407c);
  // right side arcade
  const pz = [4.1, 7.9, 11.9, 16.3];
  for (const z of pz) caja(26.2, R, 0, Y1, z - 0.5, z + 0.5, 'concreto', CR);
  for (let i = 0; i < 3; i++)
    ventana('der', pz[i] + 0.6, pz[i + 1] - 0.6, 0.15, 3.3, 26.2, { vidrio: 0x20282e, marco: DK, grosor: 0.1, nx: 2, ny: 2 });

  // cream entablature
  caja(L, R, Y1, Y2, F, 8, 'concreto', CR);
  caja(2.75, R, Y1, Y2, 8, 17, 'concreto', CR);
  caja(L, 27.18, 4.82, Y2, 0.0, F, 'concreto', CR2);
  caja(R, 27.18, 4.82, Y2, F, 17, 'concreto', CR2);
  caja(L, R, 3.9, 4.05, 0.07, F, 'concreto', 0xa89b80);

  // ---------- FRONT BRICK BODY ----------
  caja(L, R, Y2, Y4, F, 8, 'ladrillo', BR);
  caja(2.75, R, Y2, Y4, 8, 17, 'ladrillo', BR);
  caja(6.7, R, Y4, Y5, F, 17, 'ladrillo', BR);
  // pale brick band
  caja(L, 27.15, 10.95, 11.3, 0.09, F, 'ladrillo', BR3);
  caja(R, 27.15, 10.95, 11.3, F, 17, 'ladrillo', BR3);
  // cornice below the main terrace
  caja(6.6, 27.15, 17.75, 17.9, 0.07, F, 'ladrillo', BR2);
  caja(6.6, 27.18, 18.35, 18.55, 0.02, F, 'ladrillo', BR2);
  caja(6.55, 27.2, 18.55, 18.85, -0.08, 0.35, 'ladrillo', BR2);
  caja(R, 27.2, 18.4, 18.8, 0.35, 16.8, 'ladrillo', BR2);
  techo(6.7, 27, 0.35, 3, Y5 + 0.03, 'concreto', RF);

  // front windows: three pairs
  const cols = [[2.4, 4.2], [5.6, 7.4], [11.15, 13], [14.3, 16.15], [19.6, 21.45], [22.95, 24.8]];
  for (let j = 0; j < 4; j++) {
    const f = j < 3 ? filas[j] : fila5;
    for (let i = j < 3 ? 0 : 2; i < 6; i++) {
      const c = cols[i];
      win('frente', c[0], c[1], f[0], f[1], F, i * 2 + j);
      caja(c[0] - 0.1, c[1] + 0.1, f[0] - 0.14, f[0], 0.05, F, 'ladrillo', BR2);
    }
  }

  // logo and lettering
  const cx = 8.95, cy = 17.15, n = 20;
  for (let i = 0; i < n; i++) {
    const p = (t, r, s) => {
      const u = r * Math.cos(t), v = s * Math.sin(t);
      return [cx + u, cy + v + u * 0.16, 0.11];
    };
    const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
    cuad(p(a, 1.4, 0.56), p(b, 1.4, 0.56), p(b, 1.08, 0.3), p(a, 1.08, 0.3), 'liso', i < 10 ? 0x6fa52c : 0x3f7a2c);
  }
  aviso('frente', 7.6, 10.5, 15.0, 16.35, 0.11, 'Parque Central', { fondo: BR, tinta: 0x3f6b2c });
  aviso('frente', 8.7, 10.3, 13.85, 14.85, 0.11, '32', { fondo: BR, tinta: 0x5f9a2e });

  // ---------- LEFT TERRACE with red canopy ----------
  caja(L, 6.7, Y4, Y4 + 0.45, F, 0.45, 'ladrillo', BR2);
  caja(L, 0.35, Y4, Y4 + 0.45, 0.45, 5.5, 'ladrillo', BR2);
  techo(0.35, 6.7, 0.45, 5.5, Y4 + 0.03, 'concreto', RF);
  for (let i = 0; i < 9; i++) {
    const a = 0.4 + i * 0.69;
    caja(a, a + 0.69, Y4, Y4 + 0.75 + (i * 7 % 4) * 0.1, 0.45, 0.95, 'liso', i % 2 ? G1 : G2);
  }
  cuad([0.4, 16.5, 0.6], [6.7, 16.5, 0.6], [6.7, 18.5, 5.5], [0.4, 18.5, 5.5], 'liso', RED);
  caja(0.4, 6.7, 16.32, 16.5, 0.55, 0.67, 'liso', 0x4c2522);
  for (const x of [0.5, 3.4, 6.5]) caja(x, x + 0.12, Y4, 16.4, 1.0, 1.12, 'metal', DK);
  ventana('frente', 0.8, 6.3, 15.5, 17.6, 5.5, { vidrio: GL, marco: DK, nx: 5 });

  // set-back left volume
  caja(L, 6.7, Y4, 19.6, 5.5, 8, 'ladrillo', BR);
  caja(2.75, 6.7, Y4, 19.6, 8, 17, 'ladrillo', BR);
  caja(6.7, 8.5, Y5, 19.6, 5.5, 17, 'ladrillo', BR);
  caja(L, 8.5, 19.6, 20, 5.5, 5.8, 'ladrillo', BR2);
  caja(L, 0.4, 19.6, 20, 5.8, 8, 'ladrillo', BR2);
  techo(0.4, 8.5, 5.8, 8, 19.63, 'concreto', RF);
  techo(2.75, 8.5, 8, 17, 19.63, 'concreto', RF);
  for (let i = 0; i < 3; i++) caja(0.7, 3.6, 18.65 + i * 0.32, 18.8 + i * 0.32, 5.43, 5.5, 'ladrillo', BR3);
  caja(1.6, 1.8, 19.6, 22.2, 6.5, 6.7, 'metal', 0x35383a);
  caja(5.2, 5.26, 19.6, 23.2, 7, 7.06, 'metal', MT);
  techo(8.5, 11.3, 3.6, 17, Y5 + 0.03, 'concreto', RF);

  // hotel sign
  caja(8.5, 11.3, Y5, 21.9, 3.3, 3.6, 'metal', 0x3a4044);
  aviso('frente', 8.6, 11.2, 19.7, 21.8, 3.28, 'HOTEL Capital', { fondo: 0x2e3b42, tinta: 0xf0f0ea });

  // ---------- SIXTH FLOOR, set back ----------
  caja(11.3, R, Y5, Y6, 3, 17, 'ladrillo', BR);
  const c6 = [[13.1, 14.8], [16.1, 17.7], [20.8, 22.5], [23.8, 25.5]];
  for (let i = 0; i < 4; i++) win('frente', c6[i][0], c6[i][1], fila6[0], fila6[1], 3, i * 2);
  caja(11.2, 27.15, 22.2, 22.38, 2.92, 3, 'ladrillo', BR2);
  caja(11.15, 27.18, 22.75, 23.05, 2.8, 3.1, 'ladrillo', BR2);
  parapeto(11.3, R, 3, 17, Y6, 0.45, BR2);
  // terrace railings
  baranda('frente', 6.9, 27, Y5 + 0.1, 0.25, { alto: 1.1, color: 0x3a3d40, vidrio: 0x3b4650 });
  baranda('der', 0.25, 3, Y5 + 0.05, 27, { alto: 1.1, color: 0xb5babc, vidrio: 0xa9b8bd });
  baranda('izq', 0.25, 3.3, Y5, 6.85, { alto: 1.1, color: 0x3a3d40, vidrio: 0x3b4650 });

  // roof garden
  for (let i = 0; i < 14; i++) {
    const a = 11.6 + i * 0.68;
    caja(a, a + 0.68, Y6, Y6 + 0.75 + (i * 5 % 7) * 0.09, 3.25, 4.1, 'liso', i % 2 ? G1 : G2);
  }
  for (let i = 0; i < 5; i++)
    caja(11.55, 12.3, Y6, Y6 + 0.8 + (i * 3 % 4) * 0.12, 4.1 + i * 0.9, 5 + i * 0.9, 'liso', i % 2 ? G2 : G1);
  caja(23.2, 24.4, Y6, 24.1, 3.3, 4.2, 'liso', G1);
  // taller right-hand parapet block
  caja(22.8, R, Y6, 24, 7, 17, 'ladrillo', BR);
  caja(22.7, 27.16, 23.8, 24.1, 6.9, 17, 'ladrillo', BR2);
  techo(22.9, 27, 7.1, 16.9, 24.12, 'concreto', RF);
  // penthouse and equipment
  caja(13.8, 22.8, Y6, 24.3, 6.5, 15, 'ladrillo', BR);
  caja(13.7, 22.8, 24.2, 24.4, 6.4, 15.1, 'ladrillo', BR2);
  caja(16.3, 20.3, 24.4, 25.4, 7.5, 13, 'ladrillo', BR);
  caja(16.2, 20.4, 25.3, 25.5, 7.4, 13.1, 'ladrillo', BR2);
  ventana('frente', 14.4, 16.2, 23.2, 24.1, 6.5, { vidrio: GL, marco: DK, nx: 2 });
  caja(17.5, 17.57, 25.5, 27, 8, 8.07, 'metal', MT);
  caja(17.25, 17.85, 26.5, 26.56, 8, 8.07, 'metal', MT);
  for (const x of [15, 19.8]) {
    const y = x < 16 ? 24.4 : 25.5;
    caja(x, x + 0.08, y, y + 0.7, 8, 8.08, 'metal', MT);
    caja(x - 0.3, x + 0.38, y + 0.6, y + 1.15, 7.9, 8, 'metal', 0x4a4d50);
  }

  // ---------- CENTRAL LINK (between the lateral notches) ----------
  caja(7.3, 22.7, 0, Y2, 17, 22.7, 'concreto', CR);
  caja(7.3, 22.7, Y2, Y6, 17, 22.7, 'ladrillo', BR);
  techo(7.3, 22.7, 17, 22.7, Y6 + 0.03, 'concreto', RF);
  cuad([22.7, 0, 18.3], [26.85, 0, 22.7], [26.85, Y2, 22.7], [22.7, Y2, 18.3], 'concreto', CR);
  cuad([22.7, Y2, 18.3], [26.85, Y2, 22.7], [26.85, Y6, 22.7], [22.7, Y6, 18.3], 'ladrillo', BR);
  cuad([22.7, Y6, 18.3], [26.85, Y6, 22.7], [22.7, Y6, 22.7], [22.7, Y6, 20.5], 'concreto', RF);
  cuad([7.3, 0, 17.7], [2.8, 0, 22.1], [2.8, Y2, 22.1], [7.3, Y2, 17.7], 'concreto', CR);
  cuad([7.3, Y2, 17.7], [2.8, Y2, 22.1], [2.8, Y6, 22.1], [7.3, Y6, 17.7], 'ladrillo', BR);
  cuad([7.3, Y6, 17.7], [2.8, Y6, 22.1], [7.3, Y6, 22.1], [7.3, Y6, 19.9], 'concreto', RF);

  // ---------- REAR BLOCK ----------
  caja(2.8, 7.3, 0, Y2, 22.1, 22.7, 'concreto', CR);
  caja(2.8, 7.3, Y2, Y6, 22.1, 22.7, 'ladrillo', BR);
  caja(2.8, RB, 0, Y2, 22.7, 30.45, 'concreto', CR);
  caja(2.8, RB, Y2, Y6, 22.7, 30.45, 'ladrillo', BR);
  caja(0.2, RB, 0, Y2, 30.45, 38.7, 'concreto', CR);
  caja(0.2, RB, Y2, Y6, 30.45, 38.7, 'ladrillo', BR);
  parapeto(2.8, RB, 22.7, 30.45, Y6, 0.45, BR2);
  parapeto(0.2, RB, 30.45, 38.7, Y6, 0.45, BR2);
  caja(10, 17, Y6, 25, 25, 29.5, 'ladrillo', BR2);
  caja(RB, 26.96, 10.95, 11.3, 22.8, 38.7, 'ladrillo', BR3);
  caja(0.2, RB, 10.95, 11.3, 38.7, 38.76, 'ladrillo', BR3);
  caja(RB, 26.96, 4.82, Y2, 22.8, 38.7, 'concreto', CR2);

  // ---------- SIDE AND REAR WINDOWS ----------
  const todas = [filas[0], filas[1], filas[2], fila5, fila6];
  const zd = [1.3, 4.2, 7.3, 10.2, 13.3];
  const zr = [23.9, 26.8, 29.9, 32.8, 35.9];
  for (let j = 0; j < 5; j++) {
    const y0 = todas[j][0], y1 = todas[j][1];
    for (let i = 0; i < 5; i++) {
      if (j < 4 || i > 0) win('der', zd[i], zd[i] + 1.6, y0, y1, R, i + j * 2);
      win('der', zr[i], zr[i] + 1.6, y0, y1, RB, i * 2 + j);
    }
    if (j < 3) {
      win('izq', 1.6, 3.3, y0, y1, L, j);
      win('izq', 4.9, 6.6, y0, y1, L, j + 1);
    }
    if (j < 4) {
      win('izq', 9.6, 11.3, y0, y1, 2.75, j);
      win('izq', 13.1, 14.8, y0, y1, 2.75, j + 2);
    }
    win('izq', 24, 25.7, y0, y1, 2.8, j);
    win('izq', 27.4, 29.1, y0, y1, 2.8, j + 1);
    win('izq', 32, 33.7, y0, y1, 0.2, j + 2);
    win('izq', 35.4, 37.1, y0, y1, 0.2, j);
    for (let i = 0; i < 3; i++) {
      const a = 2.4 + i * 8.6;
      win('fondo', a, a + 1.8, y0, y1, 38.7, i + j);
      win('fondo', a + 3.2, a + 5, y0, y1, 38.7, i + j + 1);
    }
  }
  // rear block ground-floor openings
  for (let i = 0; i < 4; i++)
    ventana('der', 23.6 + i * 3.8, 26.4 + i * 3.8, 0.2, 3.4, RB, { vidrio: 0x20282e, marco: DK, grosor: 0.1, nx: 2 });
  for (let i = 0; i < 5; i++)
    ventana('fondo', 1.6 + i * 5, 5 + i * 5, 0.2, 3.4, 38.7, { vidrio: 0x20282e, marco: DK, grosor: 0.1, nx: 2 });
}

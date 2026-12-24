export const medidas = { ancho: 9.0, fondo: 24.1, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e1d8, BEIGE = 0xbdb09a, BEIGE2 = 0xb5a892, MURO = 0xd9d6cd;
  const MARCO = 0xeeeeea, VID = 0x9ba3a6, OSC = 0x4a4741, CUB = 0x8b8a85;
  const S = 2.45, T = 5.1, R = 1.1;

  // ---------- main volumes ----------
  caja(0, 9, 0, S, R, 13.3, 'liso', MURO);
  caja(0, 9, S, T, 0, 13.3, 'liso', BLANCO);
  caja(4.5, 9, 0, T, 13.3, 18.1, 'liso', MURO);
  caja(0.05, 9, 0, T, 18.1, 24.1, 'liso', MURO);
  // soffit of the overhanging upper floor
  cuad([0, S - 0.01, 0], [9, S - 0.01, 0], [9, S - 0.01, R], [0, S - 0.01, R], 'liso', 0xcfcabd);
  // side walls of the recessed ground floor
  caja(0, 0.15, 0, S, 0.05, R, 'liso', MURO);
  caja(8.85, 9, 0, S, 0.05, R, 'liso', MURO);

  // ---------- upper facade: beige panels between white strips ----------
  function paneles(a0, a1, y0, y1, nx, ny){
    const g = 0.045;
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      caja(a0 + i * w + g, a0 + (i + 1) * w - g, y0 + j * h + g, y0 + (j + 1) * h - g,
        -0.025, 0.01, 'concreto', (i + j) % 3 === 0 ? BEIGE2 : BEIGE);
    }
  }
  const Y0 = 2.5, YP = 3.66, Y1 = 4.9;
  paneles(0.04, 0.9, Y0, Y1, 1, 4);
  paneles(1.0, 3.45, Y0, YP, 4, 2);
  paneles(3.55, 5.5, Y0, Y1, 2, 4);
  paneles(5.6, 8.05, Y0, YP, 4, 2);
  paneles(8.12, 8.96, Y0, Y1, 1, 4);
  // thin vertical ribs separating the bays
  for (const x of [0.95, 3.5, 5.55, 8.085]) {
    caja(x - 0.035, x + 0.035, S, 4.93, -0.05, 0.01, 'liso', BLANCO);
  }
  caja(0, 9, S, S + 0.06, -0.05, 0.01, 'liso', BLANCO);

  // ---------- upper windows ----------
  function ventanal(x){
    const y0 = 3.74, y1 = 4.86, yt = 4.55;
    const a = x + 0.03, b = x + 0.52, c = x + 1.87, d = x + 2.42;
    const o = { vidrio: VID, marco: MARCO, grosor: 0.055, saliente: 0.05 };
    ventana('frente', a, b, y0, yt, 0, o);
    ventana('frente', a, b, yt, y1, 0, o);
    ventana('frente', b, c, y0, y1, 0, { vidrio: 0xaab0b1, marco: MARCO, grosor: 0.06, saliente: 0.05 });
    ventana('frente', c, d, y0, yt, 0, o);
    ventana('frente', c, d, yt, y1, 0, o);
    caja(x, x + 2.45, y0 - 0.06, y0, -0.1, 0.01, 'liso', BLANCO);
  }
  ventanal(1.0);
  ventanal(5.6);

  // small floodlight on the middle bay
  caja(5.0, 5.08, 3.68, 3.76, -0.14, 0, 'metal', 0xd8d8d4);
  caja(4.94, 5.14, 3.62, 3.74, -0.24, -0.12, 'metal', 0xe6e6e2);
  // meter box and cable at the right end
  caja(8.72, 8.9, 2.62, 2.84, -0.1, 0, 'liso', 0xdcdad4);
  caja(8.8, 8.82, 2.84, 4.93, -0.05, 0, 'liso', 0x4c4a46);

  // ---------- fascia / parapet ----------
  caja(0, 9, 4.93, 5.3, -0.16, 0.2, 'concreto', 0xb7ab96);
  caja(0, 9, 5.3, 5.35, -0.2, 0.24, 'concreto', 0x5d5950);
  cuad([0, 4.925, -0.16], [9, 4.925, -0.16], [9, 4.925, 0], [0, 4.925, 0], 'liso', 0x8f8778);
  for (let i = 0; i < 9; i++) {
    const x = 0.45 + i * 1.0;
    caja(x, x + 0.07, 4.93, 5.3, -0.18, -0.15, 'liso', 0xd8d4c9);
  }
  // rain stains below the coping
  for (let i = 0; i < 9; i++) {
    const x = 0.56 + i * 1.0, w = 0.35 + (i * 7 % 5) * 0.09;
    if (x + w < 9) pano('frente', x, x + w, 5.22, 5.3, -0.168, 'concreto', 0x787164);
  }

  // ---------- ground floor ----------
  // living room window, left
  caja(0.15, 3.3, 0, 0.65, R - 0.06, R, 'concreto', BEIGE);
  ventana('frente', 0.35, 3.1, 0.7, 1.95, R, { vidrio: 0x70797c, marco: MARCO, nx: 5, ny: 1 });
  ventana('frente', 0.35, 3.1, 1.95, 2.35, R, { vidrio: 0x70797c, marco: MARCO, nx: 5, ny: 1 });
  for (let i = 0; i < 18; i++) {
    const x = 0.45 + i * 0.15;
    caja(x, x + 0.02, 0.7, 2.35, R - 0.09, R - 0.04, 'metal', 0xe2e2de);
  }
  // entrance door with glazed slots
  caja(3.45, 4.5, 0, 0.12, R - 0.3, R, 'concreto', 0x9b958a);
  caja(3.5, 4.45, 0.12, 2.08, R - 0.06, R, 'metal', 0xe6e5e0);
  for (let i = 0; i < 4; i++) {
    const x = 3.61 + i * 0.2;
    pano('frente', x, x + 0.11, 0.95, 1.95, R - 0.07, 'vidrio', 0x59605f);
  }
  caja(4.32, 4.36, 0.95, 1.15, R - 0.12, R - 0.05, 'metal', 0x55534e);
  ventana('frente', 3.5, 4.45, 2.1, 2.38, R, { vidrio: 0x5d6362, marco: MARCO, grosor: 0.05, ny: 2 });
  // beige pier between door and garage
  caja(4.55, 5.15, 0, S, 0.2, R, 'concreto', BEIGE);
  aviso('frente', 4.67, 5.03, 2.12, 2.27, 0.18, '114-30', { fondo: 0x1f5a3c, tinta: 0xffffff });

  // garage door, white folding panels with louvred transom
  caja(5.25, 8.4, 0, 2.05, R - 0.05, R, 'metal', 0xe3e2dd);
  for (let i = 0; i <= 14; i++) {
    const x = 5.25 + i * 0.2225;
    const w = i % 7 === 0 ? 0.035 : 0.018;
    caja(Math.max(5.25, x - w), Math.min(8.4, x + w), 0.05, 2.03, R - 0.08, R - 0.04, 'metal', 0xf0efeb);
  }
  for (let i = 0; i < 14; i++) {
    const x = 5.25 + i * 0.2225;
    pano('frente', x + 0.06, x + 0.165, 1.35, 1.9, R - 0.06, 'vidrio', 0x6d7473);
  }
  pano('frente', 5.25, 8.4, 2.05, 2.4, R - 0.01, 'liso', OSC);
  for (let i = 0; i < 4; i++) {
    const y = 2.06 + i * 0.1;
    caja(5.25, 8.4, y, y + 0.045, R - 0.07, R, 'metal', 0xdedcd4);
  }
  for (const x of [5.25, 6.28, 7.32, 8.35]) {
    caja(x, x + 0.05, 2.05, 2.41, R - 0.08, R, 'metal', 0xe8e7e2);
  }
  caja(8.45, 8.85, 0, S, R - 0.05, R, 'concreto', BEIGE);

  // ---------- roofs ----------
  techo(0.12, 8.88, 0.24, 13.2, T + 0.02, 'concreto', CUB);
  techo(4.6, 8.88, 13.2, 18.2, T + 0.02, 'concreto', CUB);
  techo(0.15, 8.88, 18.2, 24.0, T + 0.02, 'concreto', CUB);
  // low party-wall and courtyard parapets
  const PC = 0xc9c5ba;
  caja(0, 0.14, T, 5.3, 0.24, 13.3, 'concreto', PC);
  caja(8.86, 9, T, 5.3, 0.24, 24.1, 'concreto', PC);
  caja(0.14, 4.5, T, 5.3, 13.16, 13.3, 'concreto', PC);
  caja(4.5, 4.64, T, 5.3, 13.16, 18.1, 'concreto', PC);
  caja(0.05, 4.64, T, 5.3, 18.1, 18.24, 'concreto', PC);
  caja(0.05, 0.19, T, 5.3, 18.24, 24.1, 'concreto', PC);
  caja(0.19, 8.86, T, 5.3, 23.96, 24.1, 'concreto', PC);
  // corrugated roofing ribs
  for (let i = 0; i < 16; i++) {
    const x = 0.5 + i * 0.53;
    caja(x, x + 0.06, T, T + 0.06, 0.3, 7.9, 'concreto', 0x7d7c77);
  }

  // rooftop service room, set back
  caja(2.6, 8.4, T, 6.8, 8, 12.6, 'liso', 0xd2d0ca);
  caja(2.5, 8.5, 6.8, 6.92, 7.9, 12.7, 'concreto', 0x99968e);
  ventana('frente', 5.9, 7.5, 5.8, 6.5, 8, { vidrio: 0x7d878b, marco: MARCO, nx: 3 });
  caja(3.4, 4.2, T, 6.55, 7.95, 8, 'metal', 0xb9b8b2);
  ventana('fondo', 4.2, 6.0, 5.8, 6.5, 12.6, { vidrio: 0x7d878b, marco: MARCO, nx: 3 });

  // black water tank, wider at the top
  const cx = 3.6, cz = 11.4, N = 8;
  const anillo = (r, y) => {
    const q = [];
    for (let i = 0; i < N; i++) {
      const t = (i + 0.5) * Math.PI * 2 / N;
      q.push([cx + r * Math.cos(t), y, cz + r * Math.sin(t)]);
    }
    return q;
  };
  const r0 = anillo(0.46, 6.92), r1 = anillo(0.62, 7.95), r2 = anillo(0.68, 7.95), r3 = anillo(0.6, 8.12);
  for (let i = 0; i < N; i++) {
    const k = (i + 1) % N;
    cuad(r0[i], r0[k], r1[k], r1[i], 'liso', 0x24262a);
    cuad(r1[i], r1[k], r2[k], r2[i], 'liso', 0x1d1f22);
    cuad(r2[i], r2[k], r3[k], r3[i], 'liso', 0x2c2e32);
  }
  cuad(r3[0], r3[1], r3[2], r3[3], 'liso', 0x2c2e32);
  cuad(r3[0], r3[3], r3[4], r3[7], 'liso', 0x2c2e32);
  cuad(r3[4], r3[5], r3[6], r3[7], 'liso', 0x2c2e32);

  // ---------- courtyard faces ----------
  const op = { vidrio: 0x87908f, marco: MARCO, nx: 3 };
  ventana('fondo', 0.8, 3.6, 3.5, 4.7, 13.3, op);
  ventana('fondo', 0.8, 3.6, 0.3, 2.2, 13.3, op);
  ventana('izq', 14.2, 17.2, 3.5, 4.7, 4.5, op);
  ventana('izq', 14.2, 17.2, 0.9, 2.2, 4.5, op);
  ventana('frente', 0.9, 3.6, 3.5, 4.7, 18.1, op);
  ventana('frente', 0.9, 3.6, 0.9, 2.2, 18.1, op);

  // ---------- back facade (inferred), kept inside the lot ----------
  const zb = 24.03;
  for (const x of [0.9, 5.4]) {
    pano('fondo', x, x + 2.6, 3.5, 4.7, 24.105, 'vidrio', 0x87908f);
    pano('fondo', x, x + 2.6, 0.9, 2.2, 24.105, 'vidrio', 0x87908f);
    for (const y of [0.9, 3.5]) {
      const h = y < 1 ? 1.3 : 1.2;
      for (let i = 0; i < 4; i++) {
        const a = x + i * 0.85;
        pano('fondo', a, a + 0.05, y, y + h, 24.115, 'liso', MARCO);
      }
      pano('fondo', x, x + 2.6, y - 0.06, y, 24.115, 'liso', MARCO);
      pano('fondo', x, x + 2.6, y + h, y + h + 0.06, 24.115, 'liso', MARCO);
    }
  }
  pano('fondo', 3.95, 4.85, 0, 2.1, 24.105, 'metal', 0xb9b8b2);
}

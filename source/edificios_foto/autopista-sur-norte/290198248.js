export const medidas = { ancho: 21, fondo: 26.1, alto: 32.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc4c2bc, FASCIA = 0xcbc9c4, OSCURO = 0x56575a, GRIS = 0x98999a, GRIS2 = 0x86888a;
  const NEGRO = 0x1d1f22, METAL = 0xaab2b7, JUNTA = 0x3b3c3f, JUNTA2 = 0x7b7d7e;
  const yT = 4.5, yB = 7.7, hP = 3.3, N = 7, yG = yB + N * hP; // yG = 30.8
  const yR = 31.0;

  // box attached to a wall plane, projecting outward by s
  const barra = (cara, a0, a1, y0, y1, p, s, mat, col) => {
    const e = 0.03;
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + e, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - e, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + e, y0, y1, a0, a1, mat, col);
    else caja(p - e, p + s, y0, y1, a0, a1, mat, col);
  };
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  const cortina = (cara, a0, a1, y0, y1, p, nx, ny, tonos, colH, sH) => {
    const q = fuera(cara, p, 0.02);
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1, i, j) => {
      pano(cara, b0, b1, c0, c1, q, 'vidrio', tonos[(i * 3 + j * 5 + ((i * j) % 3)) % tonos.length]);
    }, { margenX: 0, margenY: 0 });
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      barra(cara, a0, a1, Math.max(y0, y - 0.03), Math.min(y1, y + 0.03), p, sH, 'metal', colH);
    }
    for (let i = 0; i <= nx; i++) {
      const a = a0 + (a1 - a0) * i / nx;
      barra(cara, Math.max(a0, a - 0.02), Math.min(a1, a + 0.02), y0, y1, p, 0.04, 'metal', 0x4a5258);
    }
  };

  // ---------- GROUND FLOOR ----------
  caja(0.2, 20.2, 0, 3.3, 1.3, 26.0, 'liso', BLANCO);
  const muros = [[0.2, 0.7], [6.2, 8.1], [11.2, 11.5], [14.1, 15.1], [19.7, 20.2]];
  for (const m of muros) caja(m[0], m[1], 0, 3.0, 1.0, 1.32, 'liso', BLANCO);
  caja(0.2, 20.2, 3.0, 3.32, 1.0, 1.32, 'liso', BLANCO);
  pano('frente', 7.45, 7.48, 0, 3.0, 0.99, 'liso', 0x8f8e8a);
  pano('frente', 14.6, 14.63, 0, 3.0, 0.99, 'liso', 0x8f8e8a);

  // slatted black gates
  const porton = (a0, a1, postes) => {
    pano('frente', a0, a1, 0, 3.0, 1.28, 'metal', 0x0f1012);
    for (let k = 0; k < 22; k++) {
      const y = 0.12 + k * 0.13;
      caja(a0, a1, y, y + 0.075, 1.2, 1.3, 'metal', 0x2a2c30);
    }
    for (const x of postes) caja(x - 0.05, x + 0.05, 0, 3.0, 1.14, 1.31, 'metal', NEGRO);
    caja(a0, a1, 2.92, 3.0, 1.14, 1.31, 'metal', NEGRO);
    caja(a0, a1, 0, 0.1, 1.14, 1.31, 'metal', NEGRO);
  };
  porton(0.7, 6.2, [0.75, 2.7, 4.6, 4.85, 6.15]);
  porton(15.1, 19.7, [15.15, 17.4, 19.65]);

  // shop window with the Almagrano poster
  ventana('frente', 8.1, 11.2, 0.05, 3.0, 1.3, { vidrio: 0x59615f, marco: 0x9a9d9c, nx: 3, ny: 1, grosor: 0.05 });
  caja(8.75, 11.1, 0.15, 2.35, 1.2, 1.31, 'liso', 0xe9e9e8);
  aviso('frente', 8.85, 10.0, 1.6, 2.0, 1.18, 'almagrano', { fondo: 0xe9e9e8, tinta: 0xc8322b });
  aviso('frente', 8.85, 9.95, 0.95, 1.35, 1.18, 'Llevamos su negocio al siguiente nivel', { fondo: 0xe9e9e8, tinta: 0x333333 });
  aviso('frente', 10.5, 11.05, 0.45, 0.8, 1.18, '4PL', { fondo: 0xe9e9e8, tinta: 0x222222 });
  const NAR = 0xd9573a;
  cuad([10.0, 1.3, 1.18], [10.35, 1.1, 1.18], [10.5, 1.45, 1.18], [10.25, 1.7, 1.18], 'liso', NAR);
  cuad([10.55, 1.5, 1.18], [11.0, 1.35, 1.18], [11.05, 1.9, 1.18], [10.6, 1.95, 1.18], 'liso', NAR);
  cuad([9.95, 0.3, 1.18], [10.4, 0.25, 1.18], [10.3, 0.75, 1.18], [10.0, 0.85, 1.18], 'liso', NAR);

  // Servi entrance: green and yellow glass
  ventana('frente', 11.5, 14.1, 0.05, 3.0, 1.3, { vidrio: 0x3f6a2c, marco: 0x8c8f80, nx: 3, ny: 1, grosor: 0.05 });
  pano('frente', 11.56, 12.3, 0.12, 2.94, 1.27, 'vidrio', 0x8a8430);
  cuad([12.4, 0.12, 1.265], [13.0, 0.12, 1.265], [14.0, 2.7, 1.265], [13.45, 2.9, 1.265], 'vidrio', 0x2f8a3c);
  aviso('frente', 11.65, 12.2, 2.1, 2.4, 1.24, 'Servi', { fondo: 0x2b8a3a, tinta: 0xffffff });
  caja(12.36, 12.4, 0.9, 1.7, 1.18, 1.3, 'metal', 0xc9b45a);

  // red downpipe
  caja(0.36, 0.47, 0, 3.3, 0.88, 1.01, 'metal', 0x9c3a2c);

  // ---------- PODIUM SLAB AND TERRACE ----------
  caja(0, 21, 3.3, yT, 0, 26.0, 'liso', FASCIA);
  caja(0, 21, yT - 0.13, yT + 0.05, -0.06, 0.2, 'metal', 0x4b4a48);
  caja(0, 0.2, yT - 0.05, yT + 0.05, 0.2, 26.0, 'metal', 0x4b4a48);
  caja(20.8, 21, yT - 0.05, yT + 0.05, 0.2, 26.0, 'metal', 0x4b4a48);
  techo(0.2, 20.8, 0.2, 26.0, yT + 0.015, 'concreto', 0x8d8b86);
  baranda('frente', 0.1, 20.9, yT + 0.05, 0.12, { alto: 1.1, color: 0xa9b0b1, vidrio: 0xa9bcbc, cada: 1.6 });
  baranda('izq', 0.12, 19.9, yT + 0.05, 0.12, { alto: 1.1, color: 0xa9b0b1, vidrio: 0xa9bcbc, cada: 1.6 });
  baranda('der', 0.12, 19.9, yT + 0.05, 20.88, { alto: 1.1, color: 0xa9b0b1, vidrio: 0xa9bcbc, cada: 1.6 });

  // Servi sign on the fascia
  caja(11.5, 14.3, 3.35, 4.3, -0.16, 0.02, 'metal', 0x2c7a30);
  aviso('frente', 12.5, 14.25, 3.4, 4.25, -0.18, 'Servi', { fondo: 0x2f8d35, tinta: 0xffffff });
  pano('frente', 11.5, 12.5, 3.35, 4.3, -0.17, 'liso', 0x2f8d35);
  cuad([11.75, 3.38, -0.19], [11.93, 3.38, -0.19], [11.75, 4.27, -0.19], [11.53, 4.27, -0.19], 'liso', 0xf0d838);
  cuad([11.75, 3.38, -0.19], [11.93, 3.38, -0.19], [12.38, 4.27, -0.19], [12.14, 4.27, -0.19], 'liso', 0xf0d838);

  // ---------- SECOND FLOOR (recessed) ----------
  caja(4.2, 16.6, yT, yB, 3.2, 20, 'liso', 0xaaa9a5);
  ventana('frente', 6.3, 14.5, 4.85, 7.45, 3.2, { vidrio: 0x4b5a63, marco: 0xdcdedd, nx: 4, ny: 1, grosor: 0.09, saliente: 0.08 });
  caja(6.3, 14.5, 6.2, 6.32, 3.1, 3.22, 'metal', 0xdcdedd);
  caja(6.3, 14.5, 5.55, 5.63, 3.12, 3.22, 'metal', 0xdcdedd);
  for (const x of [5.3, 15.5]) pano('frente', x, x + 0.025, yT, yB, 3.19, 'liso', 0x85857f);
  ventana('izq', 6.6, 12.4, 5.0, 7.3, 4.2, { vidrio: 0x46525a, marco: 0xd0d3d3, nx: 4, ny: 2 });

  // ---------- MAIN TOWER VOLUMES ----------
  caja(3.0, 10.5, yB, yR, 4.2, 14, 'liso', OSCURO);        // dark panelled left body
  caja(3.8, 10.5, yT, yR, 14, 20, 'liso', 0x606468);       // recessed left link
  caja(10.5, 17.4, yT, yR, 4.2, 20, 'liso', GRIS);         // light grey right body
  caja(2.0, 19.4, yT, 30.6, 20, 25.9, 'liso', GRIS2);      // rear volume

  // ---------- GLASS BOX ----------
  const gx0 = 4.9, gx1 = 16.1, gz = 2.0;
  caja(gx0, gx1, yB, yG, gz, 4.25, 'liso', 0x39434a);
  const azules = [0x5d6f7e, 0x667988, 0x566877, 0x6f8290, 0x607381];
  cortina('frente', gx0, gx1, yB, yG, gz, 7, N * 3, azules, 0xb9c2c7, 0.09);
  cortina('izq', gz, 3.5, yB, yG, gx0, 1, N * 3, [0x5b6a74, 0x4f5d67], 0x7d868b, 0.12);
  cortina('der', gz, 3.5, yB, yG, gx1, 1, N * 3, [0x5b6a74, 0x4f5d67], 0x7d868b, 0.12);
  // dark slot with ledges between glass box and side bodies
  for (let j = 0; j <= N * 3; j++) {
    const y = Math.min(yG - 0.06, yB + j * hP / 3);
    barra('izq', 3.5, 4.2, y, y + 0.05, gx0, 0.12, 'metal', 0x5a6166);
    barra('der', 3.5, 4.2, y, y + 0.05, gx1, 0.12, 'metal', 0x5a6166);
  }
  // corner profiles and lower edge
  caja(gx0 - 0.05, gx0 + 0.05, yB, 32.1, gz - 0.1, gz + 0.05, 'metal', METAL);
  caja(gx1 - 0.05, gx1 + 0.05, yB, 32.1, gz - 0.1, gz + 0.05, 'metal', METAL);
  caja(gx0, gx1, yB - 0.08, yB + 0.06, gz - 0.1, 3.3, 'metal', 0x4a4f53);

  // translucent crown
  const CORONA = 0xc6d3d6;
  caja(gx0, gx1, yG, 32.1, gz, gz + 0.06, 'vidrio', CORONA);
  caja(gx0, gx0 + 0.06, yG, 32.1, gz + 0.06, 4.3, 'vidrio', CORONA);
  caja(gx1 - 0.06, gx1, yG, 32.1, gz + 0.06, 4.3, 'vidrio', CORONA);
  caja(gx0 - 0.05, gx1 + 0.05, 32.1, 32.2, gz - 0.1, gz + 0.1, 'metal', 0x747c81);
  caja(gx0 - 0.05, gx0 + 0.1, 32.1, 32.2, gz + 0.1, 4.35, 'metal', 0x747c81);
  caja(gx1 - 0.1, gx1 + 0.05, 32.1, 32.2, gz + 0.1, 4.35, 'metal', 0x747c81);
  for (let i = 1; i < 7; i++) {
    const x = gx0 + i * 1.6;
    caja(x - 0.03, x + 0.03, yG, 32.12, gz - 0.05, gz + 0.12, 'metal', 0x8e979b);
  }
  techo(gx0 + 0.06, gx1 - 0.06, gz + 0.06, 4.2, yG + 0.02, 'concreto', 0x85847f);

  // ---------- SIDE AND REAR FACADES, FLOOR BY FLOOR ----------
  for (let f = 0; f < N; f++) {
    const y = yB + f * hP;
    // left dark body: one large opening per floor
    pano('izq', 6.45, 12.55, y + 0.75, y + 2.75, 2.985, 'liso', 0x25272a);
    ventana('izq', 6.6, 12.4, y + 0.85, y + 2.65, 2.98, { vidrio: 0x8a9aa3, marco: 0xc9cdce, nx: 4, ny: 1, grosor: 0.06, saliente: 0.05 });
    barra('izq', 6.6, 12.4, y + 1.28, y + 1.34, 2.98, 0.05, 'metal', 0xc9cdce);
    // panel joints
    pano('izq', 4.2, 14, y + 0.02, y + 0.05, 2.985, 'liso', JUNTA);
    pano('frente', 3.0, 4.9, y + 0.02, y + 0.05, 4.185, 'liso', JUNTA);
    pano('frente', 16.1, 17.4, y + 0.02, y + 0.05, 4.185, 'liso', JUNTA2);
    for (let k = 0; k < 2; k++) {
      const yy = y + 0.02 + k * hP / 2;
      pano('der', 4.2, 6.2, yy, yy + 0.03, 17.415, 'liso', JUNTA2);
      pano('der', 11.2, 20, yy, yy + 0.03, 17.415, 'liso', JUNTA2);
    }
    pano('der', 20, 25.9, y + 0.02, y + 0.05, 19.415, 'liso', 0x6d6f70);
    pano('izq', 20, 25.9, y + 0.02, y + 0.05, 1.985, 'liso', 0x6d6f70);
    // rear volume: slit windows right, wider windows left
    if (f < N) ventana('der', 21.1, 24.6, y + 1.55, y + 2.15, 19.4, { vidrio: 0x4d585f, marco: 0xc4c7c7, nx: 3, ny: 1, grosor: 0.06 });
    ventana('izq', 21.2, 24.7, y + 0.85, y + 2.5, 2.0, { vidrio: 0x8797a0, marco: 0xc9cdce, nx: 3, ny: 1 });
  }
  // second-storey windows of rear volume
  ventana('izq', 21.2, 24.7, 5.2, 7.0, 2.0, { vidrio: 0x8797a0, marco: 0xc9cdce, nx: 3, ny: 1 });
  // vertical panel joints
  for (const z of [6.4, 12.6]) pano('izq', z, z + 0.03, yB, yR, 2.98, 'liso', JUNTA);
  for (const z of [13.4, 15.6, 17.8]) pano('der', z, z + 0.03, yT, yR, 17.42, 'liso', JUNTA2);

  // recessed curtain wall on the left link
  cortina('izq', 14.1, 19.95, yB, yG, 3.8, 4, N * 3, [0x7d8e99, 0x8898a2, 0x70818c], 0xb4bcc0, 0.06);
  ventana('izq', 14.4, 19.6, 5.0, 7.3, 3.8, { vidrio: 0x5a6870, marco: 0xc9cdce, nx: 4, ny: 2 });
  // glazed strip on the right body
  cortina('der', 6.2, 11.2, yB, yG, 17.4, 4, N * 3, [0x8c9ba5, 0x9aa8b0, 0x81919c], 0xb9c1c5, 0.06);
  ventana('der', 6.2, 11.2, 4.9, 7.45, 17.4, { vidrio: 0x424d55, marco: 0xd6d9d9, nx: 4, ny: 2 });

  // back facade (inferred)
  rejilla(3.2, 18.2, yT, yG - 0.4, 4, N + 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 1.0, y0 + 2.5, 25.9, { vidrio: 0x71818b, marco: 0xbfc3c4, nx: 3, ny: 1 });
  }, { margenX: 0, margenY: 0 });

  // ---------- ROOF ----------
  techo(3.0, 10.5, 4.2, 14, yR + 0.01, 'concreto', 0x84837e);
  techo(3.8, 10.5, 14, 20, yR + 0.01, 'concreto', 0x84837e);
  techo(10.5, 17.4, 4.2, 20, yR + 0.01, 'concreto', 0x84837e);
  techo(2.0, 19.4, 20, 25.9, 30.61, 'concreto', 0x84837e);
  // parapets
  caja(3.0, 3.2, yR, 31.35, 4.2, 14, 'liso', OSCURO);
  caja(3.0, gx0, yR, 31.35, 4.2, 4.4, 'liso', OSCURO);
  caja(3.2, 4.0, yR, 31.35, 13.8, 14, 'liso', OSCURO);
  caja(3.8, 4.0, yR, 31.35, 14, 20, 'liso', 0x606468);
  caja(17.2, 17.4, yR, 31.35, 4.2, 20, 'liso', GRIS);
  caja(gx1, 17.2, yR, 31.35, 4.2, 4.4, 'liso', GRIS);
  caja(4.0, 17.2, yR, 31.35, 19.8, 20, 'liso', GRIS);
  caja(2.0, 2.2, 30.6, 31.0, 20, 25.9, 'liso', GRIS2);
  caja(19.2, 19.4, 30.6, 31.0, 20, 25.9, 'liso', GRIS2);
  caja(2.2, 19.2, 30.6, 31.0, 25.7, 25.9, 'liso', GRIS2);
  // low plant room and equipment
  caja(8.2, 12.8, yR, 32.0, 13.5, 18.5, 'concreto', 0x8f8f8c);
  caja(5.6, 7.2, yR, 31.9, 9.5, 11, 'metal', 0x9ea3a5);
  caja(13.8, 15.4, yR, 31.9, 9.5, 11, 'metal', 0x9ea3a5);
}

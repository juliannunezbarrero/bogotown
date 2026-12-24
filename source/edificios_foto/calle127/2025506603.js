export const medidas = { ancho: 56.3, fondo: 48, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xbab5aa, PIEDRA2 = 0xb0aa9e, JUNTA = 0x8d887e, MARRON = 0x6b5445;
  const OSC = 0x24272a, VID = 0x4b565c, BLANCO = 0xe4e4e0, GRIS = 0x9a9b99, SUELO = 0x85847f;
  const S = 3.7, H = 15.8, R = 15.2;

  // horizontal face seen from below
  const sof = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);
  // projecting block on a facade, with underside
  const bx = (cara, a0, a1, y0, y1, p, d, m, c) => {
    if (cara === 'frente') { caja(a0, a1, y0, y1, p - d, p, m, c); sof(a0, a1, p - d, p, y0, m, c); }
    else { caja(p, p + d, y0, y1, a0, a1, m, c); sof(p, p + d, a0, a1, y0, m, c); }
  };
  const marcoCaja = (cara, a0, a1, y0, y1, p, d, g) => {
    bx(cara, a0, a0 + g, y0, y1, p, d, 'liso', MARRON);
    bx(cara, a1 - g, a1, y0, y1, p, d, 'liso', MARRON);
    bx(cara, a0 + g, a1 - g, y0, y0 + g, p, d, 'liso', MARRON);
    bx(cara, a0 + g, a1 - g, y1 - g, y1, p, d, 'liso', MARRON);
  };
  const juntas = (cara, a0, a1, y0, y1, p, da, dy) => {
    const ny = Math.round((y1 - y0) / dy), na = Math.round((a1 - a0) / da);
    for (let i = 1; i < ny; i++) {
      const y = y0 + (y1 - y0) * i / ny;
      pano(cara, a0, a1, y - 0.014, y + 0.014, p, 'liso', JUNTA);
    }
    for (let i = 1; i < na; i++) {
      const a = a0 + (a1 - a0) * i / na;
      pano(cara, a - 0.012, a + 0.012, y0, y1, p, 'liso', JUNTA);
    }
  };
  // volume with parapet and sunken roof
  const volumen = (x0, x1, y0, y1, z0, z1, c) => {
    const t = 0.25, r = y1 - 0.6;
    caja(x0, x1, y0, r, z0, z1, 'concreto', c);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', SUELO);
    caja(x0, x1, r, y1, z0, z0 + t, 'concreto', c);
    caja(x0, x1, r, y1, z1 - t, z1, 'concreto', c);
    caja(x0, x0 + t, r, y1, z0 + t, z1 - t, 'concreto', c);
    caja(x1 - t, x1, r, y1, z0 + t, z1 - t, 'concreto', c);
  };

  // ---------- MASSING ----------
  volumen(0, 52, S, H, 0, 14.7, PIEDRA);
  volumen(52, 55.3, S, H, 0.6, 14.7, PIEDRA);
  caja(0, 53.6, 0, S, 2, 14.7, 'concreto', PIEDRA2);
  caja(53.6, 55.3, 0, H + 0.15, -0.15, 0.6, 'concreto', PIEDRA);
  caja(53.6, 55.3, 0, S, 0.6, 2.5, 'concreto', PIEDRA);
  volumen(0, 21.5, 0, 13.6, 14.7, 47.4, 0xc2beb5);
  volumen(21.5, 45, 0, 13.6, 23.3, 42.8, 0xc2beb5);
  volumen(21.5, 49, 0, 14.8, 14.7, 23.3, PIEDRA);
  volumen(45, 55.4, 0, H, 23.3, 36.8, PIEDRA);
  sof(0, 53.6, 0, 2, S - 0.01, 'liso', 0x8f8c86);
  sof(53.6, 55.3, 2.5, 14.7, S - 0.01, 'liso', 0x8f8c86);

  // ---------- MAIN FACADE ----------
  juntas('frente', 0, 52, S, H, -0.02, 1.05, 0.6);
  juntas('frente', 53.6, 55.3, 0, H, -0.17, 0.85, 0.6);

  const N = 12, P = 4.2;
  for (let k = 0; k < N; k++) {
    const a0 = 1.0 + P * k, a1 = a0 + 3.2, g = 0.15;
    const b0 = a0 + g, b1 = a1 - g, m = b0 + (b1 - b0) * 0.7;
    pano('frente', b0, b1, 9.35, 13.85, -0.035, 'liso', 0xb3ab9c);
    marcoCaja('frente', a0, a1, 9.2, 14.0, 0, 0.55, g);
    pano('frente', b0, b1, 13.35, 13.85, -0.05, 'liso', 0x34302d);
    const fila = [[12.15, 13.35], [9.4, 10.5]];
    for (let j = 0; j < 2; j++) {
      const y0 = fila[j][0], y1 = fila[j][1];
      ventana('frente', b0, m, y0, y1, -0.05, { vidrio: VID, marco: 0xc9c9c5, grosor: 0.05 });
      ventana('frente', m, b1, y0, y1, -0.05, { vidrio: 0x3c464c, marco: BLANCO, grosor: 0.08, nx: 2 });
      // blinds drawn in some rooms
      if ((k * 5 + j * 3) % 4 === 0)
        pano('frente', b0 + 0.08, b0 + (m - b0) * 0.55, y0 + 0.07, y1 - 0.07, -0.075, 'liso', 0xb9c0bf);
      if ((k + j * 2) % 5 === 3)
        pano('frente', b0 + 0.08, m - 0.08, y0 + 0.07, y1 - 0.07, -0.075, 'liso', 0xaeb6b5);
    }
    // spandrel panel joints
    pano('frente', b0, b1, 11.05, 11.08, -0.05, 'liso', JUNTA);
    pano('frente', b0, b1, 11.6, 11.63, -0.05, 'liso', JUNTA);
    for (let i = 1; i < 3; i++) {
      const x = b0 + (b1 - b0) * i / 3;
      pano('frente', x - 0.012, x + 0.012, 10.55, 12.1, -0.05, 'liso', JUNTA);
    }
  }

  // Blue curtain wall below the frames
  ventana('frente', 16.2, 24.6, S + 0.05, 8.8, -0.05, { vidrio: 0x47699c, marco: 0x1d2532, grosor: 0.09, saliente: 0.1, nx: 4, ny: 2 });
  // Thin canopy over the central ground floor
  bx('frente', 17.6, 35, 3.5, S, 0, 0.6, 'liso', 0xd2d0ca);

  // Signs
  aviso('frente', 4.7, 9.2, 4.4, 5.4, -0.05, 'Urgencias', { fondo: PIEDRA, tinta: 0xc8232c });
  aviso('frente', 4.75, 7.3, 3.86, 4.34, -0.05, 'Emergency', { fondo: PIEDRA, tinta: 0xc8232c });
  aviso('frente', 36, 41, 4.1, 5.0, -0.05, 'Clínica Reina Sofía', { fondo: PIEDRA, tinta: 0x2c5a92 });

  // Dark louvre strip between facade and corner tower
  pano('frente', 52, 53.6, S, H - 0.1, 0.57, 'liso', OSC);
  for (let i = 0; i < 40; i++) {
    const y = S + 0.1 + i * 0.3;
    caja(52, 53.6, y, y + 0.09, 0.4, 0.6, 'metal', 0x4a4e50);
  }

  // ---------- ARCADE ----------
  caja(0, 0.9, 0, S, 0, 2, 'concreto', PIEDRA);
  for (let k = 1; k <= N; k++) {
    const c = 0.5 + P * k;
    caja(c - 0.4, c + 0.4, 0, S, 0, 2, 'concreto', PIEDRA);
    for (let i = 1; i < 6; i++)
      pano('frente', c - 0.4, c + 0.4, i * 0.62, i * 0.62 + 0.025, -0.02, 'liso', JUNTA);
  }
  const textos = {
    0: 'MI LABOR ES SERVIR',
    2: 'TRAER CORAZONES DE VUELTA A LA VIDA, ES MI MOTOR',
    3: 'CUIDAR TODA VIDA'
  };
  for (let k = 0; k < N; k++) {
    const a0 = 0.9 + P * k, a1 = 0.1 + P * (k + 1), z = 1.97;
    if (k === 1 || k === 7) {
      // glazed entrance
      ventana('frente', a0 + 0.05, a1 - 0.05, 0.05, 2.45, z, { vidrio: 0x6d797b, marco: 0x2b2d2f, grosor: 0.08, nx: 4 });
      ventana('frente', a0 + 0.05, a1 - 0.05, 2.45, 3.0, z, { vidrio: 0x2f3638, marco: 0x2b2d2f, grosor: 0.06, nx: 2 });
      const m = (a0 + a1) / 2;
      pano('frente', m - 0.14, m - 0.1, 0.8, 1.7, z - 0.09, 'metal', 0xd5d8d8);
      pano('frente', m + 0.1, m + 0.14, 0.8, 1.7, z - 0.09, 'metal', 0xd5d8d8);
    } else if (textos[k]) {
      // printed shop window
      ventana('frente', a0 + 0.05, a1 - 0.05, 0.1, 2.95, z, { vidrio: 0x2f3638, marco: 0x1c1e20, grosor: 0.1 });
      pano('frente', a0 + 0.15, a1 - 0.15, 0.3, 2.8, z - 0.08, 'liso', 0xdde3df);
      const izqda = k !== 0;
      const t0 = izqda ? a0 + 0.25 : a0 + 1.9;
      aviso('frente', t0, t0 + 1.25, 1.1, 2.6, z - 0.1, textos[k], { fondo: 0xdde3df, tinta: k === 2 ? 0x4c9a4a : 0x5f9c3c });
      const f = izqda ? a0 + 2.3 : a0 + 1.15;
      const ropa = k === 3 ? 0x3a3733 : 0xf3f4f3;
      cuad([f - 0.5, 0.3, z - 0.1], [f + 0.5, 0.3, z - 0.1], [f + 0.36, 1.85, z - 0.1], [f - 0.36, 1.85, z - 0.1], 'liso', ropa);
      pano('frente', f - 0.1, f + 0.1, 1.2, 1.88, z - 0.115, 'liso', k === 2 ? 0x7fa3c8 : 0xb9c4c8);
      pano('frente', f - 0.15, f + 0.15, 1.88, 2.3, z - 0.115, 'liso', k === 3 ? 0x80563f : 0xc99a7c);
      pano('frente', f - 0.18, f + 0.18, 2.25, 2.42, z - 0.12, 'liso', 0x2c211c);
      for (let i = 0; i < 9; i++) {
        const x = a0 + 0.3 + ((i * 7) % 9) * 0.32, y = 0.4 + ((i * 4) % 9) * 0.07;
        pano('frente', x, x + 0.07, y, y + 0.07, z - 0.09, 'liso', i % 2 ? 0x74ad4c : 0x3b86ad);
      }
    } else if (k === 9 || k === 10) {
      ventana('frente', a0 + 0.1, a1 - 0.1, 1.5, 2.8, z, { vidrio: 0x39444a, marco: 0x55585a, nx: 3 });
    } else {
      ventana('frente', a0 + 0.05, a1 - 0.05, 0.1, 2.95, z, { vidrio: 0xa9b7b6, marco: 0x4a4d4f, grosor: 0.08, nx: 3 });
    }
  }
  pano('frente', 51.4, 53.5, 0.05, 2.9, 1.97, 'liso', 0x3a3d3f);

  // ---------- RIGHT SIDE: CORNER BLOCK ----------
  const W1 = 55.3, W2 = 55.4;
  juntas('der', 0.6, 14.7, S, H, W1 + 0.02, 1.0, 0.6);
  for (let i = 1; i < 6; i++)
    pano('der', -0.15, 2.5, i * 0.62, i * 0.62 + 0.025, W1 + 0.02, 'liso', JUNTA);

  const ladoMarco = (z0, z1, y0, y1, p) => {
    const g = 0.17, b0 = z0 + g, b1 = z1 - g, h = y1 - y0;
    pano('der', b0, b1, y0 + g, y1 - g, p + 0.035, 'liso', 0xb3ab9c);
    marcoCaja('der', z0, z1, y0, y1, p, 0.3, g);
    ventana('der', b0, b1, y1 - g - h * 0.27, y1 - g - 0.1, p + 0.05, { vidrio: VID, marco: BLANCO, nx: 4 });
    ventana('der', b0, b1, y0 + g, y0 + g + h * 0.27, p + 0.05, { vidrio: VID, marco: BLANCO, nx: 4 });
    pano('der', b0, b1, y0 + h * 0.5, y0 + h * 0.5 + 0.03, p + 0.05, 'liso', JUNTA);
  };

  bx('der', 2.5, 12.9, S, 13.2, W1, 0.35, 'concreto', PIEDRA);
  juntas('der', 2.5, 12.9, S, 13.2, W1 + 0.37, 1.04, 0.6);
  pano('der', 2.52, 2.62, S, 13.2, W1 + 0.375, 'liso', 0x55524d);
  ladoMarco(6.3, 11.6, 5.4, 12.0, W1 + 0.35);
  ventana('der', 3.1, 12.6, 13.25, 14.1, W1 + 0.03, { vidrio: 0x8fa8a8, marco: 0x6b7678, nx: 6 });

  aviso('der', 2.7, 9.8, 14.3, 15.4, W1 + 0.05, 'Clínica Reina Sofía', { fondo: PIEDRA, tinta: 0x3a4a6b });
  const lx = W1 + 0.06;
  cuad([lx, 14.4, 1.5], [lx, 14.75, 2.4], [lx, 15.1, 2.4], [lx, 14.85, 1.5], 'liso', 0x2f7f86);
  cuad([lx, 14.9, 1.4], [lx, 14.95, 1.85], [lx, 15.5, 1.75], [lx, 15.35, 1.35], 'liso', 0x6fb04a);
  cuad([lx, 14.95, 1.95], [lx, 15.15, 2.4], [lx, 15.45, 2.3], [lx, 15.25, 1.95], 'liso', 0x2d5b9a);

  // side arcade
  const cols = [[4.6, 5.3], [7.3, 8.0], [10.0, 10.7], [12.8, 14.7]];
  let zp = 2.5;
  for (let i = 0; i < cols.length; i++) {
    caja(53.6, W1, 0, S, cols[i][0], cols[i][1], 'concreto', PIEDRA);
    ventana('der', zp + 0.1, cols[i][0] - 0.1, 0.1, 3.0, 53.63, { vidrio: 0x3a4448, marco: 0x2b2d2f, nx: 2 });
    zp = cols[i][1];
  }

  // ---------- RIGHT SIDE: RECESSED ENTRANCE ----------
  ventana('der', 14.9, 18.6, 4.3, 13.9, 49.03, { vidrio: 0x5f7f98, marco: 0x3a4146, nx: 3, ny: 6 });
  pano('der', 18.8, 22.9, 6.4, 12.2, 49.06, 'liso', 0xe6e8e8);
  aviso('der', 19.4, 22.3, 8.6, 9.7, 49.09, 'Reina Sofía', { fondo: 0xe6e8e8, tinta: 0x3a5a7b });
  ventana('der', 18.8, 22.9, 12.5, 13.9, 49.03, { vidrio: VID, marco: 0x3a4146, nx: 3 });
  ventana('der', 15.2, 22.8, 0.05, 3.4, 49.03, { vidrio: 0x46545a, marco: 0x26292b, nx: 6 });
  caja(49, 54.8, 3.6, 4.15, 14.7, 23.3, 'metal', 0x2f3133);
  sof(49, 54.8, 14.7, 23.3, 3.6, 'metal', 0x2f3133);
  // small windows on the flank of the second block
  for (let j = 0; j < 3; j++)
    ventana('frente', 50.2, 53.2, 5.2 + j * 3.5, 6.6 + j * 3.5, 23.27, { vidrio: VID, marco: BLANCO, nx: 3 });
  juntas('frente', 49, W2, 4.2, H, 23.285, 1.07, 0.6);

  // ---------- RIGHT SIDE: SECOND BLOCK ----------
  juntas('der', 23.3, 36.8, 0, H, W2 + 0.02, 1.04, 0.6);
  bx('der', 25, 35.8, S, 13.2, W2, 0.3, 'concreto', PIEDRA);
  juntas('der', 25, 35.8, S, 13.2, W2 + 0.32, 1.08, 0.6);
  ladoMarco(28.8, 33.9, 5.4, 12.0, W2 + 0.3);
  ventana('der', 25.2, 34.6, 13.25, 14.1, W2 + 0.03, { vidrio: 0x8fa8a8, marco: 0x6b7678, nx: 6 });
  for (let i = 0; i < 4; i++)
    ventana('der', 25.6 + i * 2.6, 27.4 + i * 2.6, 0.5, 2.9, W2 + 0.04, { vidrio: 0x3a4448, marco: 0x2b2d2f, nx: 2 });

  // ---------- BACK (inferred) ----------
  const atras = (x0, x1, n, z, niveles) => {
    rejilla(x0, x1, 0, 1, n, 1, (a0, a1) => {
      const m = (a1 - a0) * 0.16;
      for (let j = 0; j < niveles; j++)
        ventana('fondo', a0 + m, a1 - m, 1.2 + j * 3.4, 2.7 + j * 3.4, z + 0.03, { vidrio: VID, marco: BLANCO, nx: 3 });
    });
    for (let j = 1; j < 4; j++)
      pano('fondo', x0, x1, j * 3.4, j * 3.4 + 0.05, z + 0.02, 'liso', JUNTA);
  };
  atras(0, 21.5, 5, 47.4, 4);
  atras(21.5, 45, 6, 42.8, 4);
  atras(45, 55.4, 3, 36.8, 4);
  for (let j = 0; j < 3; j++)
    ventana('der', 43.6, 46.6, 1.2 + j * 3.4, 2.7 + j * 3.4, 21.53, { vidrio: VID, marco: BLANCO, nx: 3 });

  // ---------- LEFT SIDE: party wall with panel joints ----------
  juntas('izq', 0, 14.7, S, H, -0.02, 2.1, 1.2);

  // ---------- ROOF ----------
  // set-back technical storey
  caja(27, 50, R, 17.9, 3.6, 13.6, 'liso', 0xa9aaa7);
  caja(26.9, 50.1, 17.8, 18, 3.5, 13.7, 'metal', GRIS);
  const vt = [[29.5, 31.5], [35, 37.2], [38.6, 40.2], [45.6, 48.8]];
  for (let i = 0; i < vt.length; i++)
    ventana('frente', vt[i][0], vt[i][1], 16.3, 17.4, 3.57, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 5, 8, 16.3, 17.4, 50.03, { vidrio: VID, marco: BLANCO, nx: 2 });
  // exhaust duct with elbow beside the corner tower
  caja(52.8, 53.3, R, 17.5, 2.4, 2.9, 'metal', 0xd9dbda);
  caja(52.8, 54.1, 17.4, 17.9, 2.4, 2.9, 'metal', 0xd9dbda);
  sof(52.8, 54.1, 2.4, 2.9, 17.4, 'metal', 0x9fa2a2);
  // rear roof equipment
  caja(6, 10, 12.9, 14.9, 26, 31, 'concreto', 0xb5b2aa);
  caja(13, 16, 12.9, 14.2, 34, 36.5, 'metal', GRIS);
  caja(28, 31, 12.9, 14.3, 29, 31.5, 'metal', GRIS);
  caja(34, 37, 12.9, 14.3, 29, 31.5, 'metal', GRIS);
  caja(47.5, 51, R, 16.9, 27, 31, 'concreto', 0xb5b2aa);
}

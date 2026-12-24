export const medidas = { ancho: 27.9, fondo: 15.6, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb9b5ac, GRISOSC = 0x8b8880, PIEDRA = 0xc2a582, PIEDRA2 = 0xa88c6b;
  const PERFIL = 0x34373a, OSC = 0x24272a, MURO = 0xa19d95;
  const X0 = 0.3, X1 = 27.6, ZF = 15.3, YB = 4.9, YT = 22.3;

  // ---------- Massing ----------
  caja(X0, X1, 0, 3.9, 1.2, ZF, 'concreto', MURO);
  caja(X0, X1, 3.9, YT, 0, ZF, 'concreto', MURO);
  cuad([X0, 3.89, 0], [X1, 3.89, 0], [X1, 3.89, 1.25], [X0, 3.89, 1.25], 'liso', 0x8f8a80);

  // ---------- Front curtain wall ----------
  const NC = 24, NR = 18;
  const cw = (X1 - X0) / NC, rh = (YT - YB) / NR;
  const altos = [0x69737b, 0x727c84, 0x606a72, 0x7a838a];
  const bajos = [0x3b434a, 0x444c53, 0x343b42, 0x4b545b];
  const portal = [0x252b30, 0x2c3338, 0x20262b, 0x30383d];
  rejilla(X0, X1, YB, YT, NC, NR, (a0, a1, y0, y1, i, j) => {
    const xm = (a0 + a1) / 2, ym = (y0 + y1) / 2;
    const k = (i * 7 + j * 5 + ((i * j) % 3)) % 4;
    const enPortal = xm > 10.4 && xm < 17.5 && ym < 10.3;
    const pal = enPortal ? portal : (ym < 10.5 ? bajos : altos);
    pano('frente', a0, a1, y0, y1, -0.02, 'vidrio', pal[k]);
  });
  // strongly marked horizontal lines, finer verticals
  for (let j = 0; j <= NR; j++) {
    const y = YB + j * rh;
    const h = j % 3 === 0 ? 0.075 : 0.05;
    caja(X0, X1, y - h, y + h, -0.13, 0, 'metal', j % 3 === 0 ? 0x2b2e31 : PERFIL);
    pano('frente', X0, X1, y + h, y + h + 0.045, -0.03, 'metal', 0x8d9295);
  }
  for (let i = 0; i <= NC; i++) {
    const x = Math.min(X1 - 0.03, Math.max(X0 + 0.03, X0 + i * cw));
    caja(x - 0.025, x + 0.025, YB, YT, -0.07, 0, 'metal', 0x4a4e51);
  }

  // projecting (awning) windows that stand open
  const abiertas = [
    [2, 1], [4, 1], [7, 1], [10, 1], [18, 1], [19, 1], [22, 1],
    [12, 3], [2, 7], [5, 8], [15, 5], [20, 8], [22, 8], [17, 8],
    [8, 13], [11, 14], [16, 13], [18, 12], [19, 12], [21, 11], [4, 11], [14, 15]
  ];
  for (const [i, j] of abiertas) {
    const a = X0 + i * cw + 0.05, b = a + cw - 0.1;
    const yt = YB + (j + 1) * rh - 0.05, yb = YB + j * rh + 0.12;
    pano('frente', a, b, YB + j * rh + 0.07, yt, -0.035, 'liso', 0x15181a);
    cuad([a, yb, -0.52], [b, yb, -0.52], [b, yt, -0.03], [a, yt, -0.03], 'vidrio', j < 6 ? 0xb9c3c8 : 0x4c555c);
    cuad([a, yb - 0.05, -0.54], [b, yb - 0.05, -0.54], [b, yb + 0.02, -0.5], [a, yb + 0.02, -0.5], 'metal', 0x9da2a4);
  }

  // ---------- Great concrete X ----------
  const CX = 13.95, CY = 13.3;
  const viga = (xa, ya, xb, yb, w, zf) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    let nx = -dy / L * w / 2, ny = dx / L * w / 2;
    if (ny < 0) { nx = -nx; ny = -ny; }
    const A = [xa + nx, ya + ny], B = [xb + nx, yb + ny];
    const C = [xb - nx, yb - ny], D = [xa - nx, ya - ny];
    const q = (p, z) => [p[0], p[1], z];
    cuad(q(D, zf), q(C, zf), q(B, zf), q(A, zf), 'concreto', GRIS);
    cuad(q(A, zf), q(B, zf), q(B, 0), q(A, 0), 'concreto', 0xc8c4bb);
    cuad(q(D, zf), q(C, zf), q(C, 0), q(D, 0), 'concreto', 0x6f6c66);
    cuad(q(B, zf), q(C, zf), q(C, 0), q(B, 0), 'concreto', GRISOSC);
    cuad(q(A, zf), q(D, zf), q(D, 0), q(A, 0), 'concreto', GRISOSC);
  };
  viga(CX, CY, 27.5, 21.55, 0.72, -0.75);
  viga(CX, CY, 0.4, 21.55, 0.72, -0.75);
  viga(CX, CY, 27.5, 5.1, 0.72, -0.75);
  viga(CX, CY, 0.4, 5.1, 0.72, -0.75);
  // central plate
  caja(CX - 1.2, CX + 1.2, CY - 1.15, CY + 1.15, -0.95, 0, 'concreto', 0xc3bfb6);
  cuad([CX - 1.2, CY - 1.15, -0.95], [CX + 1.2, CY - 1.15, -0.95], [CX + 1.2, CY - 1.15, 0], [CX - 1.2, CY - 1.15, 0], 'concreto', 0x6f6c66);
  // end blocks at the upper corners
  caja(27.05, 27.9, 21.05, 22.0, -0.85, 0.6, 'concreto', GRIS);
  caja(0, 0.85, 21.05, 22.0, -0.85, 0.6, 'concreto', GRIS);

  // ---------- Portal frame over the entrance ----------
  const PA = 10.3, PB = 17.6, PT = 10.45;
  caja(PA, PA + 0.6, YB - 0.1, PT, -0.95, 0, 'concreto', GRIS);
  caja(PB - 0.6, PB, YB - 0.1, PT, -0.95, 0, 'concreto', GRIS);
  caja(PA, PB, PT - 0.6, PT, -0.96, 0, 'concreto', 0xc0bcb3);
  cuad([PA + 0.6, PT - 0.61, -0.95], [PB - 0.6, PT - 0.61, -0.95], [PB - 0.6, PT - 0.61, 0], [PA + 0.6, PT - 0.61, 0], 'concreto', 0x6f6c66);

  // ---------- Fascia and entrance canopy ----------
  caja(0, 27.9, 3.9, YB, -0.3, 0.3, 'concreto', GRIS);
  cuad([0, 3.9, -0.3], [27.9, 3.9, -0.3], [27.9, 3.9, 0.3], [0, 3.9, 0.3], 'liso', 0x8f8a80);
  caja(0, 27.9, YB - 0.1, YB, -0.38, 0, 'concreto', 0xc8c4bb);
  caja(9.5, 18.4, 4.0, 4.85, -1.45, 0, 'concreto', 0xb4b0a7);
  cuad([9.5, 4.0, -1.45], [18.4, 4.0, -1.45], [18.4, 4.0, 0], [9.5, 4.0, 0], 'liso', 0x7f7b73);

  // ---------- Ground floor ----------
  const pilares = [[0.3, 1.2], [5.0, 5.8], [8.9, 10.9], [17.0, 18.9], [22.4, 23.2], [26.7, 27.6]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, 3.9, 0, 1.25, 'liso', PIEDRA);
    for (let k = 1; k < 5; k++) pano('frente', a, b, k * 0.78 - 0.015, k * 0.78 + 0.015, -0.01, 'liso', PIEDRA2);
    caja(a, b, 0, 0.25, -0.05, 0.1, 'concreto', 0x7d6d5b);
  }
  // central entrance
  pano('frente', 10.9, 17.0, 0, 3.9, 1.18, 'liso', PIEDRA);
  ventana('frente', 11.5, 13.0, 0.35, 3.3, 1.16, { vidrio: 0x23292d, marco: OSC, nx: 1, ny: 2 });
  ventana('frente', 13.0, 15.0, 0.05, 3.3, 1.16, { vidrio: 0x2b3236, marco: OSC, nx: 2, ny: 1 });
  ventana('frente', 15.0, 16.5, 0.35, 3.3, 1.16, { vidrio: 0x23292d, marco: OSC, nx: 1, ny: 2 });
  caja(13.88, 13.93, 0.9, 1.7, 1.02, 1.16, 'metal', 0xc4c7c8);
  caja(14.07, 14.12, 0.9, 1.7, 1.02, 1.16, 'metal', 0xc4c7c8);
  // shopfronts
  const locales = [[1.2, 5.0], [5.8, 8.9], [18.9, 22.4]];
  for (const [a, b] of locales) {
    caja(a, b, 0, 0.35, 1.0, 1.25, 'concreto', 0x6d655b);
    ventana('frente', a + 0.05, b - 0.05, 0.35, 3.0, 1.18, { vidrio: 0x2a3034, marco: OSC, nx: 3, ny: 1 });
    caja(a, b, 3.0, 3.9, 0.85, 1.25, 'liso', 0x1d1c1c);
  }
  aviso('frente', 1.6, 4.6, 3.1, 3.75, 0.83, 'FOCUS', { fondo: 0x1d1c1c, tinta: 0xe9e6df });
  // car park access on the right
  pano('frente', 23.2, 26.7, 0, 3.0, 1.17, 'liso', 0x1b1c1d);
  for (let k = 1; k < 10; k++) caja(23.2, 26.7, k * 0.3 - 0.02, k * 0.3 + 0.02, 1.1, 1.2, 'metal', 0x4b4d4e);
  caja(23.2, 26.7, 3.0, 3.9, 0.85, 1.25, 'liso', 0x1d1c1c);
  aviso('frente', 23.4, 26.5, 3.1, 3.75, 0.83, 'PARQUEADERO', { fondo: 0x1d1c1c, tinta: 0xd8b765 });

  // ---------- Side facades ----------
  const PISO = (YT - YB) / 6;
  for (let f = 0; f < 6; f++) {
    const y0 = YB + f * PISO, y1 = y0 + PISO;
    const v = f < 2 ? 0x3d454c : 0x656f77;
    ventana('der', 0.15, 7.6, y0 + 0.04, y1 - 0.04, X1, { vidrio: v, marco: PERFIL, nx: 6, ny: 3 });
    ventana('der', 7.6, 15.1, y0 + 0.04, y1 - 0.04, X1, { vidrio: v, marco: PERFIL, nx: 6, ny: 3 });
    // left: mostly blank wall with a glazed return and small windows
    ventana('izq', 0.15, 3.0, y0 + 0.04, y1 - 0.04, X0, { vidrio: v, marco: PERFIL, nx: 2, ny: 3 });
    ventana('izq', 8.2, 10.2, y0 + 0.95, y0 + 2.3, X0, { vidrio: 0x4b545b, marco: PERFIL, nx: 2 });
    pano('izq', 3.1, 15.3, y0 - 0.04, y0 + 0.04, X0 - 0.01, 'concreto', 0x817d76);
    // back
    rejilla(X0 + 0.6, X1 - 0.6, y0 + 0.9, y0 + 2.45, 7, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.25, a1 - 0.25, b0, b1, ZF, { vidrio: 0x515b62, marco: PERFIL, nx: 3 });
    });
    pano('fondo', X0, X1, y0 - 0.05, y0 + 0.05, ZF + 0.01, 'concreto', 0x817d76);
  }
  pano('der', 1.2, ZF, 0, 3.9, X1 + 0.01, 'liso', PIEDRA);
  for (let k = 0; k < 3; k++) {
    ventana('der', 2.4 + k * 4.3, 5.4 + k * 4.3, 0.9, 3.1, X1 + 0.02, { vidrio: 0x2a3034, marco: OSC, nx: 3 });
  }
  caja(X1 - 0.1, 27.9, 3.9, YB, 0.3, ZF, 'concreto', GRIS);
  pano('fondo', 12.4, 15.4, 0, 2.8, ZF + 0.02, 'metal', 0x5b5f61);
  ventana('fondo', 4, 7, 1.0, 2.6, ZF, { vidrio: 0x3b434a, marco: PERFIL, nx: 3 });
  ventana('fondo', 20.5, 23.5, 1.0, 2.6, ZF, { vidrio: 0x3b434a, marco: PERFIL, nx: 3 });

  // ---------- Roof, parapet and plant ----------
  techo(X0, X1, 0, ZF, YT + 0.01, 'concreto', 0x86837d);
  const YP = 22.65;
  caja(X0, X1, YT, YP, -0.15, 0.2, 'metal', 0x8c9092);
  caja(X0, X1, YT, YP, ZF - 0.25, ZF, 'concreto', MURO);
  caja(X0, X0 + 0.25, YT, YP, 0.2, ZF - 0.25, 'concreto', MURO);
  caja(X1 - 0.25, X1, YT, YP, 0.2, ZF - 0.25, 'metal', 0x8c9092);
  caja(11, 16.8, YT, 24.1, 9, 13.8, 'concreto', 0x98948c);
  caja(10.9, 16.9, 24.05, 24.2, 8.9, 13.9, 'concreto', 0x7f7c76);
  pano('frente', 13.4, 14.4, YT, 23.95, 8.98, 'metal', 0x54585a);
  caja(4.5, 6.8, YT, 23.4, 9.5, 11.3, 'metal', 0x9fa3a4);
  caja(20.6, 22.9, YT, 23.4, 9.5, 11.3, 'metal', 0x9fa3a4);
}

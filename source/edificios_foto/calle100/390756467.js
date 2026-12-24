export const medidas = { ancho: 32.6, fondo: 23.2, alto: 33.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9d866b, STONE = 0xa29480, CONC = 0x96907f, DARK = 0x2b2b2b;
  const GLASS = 0x465a68, BACK = 0x34474d, FRAME = 0x30363a;
  const X1 = 32.45, ZB = 21.85;
  const Y0 = 4.1, H = 3.75, N = 6, YT = Y0 + H * N; // 26.6
  const XG = 7.0, YR = 29.9;

  // ---------- main volumes ----------
  caja(0.6, 31.0, 0, 3.6, 2.5, 21.5, 'liso', DARK);               // recessed ground floor
  caja(0.1, X1, 3.6, Y0, 0, ZB, 'concreto', STONE);               // first slab / lower edge
  caja(0.1, 0.95, Y0, 30.35, 0, ZB, 'ladrillo', BRICK);           // left brick wall
  caja(0.95, XG, Y0, YR, 2.0, 21.2, 'liso', 0x39444b);            // body behind curtain wall
  caja(XG, 32.0, Y0, YT, 0.5, 21.2, 'liso', BACK);                // projecting gridded box
  caja(0.95, X1, Y0, 30.35, 21.2, ZB, 'ladrillo', BRICK);         // back wall, visible as right fin
  caja(XG, 30.2, YT, YR, 2.0, 21.2, 'liso', 0x39444b);            // set-back top storey
  caja(0.95, 30.2, YR, 30.25, 2.0, 21.2, 'concreto', CONC);       // roof slab
  techo(1.0, 30.1, 2.1, 21.1, 30.27, 'concreto', 0x85837c);
  caja(6.68, XG, Y0, YT + 0.3, 0, 2.05, 'ladrillo', BRICK);       // brick return of the box
  techo(XG, 32.0, 0.5, 21.2, YT + 0.02, 'concreto', 0x8f8a80);

  // ---------- left curtain wall ----------
  pano('frente', 0.95, 6.68, Y0, YR, 1.97, 'vidrio', GLASS);
  for (let i = 1; i < 4; i++) {
    const x = 0.95 + i * 5.73 / 4;
    caja(x - 0.025, x + 0.025, Y0, YR, 1.92, 2.0, 'metal', FRAME);
  }
  for (let j = 1; j < 7; j++) {
    const y = Y0 + j * H;
    caja(0.95, 6.68, y - 0.03, y + 0.03, 1.92, 2.0, 'metal', FRAME);
  }

  // ---------- front grid: 6 x 6 bays with vertical glass fins ----------
  const P = (X1 - XG) / 6;
  pano('frente', XG, 32.0, Y0, YT, 0.48, 'vidrio', BACK);
  for (let i = 0; i <= 6; i++) {
    const c = XG + i * P;
    const a = i === 0 ? XG : (i === 6 ? X1 - 0.34 : c - 0.16);
    const b = i === 0 ? XG + 0.16 : (i === 6 ? X1 : c + 0.16);
    caja(a, b, Y0, YT + 0.3, 0, 0.5, 'concreto', STONE);
  }
  for (let j = 1; j <= N; j++) {
    const y = Y0 + j * H;
    caja(XG, X1, y - 0.14, j === N ? y + 0.3 : y + 0.14, 0.03, 0.5, 'concreto', STONE);
  }
  const tones = [0xa6bfbe, 0x8fabac, 0xb7cbc8, 0x7f9c9f];
  rejilla(XG, X1, Y0, YT, 6, N, (a0, a1, y0, y1, i, j) => {
    const l = a0 + 0.24, r = a1 - 0.24, n = 8, w = (r - l) / n;
    const b = y0 + 0.2, t = y1 - 0.2;
    for (let k = 0; k < n; k++) {
      const v = (i * 5 + j * 3 + k * 7) % 4;
      const x = l + k * w;
      const ww = w * (v === 0 ? 0.5 : v === 1 ? 0.66 : v === 2 ? 0.58 : 0.78);
      const flip = (k + i) % 3 === 0;
      const zA = flip ? 0.16 : 0.47, zB = flip ? 0.47 : 0.16;
      cuad([x, b, zA], [x + ww, b, zB], [x + ww, t, zB], [x, t, zA],
        k % 3 === 1 ? 'liso' : 'vidrio', tones[v]);
    }
    for (let q = 1; q <= 3; q++) {
      const y = b + (t - b) * q / 4;
      caja(l - 0.1, r + 0.1, y - 0.025, y + 0.025, 0.28, 0.34, 'metal', 0x4c5a5c);
    }
  });

  // ---------- right side: 5 x 6 bays with tilted glass louvres ----------
  const ZR = 21.2, Q = ZR / 5;
  pano('der', 0.5, ZR, Y0, YT, 32.02, 'vidrio', BACK);
  for (let i = 1; i <= 5; i++) {
    const c = i * Q;
    caja(32.0, X1, Y0, YT + 0.3, c - (i === 5 ? 0.24 : 0.13), i === 5 ? c : c + 0.13, 'concreto', STONE);
  }
  for (let j = 1; j <= N; j++) {
    const y = Y0 + j * H;
    caja(32.0, X1 - 0.03, y - 0.14, j === N ? y + 0.3 : y + 0.14, 0.5, ZR, 'concreto', STONE);
  }
  rejilla(0.2, ZR, Y0, YT, 5, N, (a0, a1, y0, y1, i, j) => {
    const l = a0 + 0.3, r = a1 - 0.25, w = (r - l) / 3;
    const b = y0 + 0.2, h = (y1 - y0 - 0.4) / 6;
    for (let c = 0; c < 3; c++) {
      for (let k = 0; k < 6; k++) {
        const v = (c * 3 + k + i + j * 2) % 4;
        const za = l + c * w + 0.04, zb = l + (c + 1) * w - 0.04;
        const ya = b + k * h + 0.04 + (c % 2) * 0.08, yb = ya + h * 0.68;
        cuad([32.40, ya, za], [32.40, ya, zb], [32.03, yb, zb], [32.03, yb, za],
          k % 3 === 0 ? 'liso' : 'vidrio', tones[v]);
      }
    }
    for (let c = 1; c < 3; c++) {
      const z = l + c * w;
      caja(32.0, 32.3, y0 + 0.14, y1 - 0.14, z - 0.025, z + 0.025, 'metal', 0x657375);
    }
  });

  // ---------- set-back top storey and terrace ----------
  pano('frente', 6.68, 30.2, YT, YR, 1.97, 'vidrio', 0x54707f);
  pano('der', 2.0, 21.2, YT, YR, 30.23, 'vidrio', 0x54707f);
  for (let i = 0; i < 5; i++) {
    const a = 8.9 + i * 4.24;
    ventana('frente', a, a + 2.9, YT + 0.1, YT + 2.65, 1.96, { vidrio: 0x3b4f5b, marco: FRAME, grosor: 0.09, nx: 2, ny: 1 });
  }
  for (let i = 0; i < 4; i++) {
    const a = 3.0 + i * 4.5;
    ventana('der', a, a + 3.2, YT + 0.1, YT + 2.65, 30.24, { vidrio: 0x3b4f5b, marco: FRAME, grosor: 0.09, nx: 2, ny: 1 });
  }
  baranda('frente', XG, X1 - 0.1, YT + 0.3, 0.15, { alto: 0.95, color: 0x6d7a80, vidrio: 0x9db8c4 });
  baranda('der', 0.15, 21.2, YT + 0.3, X1 - 0.12, { alto: 0.95, color: 0x6d7a80, vidrio: 0x9db8c4 });

  // ---------- concrete pergola crown (front and right) ----------
  caja(0.95, X1, YR + 0.05, 30.38, 0, 0.3, 'concreto', CONC);
  caja(X1 - 0.3, X1, YR + 0.05, 30.38, 0.3, 21.2, 'concreto', CONC);
  caja(0.95, 30.2, YR - 0.05, 30.3, 1.8, 2.05, 'concreto', CONC);
  caja(30.2, 30.4, YR - 0.05, 30.3, 1.8, 21.2, 'concreto', CONC);
  for (let i = 0; i < 42; i++) {
    const x = 1.4 + i * 0.7;
    caja(x, x + 0.13, YR - 0.2, 30.28, 0.25, 1.85, 'concreto', 0xa39d8d);
  }
  for (let i = 0; i < 27; i++) {
    const z = 2.0 + i * 0.7;
    caja(30.35, X1 - 0.25, YR - 0.2, 30.28, z, z + 0.13, 'concreto', 0xa39d8d);
  }
  caja(30.2, X1 - 0.25, YR, 30.3, 1.75, 1.95, 'concreto', CONC);
  caja(30.2, 30.4, YR, 30.3, 0.25, 1.85, 'concreto', CONC);

  // ---------- rooftop volume ----------
  caja(9.2, 25.6, 30.2, 32.5, 5.5, 17.0, 'liso', 0x41474a);
  caja(9.0, 25.8, 32.5, 32.7, 5.3, 17.2, 'metal', 0x33383b);
  techo(9.1, 25.7, 5.4, 17.1, 32.72, 'concreto', 0x77777a);
  rejilla(9.4, 25.4, 30.7, 32.35, 8, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.03, a1 - 0.03, y0, y1, 5.5, { vidrio: 0x3a4b56, marco: FRAME, nx: 2, ny: 1 });
  });
  rejilla(5.8, 16.7, 30.7, 32.35, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0 + 0.03, a1 - 0.03, y0, y1, 9.2, { vidrio: 0x3a4b56, marco: FRAME });
    ventana('der', a0 + 0.03, a1 - 0.03, y0, y1, 25.6, { vidrio: 0x3a4b56, marco: FRAME });
  });
  caja(4.0, 7.2, 30.2, 31.7, 12, 16, 'concreto', 0x8c897f);
  baranda('izq', 0.4, 21.4, 30.35, 0.3, { alto: 0.9, color: 0x747b7e, cada: 1.5 });

  // ---------- left side: seven ribbon windows in brick ----------
  for (let j = 0; j < 7; j++) {
    const y = Y0 + j * H + 1.15;
    ventana('izq', 3.6, 20.9, y, y + 1.55, 0.1, { vidrio: 0x7d929c, marco: 0x3a3d3e, grosor: 0.07, saliente: 0.05, nx: 12, ny: 1 });
  }

  // ---------- back facade (inferred) ----------
  for (let j = 0; j < 7; j++) {
    const y = Y0 + j * H + 1.15;
    for (let i = 0; i < 4; i++) {
      const a = 2.6 + i * 7.3;
      ventana('fondo', a, a + 5.6, y, y + 1.55, ZB, { vidrio: 0x708590, marco: 0x3a3d3e, saliente: 0.05, nx: 4, ny: 1 });
    }
  }

  // ---------- ground floor ----------
  caja(0.6, 31.05, 2.85, 3.6, 2.4, 2.55, 'liso', 0x3a3632);
  // pharmacy
  for (let i = 0; i < 4; i++) {
    const a = 0.9 + i * 2.35;
    ventana('frente', a, a + 2.25, 0.15, 2.8, 2.5, { vidrio: 0x4d5d5e, marco: 0x24282a, nx: 2, ny: 1 });
  }
  aviso('frente', 3.4, 8.2, 2.9, 3.55, 2.37, 'Cruz Verde +', { fondo: 0x4b504e, tinta: 0xe9eee8 });
  // light closed panels in the centre
  for (let i = 0; i < 4; i++) {
    const a = 10.6 + i * 2.1;
    caja(a, a + 2.02, 0.1, 2.8, 2.42, 2.52, 'liso', 0xb4b5b0);
  }
  // lobby
  for (let i = 0; i < 4; i++) {
    const a = 19.3 + i * 2.9;
    ventana('frente', a, a + 2.75, 0.08, 2.8, 2.5, { vidrio: 0x3e4f55, marco: 0x1f2325, grosor: 0.09, nx: i === 1 ? 2 : 3, ny: i === 1 ? 1 : 2 });
  }
  caja(22.1, 25.1, 2.75, 2.9, 1.3, 2.5, 'metal', 0x34383a);
  aviso('frente', 22.4, 24.8, 3.05, 3.4, 2.37, 'CALLE 100', { fondo: 0x3a3632, tinta: 0xd8d3c6 });
  // columns under the overhang, each tied to the ground-floor volume by a beam under the slab
  const COL = 0x6f695f;
  for (const x of [6.8, 15.3, 25.5, 31.3]) {
    caja(x, x + 0.5, 0, 3.6, 1.2, 1.7, 'concreto', COL);
    caja(x > 31 ? 30.7 : x + 0.05, x + 0.45, 3.56, 3.8, 1.3, 2.7, 'concreto', COL);
  }
  for (const z of [8.0, 14.5, 20.7]) {
    caja(31.3, 31.8, 0, 3.6, z, z + 0.5, 'concreto', COL);
    caja(30.8, 31.7, 3.56, 3.8, z + 0.05, z + 0.45, 'concreto', COL);
  }
  // right side ground floor
  for (let i = 0; i < 6; i++) {
    const a = 2.8 + i * 3.05;
    ventana('der', a, a + 2.85, 0.15, 2.9, 31.0, { vidrio: 0x3e4f55, marco: 0x1f2325, nx: 3, ny: 1 });
  }
  // left side ground floor
  aviso('izq', 3.0, 8.4, 2.85, 3.5, 0.56, 'Cruz Verde +', { fondo: 0x5a605d, tinta: 0xf0f3ee });
  for (let i = 0; i < 2; i++) {
    const a = 2.9 + i * 2.85;
    ventana('izq', a, a + 2.7, 0.15, 2.75, 0.6, { vidrio: 0x4d5d5e, marco: 0x24282a, nx: 2, ny: 1 });
  }
  pano('izq', 8.8, 21.4, 0, 3.6, 0.57, 'ladrillo', 0x8d765e);
  // back service doors
  pano('fondo', 0.7, 30.9, 0, 3.6, 21.53, 'ladrillo', 0x8d765e);
  caja(5, 8, 0, 2.8, 21.45, 21.65, 'metal', 0x5b5f60);
  caja(22, 23.2, 0, 2.3, 21.45, 21.65, 'metal', 0x5b5f60);
}

export const medidas = { ancho: 8.8, fondo: 19.1, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e6e8, AZUL = 0x1f3f9c, AZUL2 = 0x2f62b5, PUNTO = 0x737d88;
  const GRIS = 0xa9aaa6, VID = 0x55666a, VIDOSC = 0x343f45, ALU = 0xc9cdcd;

  // ---------- main volumes ----------
  caja(0, 2.97, 0, 2.8, 0.7, 5, 'liso', 0xc4c7c6);
  caja(0, 2.97, 2.8, 6.1, 0, 5, 'liso', BLANCO);
  caja(2.97, 8.75, 0, 6.0, 2.1, 5, 'liso', 0xc9cecb);
  caja(0, 8.6, 0, 6.0, 5, 19.1, 'concreto', GRIS);
  techo(0.15, 2.9, 0.2, 5, 6.12, 'concreto', 0x8f908d);
  techo(3.0, 8.6, 2.3, 5, 6.03, 'concreto', 0x8f908d);
  techo(0.15, 8.45, 5, 18.95, 6.03, 'concreto', 0x8b8c89);

  // parapets
  caja(0, 2.97, 6.1, 6.45, 0, 0.18, 'liso', BLANCO);
  caja(0, 0.18, 6.0, 6.45, 0.18, 5, 'liso', BLANCO);
  caja(2.79, 2.97, 6.0, 6.45, 0.18, 2.3, 'liso', BLANCO);
  caja(0, 0.18, 5.95, 6.35, 5, 19.1, 'concreto', GRIS);
  caja(8.42, 8.6, 5.95, 6.35, 5, 19.1, 'concreto', GRIS);
  caja(8.55, 8.75, 5.95, 6.4, 2.3, 5, 'concreto', GRIS);
  caja(0.18, 8.42, 5.95, 6.35, 18.92, 19.1, 'concreto', GRIS);

  // white fascia and blue pier on the right-hand side
  caja(2.97, 8.3, 5.2, 6.4, 1.82, 2.3, 'liso', BLANCO);
  caja(8.3, 8.75, 0, 6.45, 1.81, 2.35, 'liso', AZUL);

  // ---------- perforated cladding ----------
  const puntos = (cara, a0, a1, y0, y1, p, salta) => {
    const paso = 0.15;
    const nx = Math.floor((a1 - a0) / paso), ny = Math.floor((y1 - y0) / paso);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const h = (i * 37 + j * 61 + i * j * 17 + i * i * 5) % 11;
      if (h > 5) continue;
      const a = a0 + (i + 0.5) * paso, y = y0 + (j + 0.5) * paso;
      if (salta(a, y)) continue;
      const r = h % 3 === 0 ? 0.045 : 0.03;
      pano(cara, a - r, a + r, y - r, y + r, p, 'liso', PUNTO);
    }
  };
  puntos('frente', 0.03, 2.95, 2.83, 6.43, -0.012, (a, y) =>
    (a > 0.38 && a < 2.62 && y > 3.42 && y < 5.36) || (a > 0.2 && a < 2.8 && y > 5.44 && y < 6.24));
  puntos('der', 0.05, 1.8, 2.83, 6.43, 2.982, () => false);
  puntos('frente', 3.05, 8.28, 5.22, 6.4, 1.808, (a, y) => a > 3.95 && a < 7.05 && y > 5.36 && y < 6.36);

  // ---------- left projecting box ----------
  ventana('frente', 0.45, 2.55, 3.5, 5.28, 0, {vidrio: VIDOSC, marco: 0x50575b, nx: 3, ny: 1, saliente: 0.05});
  aviso('frente', 0.25, 2.75, 5.86, 6.18, -0.025, 'CENTRO DE EXCELENCIA EN', {fondo: BLANCO, tinta: AZUL2});
  aviso('frente', 0.25, 2.75, 5.5, 5.82, -0.025, 'EL MANEJO DE LA DIABETES', {fondo: BLANCO, tinta: AZUL2});

  // recessed ground floor, blue column
  caja(2.4, 2.97, 0, 2.8, 0.1, 0.72, 'liso', AZUL);
  caja(0, 0.18, 0, 2.8, 0.1, 0.72, 'liso', BLANCO);
  ventana('frente', 0.22, 2.36, 0.25, 2.65, 0.7, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  for (let i = 0; i < 14; i++) {
    const x = 0.36 + i * 0.143;
    caja(x, x + 0.03, 0.3, 2.6, 0.64, 0.7, 'metal', 0xdadddd);
  }
  caja(0.22, 2.36, 1.4, 1.45, 0.63, 0.7, 'metal', 0xdadddd);

  // ---------- right glazed front ----------
  const X0 = 3.0, X1 = 8.28;
  pano('frente', X0, X1, 3.85, 5.2, 2.085, 'vidrio', VIDOSC);
  pano('frente', X0, X1, 2.8, 3.85, 2.085, 'vidrio', 0x9fafaa);
  pano('frente', X0, X1, 0.15, 2.8, 2.085, 'vidrio', VID);
  caja(X0, X1, 0, 0.15, 1.98, 2.1, 'concreto', 0x8c8f8e);
  for (let i = 0; i <= 4; i++) {
    const x = X0 + i * (X1 - X0 - 0.05) / 4;
    caja(x, x + 0.05, 0.15, 5.2, 2.02, 2.1, 'metal', 0x8f9998);
  }
  caja(X0, X1, 3.82, 3.88, 2.03, 2.1, 'metal', 0x8f9998);
  caja(X0, X1, 2.74, 2.82, 2.03, 2.1, 'metal', ALU);
  // white security grille
  for (let i = 0; i < 33; i++) {
    const x = 3.1 + i * 0.156;
    if (x > 4.36 && x < 5.6) continue;
    caja(x, x + 0.028, 0.15, 2.74, 2.05, 2.1, 'metal', 0xdfe2e1);
  }
  caja(X0, 4.33, 1.25, 1.3, 2.04, 2.1, 'metal', 0xdfe2e1);
  caja(5.63, X1, 1.25, 1.3, 2.04, 2.1, 'metal', 0xdfe2e1);
  // glass entrance
  ventana('frente', 4.4, 5.56, 0.15, 2.45, 2.07, {vidrio: 0x47565a, marco: ALU, nx: 2, ny: 1, saliente: 0.05});
  caja(4.93, 4.96, 0.9, 1.5, 1.98, 2.07, 'metal', 0xe0e0e0);
  // dark plaque behind the glass band
  pano('frente', 3.5, 4.1, 2.95, 3.25, 2.07, 'liso', 0x22272b);

  // CEMDI sign, whose last letter is the tall bracket
  aviso('frente', 4.0, 6.4, 5.4, 5.98, 1.795, 'CEMD', {fondo: BLANCO, tinta: AZUL2});
  caja(6.5, 6.57, 5.42, 6.32, 1.77, 1.82, 'liso', AZUL2);
  caja(6.92, 6.99, 5.42, 6.32, 1.77, 1.82, 'liso', AZUL2);
  caja(6.57, 6.92, 5.42, 5.49, 1.77, 1.82, 'liso', AZUL2);
  caja(6.57, 6.72, 6.25, 6.32, 1.77, 1.82, 'liso', AZUL2);
  caja(6.7, 6.79, 5.6, 6.1, 1.77, 1.82, 'liso', AZUL2);

  // ---------- back and roof ----------
  rejilla(0.5, 8.1, 0.2, 5.9, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.75, y1 - 0.35, 19.03, {vidrio: VID, marco: ALU, nx: 2, ny: 1, saliente: 0.05});
  }, {margenX: 0.35, margenY: 0.1});
  caja(5.6, 7.8, 6.0, 7.0, 15.2, 17.6, 'concreto', 0xb3b3ae);
  caja(5.5, 7.9, 7.0, 7.1, 15.1, 17.7, 'concreto', 0x8c8d89);
  caja(5.4, 7.2, 6.0, 6.35, 7.5, 10.5, 'metal', 0xa5aaac);
  techo(5.5, 7.1, 7.6, 10.4, 6.37, 'vidrio', 0x71858b);
  caja(1.0, 1.9, 6.0, 6.7, 6.5, 7.3, 'metal', 0xc2c5c5);

  // ---------- rooftop billboard on its blue mast ----------
  // s: along the panel, o: outwards from its face
  const P = (s, y, o) => [2.6 + 0.423 * s - 0.906 * o, y, 14 - 0.906 * s - 0.423 * o];
  const prisma = (s0, s1, y0, y1, o0, o1, mat, col) => {
    cuad(P(s0, y0, o1), P(s1, y0, o1), P(s1, y1, o1), P(s0, y1, o1), mat, col);
    cuad(P(s1, y0, o0), P(s0, y0, o0), P(s0, y1, o0), P(s1, y1, o0), mat, col);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), mat, col);
    cuad(P(s1, y0, o1), P(s1, y0, o0), P(s1, y1, o0), P(s1, y1, o1), mat, col);
    cuad(P(s0, y1, o1), P(s1, y1, o1), P(s1, y1, o0), P(s0, y1, o0), mat, col);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), mat, col);
  };
  const cara2 = (s0, s1, y0, y1, o, col) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), 'liso', col);

  const mx = 3.9, mz = 12.15;
  const tubo = (r, y0, y1, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = mx + r * Math.cos(a), za = mz + r * Math.sin(a);
      const xb = mx + r * Math.cos(b), zb = mz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', col);
      cuad([mx, y1, mz], [xa, y1, za], [xb, y1, zb], [mx, y1, mz], 'liso', col);
    }
  };
  tubo(0.42, 5.9, 11.5, AZUL2);
  tubo(0.55, 11.4, 11.6, AZUL2);
  tubo(0.36, 11.5, 15.45, AZUL2);
  // mast ladder
  caja(4.3, 4.34, 6.0, 15.4, 12.3, 12.34, 'metal', 0x6c7fa8);
  caja(4.3, 4.34, 6.0, 15.4, 12.65, 12.69, 'metal', 0x6c7fa8);
  for (let y = 6.4; y < 15.3; y += 0.45) caja(4.22, 4.34, y, y + 0.03, 12.2, 12.69, 'metal', 0x6c7fa8);

  // base beams and catwalk
  prisma(0, 9.93, 15.35, 15.6, -0.15, 0.0, 'metal', AZUL2);
  prisma(0, 9.93, 15.35, 15.6, -1.0, -0.85, 'metal', AZUL2);
  prisma(-0.2, 10.1, 15.35, 15.42, 0.7, 0.78, 'metal', AZUL2);
  for (let i = 0; i <= 10; i++) {
    const s = i * 0.983;
    prisma(s, s + 0.09, 15.36, 15.46, -1.0, 0.78, 'metal', AZUL2);
    prisma(s, s + 0.05, 15.4, 15.85, -0.1, -0.05, 'metal', AZUL2);
  }
  // rail at the right end of the catwalk
  prisma(10.0, 10.05, 15.36, 16.3, 0.7, 0.75, 'metal', AZUL2);
  prisma(9.88, 10.05, 16.25, 16.3, -0.05, 0.75, 'metal', AZUL2);

  // panel
  prisma(0, 9.93, 15.8, 19.55, -0.12, 0, 'liso', 0x35437f);
  cara2(0, 9.93, 15.8, 16.65, 0.015, 0x343844);
  // rear lattice
  for (let i = 0; i <= 5; i++) {
    const s = i * 1.97;
    prisma(s, s + 0.07, 15.4, 19.5, -1.0, -0.93, 'metal', 0x8f9ab5);
    for (let k = 0; k < 5; k++) {
      const y = 15.6 + k * 0.78;
      prisma(s, s + 0.05, y, y + 0.05, -1.0, -0.1, 'metal', 0x8f9ab5);
      const o0 = k % 2 ? -0.97 : -0.1, o1 = k % 2 ? -0.1 : -0.97;
      cuad(P(s + 0.02, y, o0), P(s + 0.02, y + 0.06, o0), P(s + 0.02, y + 0.84, o1), P(s + 0.02, y + 0.78, o1), 'metal', 0x8f9ab5);
    }
  }
  prisma(0, 9.92, 19.42, 19.49, -1.0, -0.93, 'metal', 0x8f9ab5);
  prisma(0, 9.92, 17.5, 17.57, -1.0, -0.93, 'metal', 0x8f9ab5);

  // lettering on the oblique panel, 3x5 grid
  const F = {
    A: '010101111101101', C: '111100100100111', D: '110101101101110', E: '111100110100111',
    I: '010010010010010', M: '101111111101101', O: '111101101101111', P: '111101111100100',
    R: '110101110101101', S: '111100111001111', T: '111010010010010', U: '101101101101111',
    V: '101101101101010', '0': '111101101101111', '1': '010110010010111',
    '3': '111001111001111', '5': '111100111001111', '6': '111100111101111'
  };
  const texto = (t, s0, y0, u, o, col) => {
    for (let n = 0; n < t.length; n++) {
      const g = F[t[n]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        let c = 0;
        while (c < 3) {
          if (g[r * 3 + c] !== '1') { c++; continue; }
          let e = c;
          while (e < 3 && g[r * 3 + e] === '1') e++;
          const s = s0 + n * 4 * u;
          cara2(s + c * u, s + e * u, y0 + (4 - r) * u, y0 + (5 - r) * u, o, col);
          c = e;
        }
      }
    }
  };
  texto('ESPACIO RESERVADO', 2.95, 18.05, 0.097, 0.025, 0xf2f4f8);
  texto('PARA TU MARCA', 4.5, 17.2, 0.097, 0.025, 0xf2f4f8);
  cara2(5.4, 9.2, 18.83, 19.4, 0.015, 0xdfe2e6);
  texto('311 650 5115', 5.65, 18.95, 0.068, 0.03, 0x35437f);
  // i.Co logo
  cara2(0.8, 2.4, 18.72, 18.8, 0.025, 0xf2f4f8);
  cara2(0.8, 2.4, 17.2, 17.28, 0.025, 0xf2f4f8);
  cara2(0.8, 0.88, 17.28, 18.72, 0.025, 0xf2f4f8);
  cara2(2.32, 2.4, 17.9, 18.72, 0.025, 0xf2f4f8);
  texto('ICO', 0.98, 17.65, 0.115, 0.025, 0xf2f4f8);

  // floodlights on arms
  for (let i = 0; i < 4; i++) {
    const s = 0.6 + i * 2.8;
    prisma(s, s + 0.05, 15.4, 15.46, 0, 1.4, 'metal', 0x3b4252);
    prisma(s - 0.12, s + 0.17, 15.42, 15.62, 1.25, 1.45, 'metal', 0x2b2f38);
  }
}

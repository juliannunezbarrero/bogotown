export const medidas = { ancho: 13, fondo: 18.5, alto: 16.85 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, ZB = 18.4;
  const Y1 = 2.7, Y2 = 3.8, YC = 5.55, YR = 16.1, YT = 16.75;
  const GRIS = 0xa8a59d, CONC = 0x96928a, BLANCO = 0xe4e4e2, ALU = 0xa9b4bd, OSC = 0x24282d;
  const LAD = 0x8a4f3d, AZUL = 0x2b3990, ROJO = 0xc8323c;

  // ---------- main volumes ----------
  caja(0.06, 12.94, 0, Y1, 1.0, ZB, 'concreto', GRIS);
  caja(0.06, 12.94, Y1, YC, 0.8, ZB, 'concreto', GRIS);
  caja(0.06, 12.94, YC, YR, 0.06, ZB, 'concreto', GRIS);
  // soffit of the projecting glass box
  cuad([0, YC, 0], [W, YC, 0], [W, YC, 0.85], [0, YC, 0.85], 'liso', 0x3c4657);

  // ---------- curtain wall: 14 rows, half module + 8 modules ----------
  const filas = 14, hf = (YT - YC) / filas, mod = W / 8.5;
  const xs = [0];
  for (let i = 0; i <= 8; i++) xs.push(mod * (0.5 + i));
  const tonos = [0x3a6db4, 0x3365ae, 0x4075b8, 0x2f5fa6];
  const abiertas = { '3_1': 0.38, '3_3': 0.16, '3_5': 0.32, '5_6': 0.14 };
  for (let r = 0; r < filas; r++) {
    const yb = YT - (r + 1) * hf, yt = yb + hf;
    for (let c = 0; c < 9; c++) {
      let col = tonos[(r * 3 + c * 5 + ((r * c) % 3)) % 4];
      if (c > 4) col = [0x2c5288, 0x294c80, 0x315a90][(r + c * 2) % 3];
      if ((r === 1 || r === 10) && c < 3) col = 0x1f43b4;
      if (r === 0 && c < 3) col = 0x6c9ccb;
      if (r === 7 && c === 0) col = 0x1a2436;
      if ((r === 5 || r === 6) && (c === 3 || c === 4)) col = 0x5b7486;
      if (r === 13 && c === 0) col = 0x1b3a8c;
      const ab = abiertas[r + '_' + c];
      const a = xs[c], b = xs[c + 1];
      if (ab) {
        pano('frente', a, b, yb, yt, 0.045, 'liso', 0x20262c);
        pano('frente', a + 0.1, b - 0.1, yb + 0.08, yb + 0.35, 0.04, 'liso', 0xa9b0b0);
        const u = a + 0.04, v = b - 0.04, yo = yb + 0.08, yh = yt - 0.01;
        cuad([u, yh, 0], [v, yh, 0], [v, yo, -ab], [u, yo, -ab], 'vidrio', 0x3a5f8c);
        // frame of the top-hung sash
        caja(u, v, yo - 0.03, yo + 0.03, -ab - 0.02, -ab + 0.02, 'metal', ALU);
        cuad([u, yh, -0.01], [u + 0.05, yh, -0.01], [u + 0.05, yo, -ab - 0.01], [u, yo, -ab - 0.01], 'metal', ALU);
        cuad([v - 0.05, yh, -0.01], [v, yh, -0.01], [v, yo, -ab - 0.01], [v - 0.05, yo, -ab - 0.01], 'metal', ALU);
      } else {
        pano('frente', a, b, yb, yt, 0.04, 'vidrio', col);
      }
    }
  }
  // strong horizontal aluminium lines, very fine vertical joints
  for (let r = 0; r <= filas; r++) {
    const y = YC + r * hf;
    const y0 = r === 0 ? y : y - 0.025;
    caja(0, W, y0, y0 + (r === 0 ? 0.07 : 0.05), -0.03, 0.07, 'metal', ALU);
  }
  for (let c = 1; c < 9; c++) caja(xs[c] - 0.01, xs[c] + 0.01, YC, YT, 0.02, 0.06, 'metal', 0x4a5d78);
  caja(0, 0.06, YC, YT, -0.03, 0.2, 'metal', ALU);
  caja(W - 0.06, W, YC, YT, -0.03, 0.2, 'metal', ALU);

  // ---------- parapet and roof ----------
  caja(0.06, 12.94, YR, YT, 0.06, 0.22, 'concreto', CONC);
  caja(0, 0.2, YR, YT, 0.2, ZB, 'concreto', CONC);
  caja(12.8, W, YR, YT, 0.2, ZB, 'concreto', CONC);
  caja(0, W, YR, YT, ZB - 0.2, ZB, 'concreto', CONC);
  caja(0, 0.24, YT, YT + 0.06, 0.2, ZB, 'metal', 0x8b9094);
  caja(12.76, W, YT, YT + 0.06, 0.2, ZB, 'metal', 0x8b9094);
  caja(0, W, YT, YT + 0.06, ZB - 0.24, ZB, 'metal', 0x8b9094);
  techo(0.2, 12.8, 0.22, ZB - 0.2, YR + 0.02, 'concreto', 0x7f7d78);
  caja(5, 8, YR, YR + 0.4, 9, 12, 'concreto', CONC);
  techo(5.12, 7.88, 9.12, 11.88, YR + 0.42, 'vidrio', 0x7f9db0);
  caja(2, 3.1, YR, YR + 0.6, 13.5, 14.4, 'metal', 0xb9bcbc);
  caja(3.5, 4.6, YR, YR + 0.6, 13.5, 14.4, 'metal', 0xb9bcbc);
  caja(9.8, 11.4, YR, YR + 0.55, 14.8, 16.6, 'concreto', GRIS);

  // ---------- party walls: concrete frame, brick infill on the left ----------
  const niveles = [2.7, 5.55, 8.35, 11.15, 13.95, 16.1];
  const cols = [0.82, 5.1, 9.4, 13.7, 18.0];
  const abajo = [0].concat(niveles);
  for (let n = 0; n < niveles.length; n++) {
    const ya = abajo[n], yb = niveles[n];
    const zi = n === 0 ? 1.0 : (n === 1 ? 0.8 : 0.2);
    pano('izq', zi, ZB, ya, yb, 0.05, 'ladrillo', LAD);
    pano('der', zi, ZB, ya, yb, 12.95, 'concreto', 0xa39f96);
    caja(0, 0.08, yb - 0.32, yb, zi, ZB, 'concreto', CONC);
    caja(12.92, W, yb - 0.32, yb, zi, ZB, 'concreto', CONC);
  }
  for (const z of cols) {
    const zz = z < 1 ? 1.0 : z;
    caja(0, 0.08, 0, YR, zz, zz + 0.4, 'concreto', CONC);
    caja(12.92, W, 0, YR, zz, zz + 0.4, 'concreto', CONC);
  }
  caja(0, 0.08, YC, YR, 0.2, 0.75, 'concreto', CONC);
  caja(12.92, W, YC, YR, 0.2, 0.75, 'concreto', CONC);

  // ---------- lower facade, set back under the glass box ----------
  caja(0, 0.6, 0, YC, 0.5, 1.05, 'concreto', 0xb3b0a8);
  caja(12.75, W, 0, YC, 0.55, 1.05, 'liso', BLANCO);
  // second floor ribbon window
  caja(0.6, 12.75, Y2, Y2 + 0.08, 0.68, 0.82, 'metal', ALU);
  caja(0.6, 12.75, 5.35, YC, 0.7, 0.82, 'liso', 0x7d8287);
  const nv = 11, pv = 12.15 / nv;
  for (let i = 0; i < nv; i++) {
    const a = 0.6 + i * pv;
    ventana('frente', a, a + pv, Y2 + 0.08, 5.35, 0.8,
      { vidrio: i % 3 === 1 ? 0x71848a : 0x5d7078, marco: 0xb4b8b8, grosor: 0.05, saliente: 0.05 });
  }

  // white sign band
  caja(0.6, 12.75, Y1, Y2, 0.6, 1.0, 'liso', BLANCO);
  cuad([0.6, Y1, 0.6], [12.75, Y1, 0.6], [12.75, Y1, 1.02], [0.6, Y1, 1.02], 'liso', 0xc4c5c4);
  const S = 0.585;
  aviso('frente', 5.2, 8.95, 3.13, 3.7, S, 'CREDIFLORES', { fondo: BLANCO, tinta: AZUL });
  aviso('frente', 5.2, 8.95, 2.84, 3.09, S, 'Cooperativa de Ahorro y Crédito', { fondo: BLANCO, tinta: ROJO });
  for (const x of [1.0, 10.8]) {
    aviso('frente', x, x + 0.8, 3.1, 3.65, S, '49', { fondo: BLANCO, tinta: 0x5a4a8c });
    aviso('frente', x + 0.05, x + 0.75, 2.86, 3.08, S, 'años', { fondo: BLANCO, tinta: ROJO });
  }
  // round flower logo: ring of red petals
  for (let k = 0; k < 10; k++) {
    const t = k * Math.PI / 5, cx = 4.65, cy = 3.25;
    const pt = (rad, d) => [cx + rad * Math.cos(t + d), cy + rad * Math.sin(t + d), S];
    cuad(pt(0.15, 0), pt(0.31, -0.23), pt(0.4, 0), pt(0.31, 0.23), 'liso', ROJO);
  }

  // ---------- ground floor ----------
  // dark metal entrance with diamond pattern
  caja(0.6, 2.45, 0, Y1, 0.93, 1.0, 'metal', OSC);
  const linea = (x0, y0, x1, y1) => {
    const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * 0.018, ny = (x1 - x0) / L * 0.018;
    cuad([x0 + nx, y0 + ny, 0.91], [x1 + nx, y1 + ny, 0.91], [x1 - nx, y1 - ny, 0.91], [x0 - nx, y0 - ny, 0.91], 'metal', 0x8b8780);
  };
  for (let h = 0; h < 2; h++) {
    const a = 0.7 + h * 0.84, b = a + 0.8;
    pano('frente', a, b, 0.08, 2.55, 0.92, 'vidrio', 0x30353a);
    const m = (a + b) / 2;
    for (let j = 0; j < 2; j++) {
      const y0 = 0.15 + j * 1.18, y1 = y0 + 1.15, ym = (y0 + y1) / 2;
      for (const e of [0.38, 0.22]) {
        const q = e * 1.45;
        linea(m - e, ym, m, ym + q); linea(m, ym + q, m + e, ym);
        linea(m + e, ym, m, ym - q); linea(m, ym - q, m - e, ym);
      }
    }
    caja(b - 0.09, b - 0.05, 0.85, 1.35, 0.86, 0.93, 'metal', 0xb0b2b2);
  }
  // white framed shopfront
  const vitrina = (a, b, n) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const u = a + i * w;
      ventana('frente', u, u + w, 0.15, 2.6, 1.0, { vidrio: 0x586a72, marco: 0xf0f0ee, grosor: 0.06, saliente: 0.07 });
      // frosted privacy film
      pano('frente', u + 0.08, u + w - 0.08, 0.6, 1.65, 0.965, 'vidrio', 0xb4c0c4);
    }
    caja(a, b, 0, 0.15, 0.9, 1.0, 'liso', 0xcfcfcc);
  };
  vitrina(2.65, 6.75, 4);
  vitrina(7.1, 9.65, 3);
  vitrina(10.75, 12.55, 2);
  for (const q of [[2.45, 2.65], [6.75, 7.1], [9.65, 9.82], [10.58, 10.75], [12.55, 12.75]])
    caja(q[0], q[1], 0, Y1, 0.85, 1.0, 'liso', BLANCO);
  // glass entrance door
  ventana('frente', 9.82, 10.58, 0.03, 2.15, 1.0, { vidrio: 0x3b474d, marco: 0xf0f0ee, grosor: 0.06, saliente: 0.05 });
  ventana('frente', 9.82, 10.58, 2.15, 2.6, 1.0, { vidrio: 0x586a72, marco: 0xf0f0ee, grosor: 0.05, saliente: 0.05 });
  caja(9.93, 9.97, 0.85, 1.4, 0.9, 1.0, 'metal', 0x9a9d9f);

  // ---------- back facade (inferred) ----------
  for (let n = 1; n < niveles.length; n++) {
    const y0 = abajo[n] + 0.95, y1 = niveles[n] - 0.42;
    rejilla(0.8, 12.2, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, { vidrio: 0x54707f, marco: 0x9aa1a5, nx: 3 });
    }, { margenX: 0.25, margenY: 0 });
  }
  ventana('fondo', 1.2, 4.2, 1.1, 2.3, ZB, { vidrio: 0x54707f, marco: 0x9aa1a5, nx: 3 });
  ventana('fondo', 8.8, 11.8, 1.1, 2.3, ZB, { vidrio: 0x54707f, marco: 0x9aa1a5, nx: 3 });
  caja(5.9, 7.0, 0, 2.2, ZB - 0.02, ZB + 0.05, 'metal', 0x5b6064);
}

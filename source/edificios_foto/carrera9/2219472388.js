export const medidas = { ancho: 10.8, fondo: 17.3, alto: 7.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2d35, NEGRO2 = 0x202127, BLANCO = 0xd9d7d0, CREMA = 0xc4bdb0;
  const BANDA = 0x857b6d, TAPA = 0x55534f, LADO = 0xc9c7c1, VID = 0x46525a, VIDOSC = 0x2a3036;
  const X0 = 0.1, X1 = 10.74;

  // ---------- Main volumes ----------
  // ground floor (deeper recess at the open door)
  caja(X0, 3.75, 0, 3.0, 0.2, 13.6, 'liso', LADO);
  caja(3.75, 4.55, 0, 3.0, 1.0, 13.6, 'liso', 0x17181b);
  caja(4.55, X1, 0, 3.0, 0.2, 13.6, 'liso', LADO);
  // upper floor
  caja(X0, X1, 3.0, 6.4, 0.15, 13.6, 'liso', LADO);
  // rear wings following the lot outline
  caja(X0, 4.25, 0, 6.4, 13.6, 14.5, 'liso', LADO);
  caja(7.35, X1, 0, 6.4, 13.6, 17.1, 'liso', LADO);

  // ---------- Roof ----------
  const RF = 0x77756f;
  techo(X0, X1, 0.15, 13.6, 6.41, 'concreto', RF);
  techo(X0, 4.25, 13.6, 14.5, 6.41, 'concreto', RF);
  techo(7.35, X1, 13.6, 17.1, 6.41, 'concreto', RF);
  caja(X0, X0 + 0.15, 6.4, 6.6, 0.15, 14.5, 'concreto', 0x9a968d);
  caja(X1 - 0.15, X1, 6.4, 6.6, 0.15, 17.1, 'concreto', 0x9a968d);
  caja(X0 + 0.15, 4.25, 6.4, 6.6, 14.35, 14.5, 'concreto', 0x9a968d);
  caja(4.1, 4.25, 6.4, 6.6, 13.6, 14.35, 'concreto', 0x9a968d);
  caja(4.1, 7.5, 6.4, 6.6, 13.45, 13.6, 'concreto', 0x9a968d);
  caja(7.35, 7.5, 6.4, 6.6, 13.6, 17.1, 'concreto', 0x9a968d);
  caja(7.5, X1 - 0.15, 6.4, 6.6, 16.95, 17.1, 'concreto', 0x9a968d);

  // ---------- Upper facade: dark wall with recessed windows ----------
  const YB = 3.3, YS = 4.35, YT = 5.72, YC = 5.85;
  const wins = [[1.9, 3.5], [3.85, 5.5], [7.3, 9.0]];
  let px = X0;
  for (let i = 0; i < 3; i++) {
    const a = wins[i][0], b = wins[i][1];
    caja(px, a, YB, YC, 0, 0.15, 'liso', NEGRO);
    caja(a, b, YT, YC, 0, 0.15, 'liso', NEGRO);
    if (i === 0) {
      // dark recess under the first window
      pano('frente', a, b, YB, YS - 0.12, 0.14, 'liso', 0x18191d);
      caja(a, b, YS - 0.12, YS, -0.05, 0.15, 'liso', NEGRO2);
    } else {
      caja(a, b, YB, YS, 0, 0.15, 'liso', NEGRO);
      caja(a, b, YS - 0.06, YS, -0.04, 0, 'liso', CREMA);
    }
    // window: narrow leaf with transom + wide pane
    const m = a + (b - a) * 0.34, yt = YS + 0.95;
    const o = { vidrio: VID, marco: CREMA, grosor: 0.06 };
    ventana('frente', a, m, YS, yt, 0.14, o);
    ventana('frente', a, m, yt, YT, 0.14, o);
    ventana('frente', m, b, YS, YT, 0.14, o);
    // security bars with small ornaments
    for (let k = 1; k <= 4; k++) {
      const x = a + (m - a) * k / 5;
      caja(x - 0.008, x + 0.008, YS + 0.03, yt - 0.03, 0.07, 0.1, 'metal', CREMA);
      const yo = YS + (k % 2 ? 0.32 : 0.62);
      caja(x - 0.03, x + 0.03, yo, yo + 0.06, 0.06, 0.09, 'metal', CREMA);
    }
    for (let k = 1; k <= 8; k++) {
      const x = m + (b - m) * k / 9;
      caja(x - 0.008, x + 0.008, YS + 0.03, YT - 0.03, 0.07, 0.1, 'metal', CREMA);
      const yo = YS + (k % 2 ? 0.4 : 0.85);
      caja(x - 0.03, x + 0.03, yo, yo + 0.06, 0.06, 0.09, 'metal', CREMA);
    }
    px = b;
  }
  caja(px, X1, YB, YC, 0, 0.15, 'liso', NEGRO);
  caja(5.62, 5.69, YB, YC, -0.07, 0, 'metal', NEGRO2); // downpipe

  // ---------- Projecting cornice ----------
  caja(X0, X1, YC, 6.45, -0.5, 0.15, 'concreto', BANDA);
  caja(X0, X1, 6.45, 6.6, -0.58, 0.2, 'concreto', TAPA);
  pano('frente', 5.64, 5.68, YC, 6.45, -0.51, 'liso', 0x3a3632);
  // flaking white paint along the edge
  for (let i = 0; i < 16; i++) {
    const x = 0.3 + i * 0.64 + (i * 7 % 5) * 0.04;
    pano('frente', x, x + 0.1 + (i * 3 % 4) * 0.06, 6.53, 6.59, -0.59, 'liso', 0xc8c5bd);
  }

  // ---------- Projecting slab between floors ----------
  caja(X0, X1, 3.05, 3.3, -0.45, 0.2, 'concreto', BANDA);
  caja(X0, X1, 3.27, 3.33, -0.49, 0, 'concreto', TAPA);
  caja(X0, X1, 2.93, 3.05, 0, 0.2, 'liso', NEGRO2);

  // ---------- Ground floor ----------
  // dark pillars
  const pil = [[X0, 0.32], [3.42, 3.72], [7.25, 7.52], [10.42, X1]];
  for (const q of pil) caja(q[0], q[1], 0, 2.95, 0, 0.2, 'liso', NEGRO);
  // tiled plinth and steps
  caja(X0, 7.52, 0, 0.2, -0.3, 0.2, 'liso', 0x34353a);
  caja(3.72, 4.55, 0, 0.2, 0.2, 1.0, 'liso', 0x34353a);
  caja(2.0, 3.2, 0, 0.1, -0.6, -0.3, 'liso', 0x3b3b3e);
  caja(4.7, 7.75, 0, 0.12, -0.6, -0.3, 'concreto', 0x6d675d);

  // shop 1: large pane with lattice grille
  ventana('frente', 0.32, 2.4, 0.2, 2.93, 0.19, { vidrio: VIDOSC, marco: BLANCO, grosor: 0.11, saliente: 0.1 });
  const reja = (a, b, y0, y1, filas, cols, z) => {
    const h = (y1 - y0) / filas, w = (b - a) / cols;
    for (let r = 0; r <= filas; r++) {
      const y = y0 + r * h;
      caja(a, b, y - 0.007, y + 0.007, z, z + 0.03, 'metal', 0xb5b2ac);
    }
    for (let r = 0; r < filas; r++) {
      for (let c = 0; c < cols; c++) {
        const x = a + (c + (r % 2 ? 0.25 : 0.75)) * w;
        pano('frente', x - 0.007, x + 0.007, y0 + r * h, y0 + (r + 1) * h, z, 'metal', 0xb5b2ac);
      }
    }
  };
  reja(0.41, 2.31, 0.32, 2.8, 13, 9, 0.15);
  aviso('frente', 0.92, 1.62, 2.15, 2.4, 0.12, 'SE ARRIENDA', { fondo: 0xe2dfdc, tinta: 0xd0454a });
  aviso('frente', 0.92, 1.62, 1.92, 2.15, 0.12, '3158489276', { fondo: 0xe2dfdc, tinta: 0x1d1d22 });
  caja(0.92, 1.62, 1.92, 2.4, 0.125, 0.19, 'liso', 0xe2dfdc);

  // grilled door beside it
  ventana('frente', 2.4, 3.42, 0.2, 2.93, 0.19, { vidrio: VIDOSC, marco: BLANCO, grosor: 0.13, saliente: 0.12 });
  reja(2.52, 3.3, 0.33, 1.4, 6, 4, 0.13);
  reja(2.52, 3.3, 1.55, 2.8, 7, 4, 0.13);
  caja(2.5, 3.32, 1.4, 1.55, 0.08, 0.19, 'metal', BLANCO);
  caja(2.56, 2.62, 1.3, 1.65, 0.04, 0.1, 'metal', 0x9a9a98);

  // open entrance
  caja(3.72, 3.82, 0.2, 2.95, 0.02, 0.25, 'metal', BLANCO);
  caja(3.82, 4.55, 2.8, 2.95, 0.02, 0.25, 'metal', BLANCO);
  caja(3.75, 3.8, 0.2, 2.8, 0.25, 0.98, 'metal', BLANCO); // open leaf
  pano('frente', 3.8, 4.55, 0.2, 2.95, 0.98, 'vidrio', 0x15171a);

  // shop 2: display window with white bars
  ventana('frente', 4.55, 7.25, 0.2, 2.93, 0.19, { vidrio: VID, marco: BLANCO, grosor: 0.14, saliente: 0.14 });
  for (let k = 1; k <= 9; k++) {
    const y = 0.34 + k * 0.245;
    caja(4.68, 7.12, y - 0.011, y + 0.011, 0.1, 0.13, 'metal', BLANCO);
  }
  for (let k = 1; k <= 3; k++) {
    const x = 4.69 + k * 0.605;
    caja(x - 0.008, x + 0.008, 0.33, 2.8, 0.11, 0.14, 'metal', BLANCO);
  }
  caja(4.82, 5.08, 2.62, 2.75, 0.08, 0.19, 'liso', 0x141416);

  // shop 3: three glazed folding doors
  caja(7.52, 10.42, 0, 0.08, 0, 0.2, 'concreto', 0x8a867d);
  const pu = [7.6, 8.5, 9.45, 10.34];
  caja(7.52, 7.6, 0.08, 2.93, 0.03, 0.2, 'metal', BLANCO);
  caja(10.34, 10.42, 0.08, 2.93, 0.03, 0.2, 'metal', BLANCO);
  caja(7.6, 10.34, 2.85, 2.93, 0.03, 0.2, 'metal', BLANCO);
  for (let i = 0; i < 3; i++) {
    ventana('frente', pu[i], pu[i + 1], 0.08, 2.85, 0.19, { vidrio: 0x6c7b7c, marco: BLANCO, grosor: 0.12, saliente: 0.1 });
    caja(pu[i] + 0.1, pu[i + 1] - 0.1, 0.18, 0.3, 0.1, 0.19, 'metal', BLANCO);
  }
  caja(8.52, 8.57, 1.2, 1.5, 0.03, 0.1, 'metal', 0x6f6f6d);
  // no parking notice
  caja(8.79, 9.2, 1.3, 1.9, 0.14, 0.19, 'liso', 0xe6e4e2);
  aviso('frente', 8.8, 9.19, 1.72, 1.88, 0.13, 'PROHIBIDO PARQUEAR', { fondo: 0xe6e4e2, tinta: 0x222226 });
  aviso('frente', 8.86, 9.13, 1.34, 1.7, 0.13, 'P', { fondo: 0xe6e4e2, tinta: 0x3b2633 });
  // intercom and house numbers
  caja(7.32, 7.46, 1.55, 1.8, -0.04, 0, 'metal', 0xc9c9c8);
  pano('frente', 7.35, 7.43, 1.68, 1.76, -0.05, 'liso', 0x1c1c20);
  caja(10.5, 10.7, 2.78, 2.9, -0.02, 0, 'liso', 0x4b5048);

  // ---------- Signs ----------
  // tailor's sign, mounted in front of the slab
  caja(3.75, 6.4, 3.08, 4.32, -0.56, -0.45, 'metal', 0xb9bab8);
  pano('frente', 3.79, 6.36, 3.12, 4.28, -0.57, 'liso', 0x3b4042);
  caja(4.0, 4.06, 4.1, 4.16, -0.46, 0, 'metal', 0x333333);
  caja(6.1, 6.16, 4.1, 4.16, -0.46, 0, 'metal', 0x333333);
  const S = { fondo: 0x3b4042, tinta: 0xf0efea };
  aviso('frente', 3.88, 6.27, 3.96, 4.24, -0.58, 'SASTRERIA BOUTIQUE', S);
  aviso('frente', 4.5, 5.65, 3.79, 3.95, -0.58, 'INVIROI003', S);
  aviso('frente', 4.1, 6.05, 3.64, 3.78, -0.58, '"TU LO IMAGINAS, NOSOTROS LO CREAMOS"', S);
  aviso('frente', 3.9, 6.25, 3.52, 3.63, -0.58, 'DISEÑAMOS, CONFECCIONAMOS Y REFACCIONAMOS, TODAS TUS PRENDAS,', S);
  aviso('frente', 4.2, 5.95, 3.41, 3.51, -0.58, 'JEANS BOTA ORIGINAL, TRABAJOS EN CUERO', S);
  aviso('frente', 4.4, 5.85, 3.17, 3.39, -0.58, '314 250 2614', S);
  // sewing machine logo
  pano('frente', 5.96, 6.28, 3.17, 3.21, -0.58, 'liso', 0xf0efea);
  pano('frente', 6.17, 6.24, 3.21, 3.38, -0.58, 'liso', 0xf0efea);
  pano('frente', 5.99, 6.17, 3.32, 3.38, -0.58, 'liso', 0xf0efea);
  pano('frente', 6.01, 6.04, 3.23, 3.32, -0.58, 'liso', 0xf0efea);

  // for sale banner
  caja(7.3, 9.45, 3.48, 4.36, -0.05, 0, 'liso', 0xe4e2e0);
  aviso('frente', 7.33, 9.42, 3.98, 4.34, -0.06, 'SE VENDE', { fondo: 0xe4e2e0, tinta: 0xcf3038 });
  aviso('frente', 7.33, 9.42, 3.5, 3.98, -0.06, '315 742 4653', { fondo: 0xe4e2e0, tinta: 0x17171c });

  // round blade sign, perpendicular to the facade
  const oct = (cx, cy, r, f) => {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const t = Math.PI * (i + 0.5) / 6;
      p.push(f(cx + r * Math.cos(t), cy + r * Math.sin(t)));
    }
    return p;
  };
  const disco = (p, mat, col) => {
    for (let i = 0; i < 5; i++) cuad(p[i], p[i + 1], p[10 - i], p[(11 - i) % 12], mat, col);
  };
  const dA = oct(-0.36, 3.82, 0.32, (u, v) => [6.82, v, u]);
  const dB = oct(-0.36, 3.82, 0.32, (u, v) => [6.94, v, u]);
  disco(dA, 'liso', 0x1b1c20);
  disco(dB, 'liso', 0x1b1c20);
  for (let i = 0; i < 12; i++) {
    const j = (i + 1) % 12;
    cuad(dA[i], dA[j], dB[j], dB[i], 'metal', 0x4a4b4e);
  }
  caja(6.85, 6.91, 3.79, 3.85, -0.3, 0, 'metal', 0x222226);
  aviso('der', -0.56, -0.16, 3.65, 3.99, 6.95, 'S', { fondo: 0x1b1c20, tinta: 0xe4e4e0 });
  aviso('izq', -0.56, -0.16, 3.65, 3.99, 6.81, 'S', { fondo: 0x1b1c20, tinta: 0xe4e4e0 });

  // ---------- Right side: pale party wall ----------
  pano('der', 0.2, 17.1, 0, 0.45, X1 + 0.01, 'concreto', 0x8d8a83);
  pano('der', 0.2, 17.1, 3.05, 3.2, X1 + 0.01, 'concreto', 0xaaa69d);

  // ---------- Back ----------
  const vb = { vidrio: VID, marco: CREMA, grosor: 0.06, nx: 2 };
  ventana('fondo', 1.2, 3.0, 4.3, 5.6, 14.5, vb);
  ventana('fondo', 1.2, 3.0, 1.1, 2.4, 14.5, vb);
  ventana('fondo', 8.1, 9.9, 4.3, 5.6, 17.1, vb);
  ventana('fondo', 8.1, 9.9, 1.1, 2.4, 17.1, vb);
  ventana('fondo', 5.0, 6.6, 4.3, 5.6, 13.6, vb);
  caja(5.3, 6.25, 0, 2.2, 13.6, 13.65, 'metal', 0x6d6f70);

  // ---------- Roof equipment ----------
  // satellite dish by the right corner
  caja(10.08, 10.13, 6.4, 7.17, 0.42, 0.47, 'metal', 0x6f7478);
  caja(9.98, 10.23, 6.4, 6.62, 0.36, 0.53, 'metal', 0x5b5f62);
  const pl = oct(10.105, 7.15, 0.36, (u, v) => [u, v, 0.41 + (v - 7.15) * 0.35]);
  disco(pl, 'metal', 0x2f5874);
  caja(10.09, 10.12, 7.1, 7.13, 0.08, 0.44, 'metal', 0x3a4348);
  caja(10.07, 10.14, 7.08, 7.15, 0.04, 0.1, 'metal', 0x2a2e31);
  // power line bracket on the cornice
  caja(6.88, 6.92, 6.58, 6.9, -0.2, -0.16, 'metal', 0x2c2c2e);
  caja(6.79, 7.01, 6.76, 6.8, -0.2, -0.16, 'metal', 0x2c2c2e);
}
